import json
import re
from concurrent.futures import ThreadPoolExecutor
from typing import Optional

from fastapi import HTTPException
from sqlalchemy.orm import Session

from core.driver import generate_driver
from core.llm import generate_json
from core.judge import JUDGE_OFFLINE, evaluate_against_sandbox
from database.models import Problem, TestCase

_STR = {"type": "STRING"}
_GENERATE_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "problems": {
            "type": "ARRAY",
            "items": {
                "type": "OBJECT",
                "properties": {
                    "problem_key": _STR,
                    "title": _STR,
                    "target_function": _STR,
                    "tags": {"type": "ARRAY", "items": _STR},
                    "description": _STR,
                    "examples": {
                        "type": "ARRAY",
                        "items": {"type": "OBJECT", "properties": {"input": _STR, "output": _STR}, "required": ["input", "output"]},
                    },
                    "constraints": {"type": "ARRAY", "items": _STR},
                    "starter_code_python": _STR,
                    "solution_python": _STR,
                    "test_cases": {
                        "type": "ARRAY",
                        "items": {"type": "OBJECT", "properties": {"inputs": _STR, "expected": _STR}, "required": ["inputs", "expected"]},
                    },
                },
                "required": [
                    "problem_key", "title", "target_function", "tags", "description", "examples",
                    "constraints", "starter_code_python", "solution_python", "test_cases",
                ],
            },
        }
    },
    "required": ["problems"],
}

_GENERATE_SYSTEM = (
    "You write original LeetCode-style coding problems for a judge that runs Python 3. "
    "Rules: each problem is one pure function with positional arguments that are only ints, strings, "
    "booleans or lists of those, and it returns an int, string, boolean or flat list. No input(), no I/O, "
    "no randomness. Write plain Python 3 with no type annotations and no `typing` imports: the starter code "
    "and the solution run as-is, with only the standard library, and any import goes inside the code you give. "
    "`problem_key` is a lowercase-hyphen slug; `target_function` is a snake_case Python name "
    "used in both the starter code and the solution. `starter_code_python` is the function signature with a "
    "`pass` body. `solution_python` is a correct, complete reference solution. Each test case has `inputs`, a "
    "JSON array of the positional arguments (for example [[2,7,11,15], 9]), and `expected`, the exact text "
    "Python's print would produce for the result under this convention: lists print like [1, 2, 3], strings "
    "inside a list are double-quoted like [\"a\", \"b\"], booleans print as true or false, and a top-level int "
    "or string prints plainly. Provide 6 to 10 test cases including edge "
    "cases. Output must be deterministic: when a result is a collection of items or lists, state a "
    "canonical order in the description and use it in the expected output. Trees and graphs are not "
    "available as types, so encode them as lists (for example a level-order array where -1 means no node, "
    "an edge list, or a grid) and explain the encoding in the description. The description may use `code`, "
    "**bold**, blank-line paragraphs and \"- \" bullet lists; constraints and example values are plain text "
    "with no backticks. The problems must be original in "
    "wording; they are 'company style' or 'study list' problems, not copies of real interview questions."
)

_SLUG = re.compile(r"^[a-z0-9]+(-[a-z0-9]+)*$")
_IDENT = re.compile(r"^[a-z_][a-z0-9_]*$")


def _validate(p: dict) -> Optional[str]:
    """Return a reason string if the generated problem is malformed, else None."""
    if not _SLUG.match(p.get("problem_key", "")) or len(p["problem_key"]) > 60:
        return "invalid problem_key"
    if not _IDENT.match(p.get("target_function", "")):
        return "invalid target_function"
    if f"def {p['target_function']}(" not in p.get("solution_python", ""):
        return "solution does not define the target function"
    cases = p.get("test_cases", [])
    if not 3 <= len(cases) <= 20:
        return "needs between 3 and 20 test cases"
    for c in cases:
        try:
            if not isinstance(json.loads(c["inputs"]), list):
                return "test case inputs must be a JSON array"
        except (ValueError, KeyError, TypeError):
            return "test case inputs are not valid JSON"
    if not p.get("title") or not p.get("description"):
        return "missing title or description"
    return None


MIN_PASSING_CASES = 5
WRONG_ANSWER = "WRONG ANSWER"


