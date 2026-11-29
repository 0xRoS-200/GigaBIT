import time
import base64
import requests
from config.settings import settings

def to_base64(text: str) -> str:
    return base64.b64encode(text.encode("utf-8")).decode("utf-8")

def from_base64(b64_str: str) -> str:
    if not b64_str:
        return ""
    return base64.b64decode(b64_str.encode("utf-8")).decode("utf-8").strip()

def _judge_headers() -> dict:
    return {"X-Auth-Token": settings.JUDGE0_AUTH_TOKEN} if settings.JUDGE0_AUTH_TOKEN else {}

JUDGE_OFFLINE = "JUDGE_OFFLINE"

INTERNAL_ERROR = "INTERNAL ERROR"
INTERNAL_ERROR_RETRIES = 2


def evaluate_against_sandbox(final_code: str, language_key: str, expected_output: str) -> dict:
    """Run one submission. Judge0 occasionally reports a one-off INTERNAL ERROR (its sandbox failing to
    start when many jobs overlap), which says nothing about the code, so those runs are retried."""
    result = _evaluate_once(final_code, language_key, expected_output)
    for _ in range(INTERNAL_ERROR_RETRIES):
        if result.get("status") != INTERNAL_ERROR:
            break
        time.sleep(0.5)
        result = _evaluate_once(final_code, language_key, expected_output)
    return result


def _evaluate_once(final_code: str, language_key: str, expected_output: str) -> dict:
    submit_url = settings.JUDGE0_SUBMIT_URL
    result_url  = settings.JUDGE0_RESULT_URL

    payload = {
        "source_code": to_base64(final_code),
        "language_id": settings.LANGUAGES.get(language_key),
        "expected_output": to_base64(f"{expected_output}\n")
    }

    try:
        resp = requests.post(f"{submit_url}?base64_encoded=true&wait=false", json=payload, headers=_judge_headers(), timeout=30.0)
        res_json = resp.json()
    except requests.exceptions.ConnectionError:
        return {
            "status": JUDGE_OFFLINE,
            "is_correct": False,
            "observed_output": "The code judge is offline. Try again later.",
            "time_taken": "0 ms",
            "memory_alloc": "0 KB"
        }
    except requests.exceptions.Timeout:
        return {
            "status": "TIMEOUT",
            "is_correct": False,
            "observed_output": "Submission request timed out.",
            "time_taken": "0 ms",
            "memory_alloc": "0 KB"
        }

    status_id = res_json.get("status", {}).get("id", 0)
    token = res_json.get("token")

    if status_id < 3 and token:
        MAX_POLLS = 120
        POLL_DELAY = 0.5
        for _ in range(MAX_POLLS):
            time.sleep(POLL_DELAY)
            try:
                poll_resp = requests.get(f"{result_url}/{token}?base64_encoded=true", headers=_judge_headers(), timeout=5.0)
                res_json = poll_resp.json()
            except requests.exceptions.Timeout:
                continue
            poll_status_id = res_json.get("status", {}).get("id", 0)
            if poll_status_id == 6:
                raw_compile_err = res_json.get('compile_output')
                decoded_compile_err = base64.b64decode(raw_compile_err).decode('utf-8') if raw_compile_err else "None"
                return {
                    "status": "COMPILATION ERROR",
                    "observed_output": decoded_compile_err,
                    "time_taken": "0 ms",
                    "memory_alloc": "0 KB",
                    "is_correct": False
                }
            if poll_status_id >= 3:
                break
        else:
            return {
                "status": "TIMEOUT",
                "is_correct": False,
                "observed_output": "Sandbox did not finish in time.",
                "time_taken": f"{MAX_POLLS * POLL_DELAY * 1000:.0f} ms",
                "memory_alloc": "0 KB"
            }

    status_id   = res_json.get("status", {}).get("id")
    is_accepted = status_id == 3

    return {
        "status": "ACCEPTED" if is_accepted else res_json.get("status", {}).get("description", "ERROR").upper(),
        "is_correct": is_accepted,
        "observed_output": expected_output if is_accepted else from_base64(res_json.get("stdout")) or "None",
        "time_taken": f"{float(res_json.get('time', 0)) * 1000:.1f} ms" if res_json.get("time") else "0 ms",
        "memory_alloc": f"{int(res_json.get('memory', 0)):,} KB" if res_json.get("memory") else "0 KB"
    }