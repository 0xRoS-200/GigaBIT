"""Fill a study list with AI-written problems, each checked in Judge0 before it is saved.

    python generate_lists.py blind75                 # generate everything as hidden drafts
    python generate_lists.py blind75 --limit 10      # only the next 10 not yet done
    python generate_lists.py blind75 --publish       # save as published instead of drafts

Needs an AI service configured in backend/.env (LLM_PROVIDER plus its key) and Judge0 running (./dev.sh).
Progress is kept in data/lists/<name>.progress.json, so an interrupted run resumes where it stopped.
"""
import argparse
import json
import sys
import time
from pathlib import Path

from fastapi import HTTPException

from core.problem_generator import generate_and_save
from database.connection import SessionLocal, engine
from database.migrate import init_schema

DATA = Path(__file__).parent / "data" / "lists"
ATTEMPTS_PER_ITEM = 3


def load_progress(path: Path) -> dict:
    return json.loads(path.read_text()) if path.exists() else {"done": [], "failed": []}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("list", help="name of a file in data/lists, without .json (for example blind75)")
    ap.add_argument("--limit", type=int, default=0, help="stop after this many new problems (0 = all)")
    ap.add_argument("--publish", action="store_true", help="publish immediately instead of saving drafts")
    args = ap.parse_args()

    source = DATA / f"{args.list}.json"
    if not source.exists():
        print(f"No such list: {source}")
        return 1
    spec = json.loads(source.read_text())
    progress_path = DATA / f"{args.list}.progress.json"
    progress = load_progress(progress_path)
    status = "published" if args.publish else "draft"

    init_schema(engine)
    db = SessionLocal()
    made = 0
    try:
        for index, item in enumerate(spec["items"]):
            if index in progress["done"]:
                continue
            if args.limit and made >= args.limit:
                break
            label = f"[{index + 1}/{len(spec['items'])}] {item['topic'][:70]}"
            saved = False
            limited = 0
            for attempt in range(1, ATTEMPTS_PER_ITEM + 1):
                try:
                    result = generate_and_save(
                        db, difficulty=item["difficulty"], count=1, topic=item["topic"],
                        collections=[spec["name"]], status=status,
                    )
                except HTTPException as e:
                    if e.status_code == 429:  # rate limit: wait and try the same item again
                        limited += 1
                        print(f"{label}: rate limited, waiting 30s")
                        time.sleep(30)
                        continue
                    print(f"{label}: stopping, {e.detail}")  # 503 and similar: Judge0 or Gemini is unavailable
                    return 2
                if result["created"]:
                    print(f"{label}: saved '{result['created'][0]['title']}'")
                    saved = True
                    break
                print(f"{label}: rejected ({result['rejected'][0]['reason'] if result['rejected'] else 'nothing returned'}), attempt {attempt}")
            if not saved and limited == ATTEMPTS_PER_ITEM:
                # Every attempt hit the rate limit (for example a free daily cap): the problem is fine, the quota is
                # used up. Stop without marking it failed, so the next run picks up exactly here.
                print(f"{label}: still rate limited, stopping. Run again later; progress is saved.")
                return 3
            progress["done" if saved else "failed"].append(index)
            progress_path.write_text(json.dumps(progress))
            made += 1 if saved else 0
            time.sleep(2)  # stay well inside Gemini's per-minute limits
    finally:
        db.close()

    print(f"\nDone this run: {made} saved. Total saved {len(progress['done'])}, failed {len(set(progress['failed']) - set(progress['done']))}, of {len(spec['items'])}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