def _verify(p: dict) -> Optional[str]:
    """Run the reference solution against its own test cases in Judge0. None means the problem is good.

    Models are better at writing code than at working out expected outputs by hand, so one mismatched
    expected value is more likely a bad test than a bad solution. A problem is therefore kept when its
    solution passes nearly all of its independent tests: at most 20% (and at least one) may be plain wrong
    answers, at least MIN_PASSING_CASES must pass, and those mismatched tests are removed from `p`.
    Any crash, compile error or timeout rejects the whole problem."""
    cases = p["test_cases"]

    def run(case: dict) -> dict:
        prefix, suffix = generate_driver("python3", p["target_function"], json.loads(case["inputs"]))
        code = prefix + "\n" + p["solution_python"] + "\n" + suffix
        return evaluate_against_sandbox(code, "python3", case["expected"])

    with ThreadPoolExecutor(max_workers=min(4, len(cases))) as pool:
        results = list(pool.map(run, cases))

    if any(r.get("status") == JUDGE_OFFLINE for r in results):
        raise HTTPException(status_code=503, detail="The code judge is offline, so generated problems cannot be verified.")
    failed = [r for r in results if not r.get("is_correct")]
    if not failed:
        return None

    wrong_only = all(r.get("status") == WRONG_ANSWER for r in failed)
    passing = len(results) - len(failed)
    if wrong_only and passing >= MIN_PASSING_CASES and len(failed) <= max(1, len(results) // 5):
        p["test_cases"] = [c for c, r in zip(cases, results) if r.get("is_correct")]
        return None
    return f"reference solution failed {len(failed)} of {len(results)} of its own test cases ({failed[0].get('status')})"


def build_prompt(difficulty: str, count: int, company: Optional[str] = None, topic: Optional[str] = None) -> str:
    focus = f" focused on {topic}" if topic else ""
    style = f", in the style of questions candidates are commonly asked at {company}" if company else ""
    return f"Write {count} distinct {difficulty} problems{focus}{style}."


def generate_and_save(
    db: Session,
    *,
    difficulty: str,
    count: int = 1,
    company: Optional[str] = None,
    topic: Optional[str] = None,
    collections: Optional[list] = None,
    status: str = "draft",
) -> dict:
    """Ask the AI for problems, check each one's reference solution against its own tests in Judge0, and
    save only the ones that pass. Returns {"created": [...], "rejected": [...]}.

    Raises HTTPException when the AI service or Judge0 is unavailable (so callers can stop instead of looping)."""
    raw = generate_json(_GENERATE_SYSTEM, build_prompt(difficulty, count, company, topic), _GENERATE_SCHEMA, temperature=0.7).get("problems", [])

    created, rejected = [], []
    for p in raw[:count]:
        title = str(p.get("title", "Untitled"))[:80]
        try:
            reason = _validate(p)
            if not reason and db.query(Problem).filter(Problem.problem_key == p["problem_key"]).first():
                reason = "problem_key already exists"
            if not reason:
                reason = _verify(p)
        except HTTPException:
            raise
        except Exception:
            reason = "unexpected error while validating"
        if reason:
            rejected.append({"title": title, "reason": reason})
            continue

        problem = Problem(
            problem_key=p["problem_key"],
            title=p["title"],
            target_function=p["target_function"],
            difficulty=difficulty,
            acceptance="0%",
            frequency="Medium",
            tags=json.dumps(p["tags"][:6]),
            description=p["description"],
            examples=json.dumps([{"id": i + 1, **e} for i, e in enumerate(p["examples"][:4])]),
            constraints=json.dumps(p["constraints"][:8]),
            starter_code=json.dumps({"python3": p["starter_code_python"]}),
            solution_code=json.dumps({"python3": p["solution_python"]}),
            companies=json.dumps([company] if company else []),
            collections=json.dumps(collections or []),
            status=status,
        )
        db.add(problem)
        db.flush()
        db.add_all([TestCase(problem_id=problem.id, inputs=c["inputs"], expected=c["expected"]) for c in p["test_cases"]])
        db.commit()
        created.append({"id": problem.id, "title": problem.title})

    return {"created": created, "rejected": rejected}
