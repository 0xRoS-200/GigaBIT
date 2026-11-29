"""Make each stored Python/JavaScript starter and solution use the function name the judge calls.

    python fix_problem_data.py            # show what would change
    python fix_problem_data.py --apply    # save the changes

The judge calls each problem's target_function (for example two_sum). A stored template that declares a
different name (twoSum) crashes with a ReferenceError. Safe to run repeatedly: matching templates are skipped.
"""
import argparse
import json
import re
import sys

from database.connection import SessionLocal, engine
from database.migrate import init_schema
from database.models import Problem

DECLARATION = {"python3": r"\bdef\s+(\w+)\s*\(", "javascript": r"\bfunction\s+(\w+)\s*\("}


def fixed(lang: str, code: str, target: str):
    """Return (new_code, old_name) when the single declared function has the wrong name, else None."""
    names = list(dict.fromkeys(re.findall(DECLARATION[lang], code)))
    if len(names) != 1 or names[0] == target:
        return None  # already right, or ambiguous (several functions): leave it alone
    return re.sub(rf"\b{re.escape(names[0])}\b", target, code), names[0]


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--apply", action="store_true")
    args = ap.parse_args()
    init_schema(engine)
    db = SessionLocal()
    changed = 0
    try:
        for p in db.query(Problem).order_by(Problem.id).all():
            for column in ("starter_code", "solution_code"):
                data = json.loads(getattr(p, column) or "{}")
                touched = False
                for lang in DECLARATION:
                    if lang in data and (result := fixed(lang, data[lang], p.target_function)):
                        data[lang], old = result
                        touched = True
                        changed += 1
                        print(f"{'fix ' if args.apply else 'would fix '} #{p.id} {p.title} [{lang} {column.split('_')[0]}]: {old} -> {p.target_function}")
                if touched and args.apply:
                    setattr(p, column, json.dumps(data))
        if args.apply:
            db.commit()
    finally:
        db.close()
    print(f"\n{changed} template(s) {'fixed' if args.apply else 'need fixing (run with --apply)'}." if changed else "\nNothing to fix: every template matches its target function.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
