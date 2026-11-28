"""Add the company-tagged problems in data/company_problems.py to the database.

    python seed_company_problems.py              # verify in Judge0, then save as published
    python seed_company_problems.py --draft      # save as hidden drafts instead
    python seed_company_problems.py --dry-run    # verify only, save nothing
    python seed_company_problems.py --remove     # delete these problems again

Judge0 must be running (./dev.sh). Safe to run twice: problems whose key already exists are skipped.
Each problem's expected outputs come from its Python solution, and BOTH the Python and the JavaScript
solution must pass every test in Judge0 before the problem is saved.
"""
import argparse
import json
import sys
from concurrent.futures import ThreadPoolExecutor

from core.driver import generate_driver
from core.judge import JUDGE_OFFLINE, evaluate_against_sandbox
from data.company_problems import PROBLEMS
from database.connection import SessionLocal, engine
from database.migrate import init_schema
from database.models import HackathonProblem, HackathonSubmission, Problem, TestCase, UserSolve

LANGS = {"python3": "py", "javascript": "js"}


def format_like_driver(res) -> str:
    """The text the Python driver prints for a result, so expected outputs match what Judge0 sees."""
    if isinstance(res, list):
        return "[" + ", ".join(map(str, res)) + "]"
    if isinstance(res, bool):
        return str(res).lower()
    return str(res)


def expected_outputs(p: dict) -> list:
    scope: dict = {}
    exec(p["py"], scope)  # our own reference solution
    fn = scope[p["fn"]]
    out = []
    for args in p["tests"]:
        if p.get("unique_closest"):
            nums, target = args
            sums = {a + b + c for i, a in enumerate(nums) for j, b in enumerate(nums[i + 1:], i + 1) for c in nums[j + 1:]}
            best = min(abs(s - target) for s in sums)
            assert len({s for s in sums if abs(s - target) == best}) == 1, f"{p['key']}: tie for closest sum with {args}"
        text = format_like_driver(fn(*args))
        assert text != "", f"{p['key']}: empty expected output for {args}"
        out.append(text)
    return out


def verify(p: dict, expected: list):
    """Return None when both solutions pass every test in Judge0, otherwise a reason."""
    jobs = [(lang, field, args, exp) for lang, field in LANGS.items() for args, exp in zip(p["tests"], expected)]

    def run(job):
        lang, field, args, exp = job
        prefix, suffix = generate_driver(lang, p["fn"], args)
        return job, evaluate_against_sandbox(prefix + "\n" + p[field] + "\n" + suffix, lang, exp)

    with ThreadPoolExecutor(max_workers=4) as pool:
        results = list(pool.map(run, jobs))
    if any(r["status"] == JUDGE_OFFLINE for _, r in results):
        raise SystemExit("Judge0 is not reachable. Start it with ./dev.sh and try again.")
    bad = [(job, r) for job, r in results if not r["is_correct"]]
    if bad:
        (lang, _, args, exp), r = bad[0]
        return f"{lang} failed {len(bad)}/{len(results)} runs, e.g. input {args} expected {exp!r}, got {r['observed_output']!r} ({r['status']})"
    return None


def starter(p: dict) -> dict:
    return {
        "python3": f"def {p['fn']}({p['args']}):\n    # Write your code here\n    pass",
        "javascript": f"function {p['fn']}({p['args']}) {{\n    // Write your code here\n}}",
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--draft", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--remove", action="store_true")
    args = ap.parse_args()

    init_schema(engine)
    db = SessionLocal()
    try:
        if args.remove:
            removed = 0
            for p in PROBLEMS:
                row = db.query(Problem).filter(Problem.problem_key == p["key"]).first()
                if row:
                    for model in (HackathonProblem, HackathonSubmission, UserSolve):
                        db.query(model).filter(model.problem_id == row.id).delete()
                    db.delete(row)
                    removed += 1
            db.commit()
            print(f"Removed {removed} problems.")
            return 0

        saved = skipped = 0
        failed = []
        for p in PROBLEMS:
            label = f"{p['title']} ({', '.join(p['companies'])})"
            if db.query(Problem).filter(Problem.problem_key == p["key"]).first():
                print(f"skip   {label}: already exists")
                skipped += 1
                continue
            expected = expected_outputs(p)
            reason = verify(p, expected)
            if reason:
                print(f"FAIL   {label}: {reason}")
                failed.append(p["key"])
                continue
            if args.dry_run:
                print(f"ok     {label}: verified (dry run, not saved)")
                continue
            row = Problem(
                problem_key=p["key"], title=p["title"], target_function=p["fn"], difficulty=p["difficulty"],
                acceptance="0%", frequency="Medium", tags=json.dumps(p["tags"]), description=p["description"],
                examples=json.dumps([{"id": i + 1, "input": a, "output": b} for i, (a, b) in enumerate(p["examples"])]),
                constraints=json.dumps(p["constraints"]), starter_code=json.dumps(starter(p)),
                solution_code=json.dumps({"python3": p["py"].rstrip(), "javascript": p["js"].rstrip()}),
                companies=json.dumps(p["companies"]), collections=json.dumps([]),
                status="draft" if args.draft else "published",
            )
            db.add(row)
            db.flush()
            db.add_all([TestCase(problem_id=row.id, inputs=json.dumps(a), expected=e) for a, e in zip(p["tests"], expected)])
            db.commit()
            print(f"saved  {label}")
            saved += 1
        print(f"\nSaved {saved}, skipped {skipped}, failed {len(failed)}.")
        return 1 if failed else 0
    finally:
        db.close()


if __name__ == "__main__":
    sys.exit(main())
