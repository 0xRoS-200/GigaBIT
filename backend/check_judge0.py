"""Run a tiny real program in each language PlayLogix supports and report whether Judge0 handled it.

    python check_judge0.py

Run it after starting Judge0 (./dev.sh), or after switching to the slim image, to prove code execution works.
"""
import sys
import time

import requests

from config.settings import settings
from core.judge import _judge_headers, from_base64, to_base64

PROGRAMS = {
    "python3 (71)": (71, 'print("ok")'),
    "javascript (63)": (63, 'console.log("ok")'),
    "c (50)": (50, '#include <stdio.h>\nint main(void){ printf("ok\\n"); return 0; }'),
    "c++ (54)": (54, '#include <iostream>\n#include <vector>\nint main(){ std::vector<int> v{1,2}; std::cout << "ok" << std::endl; }'),
    "java (62)": (62, 'public class Main { public static void main(String[] a){ System.out.println("ok"); } }'),
}


def run(language_id: int, source: str) -> dict:
    created = requests.post(
        f"{settings.JUDGE0_SUBMIT_URL}?base64_encoded=true&wait=false",
        json={"source_code": to_base64(source), "language_id": language_id}, headers=_judge_headers(), timeout=30,
    ).json()
    token = created.get("token")
    if not token:
        return {"status": {"description": f"not accepted: {created}"}}
    for _ in range(80):
        time.sleep(0.5)
        result = requests.get(f"{settings.JUDGE0_SUBMIT_URL}/{token}?base64_encoded=true", headers=_judge_headers(), timeout=10).json()
        if result["status"]["id"] >= 3:
            return result
    return {"status": {"description": "timed out"}}


def main() -> int:
    failures = 0
    for label, (language_id, source) in PROGRAMS.items():
        try:
            r = run(language_id, source)
        except requests.exceptions.RequestException as e:
            print(f"Judge0 is not reachable at {settings.JUDGE0_SUBMIT_URL}: {e.__class__.__name__}")
            return 2
        out = from_base64(r.get("stdout"))
        ok = r["status"]["description"] == "Accepted" and out == "ok"
        failures += 0 if ok else 1
        detail = "" if ok else f"  stdout={out!r} compile={from_base64(r.get('compile_output'))[:100]!r} stderr={from_base64(r.get('stderr'))[:100]!r} message={from_base64(r.get('message'))[:100]!r}"
        print(f"{'PASS' if ok else 'FAIL'}  {label:16} {r['status']['description']}{detail}")
    print("\nAll languages work." if not failures else f"\n{failures} language(s) failed.")
    return 1 if failures else 0


if __name__ == "__main__":
    sys.exit(main())
