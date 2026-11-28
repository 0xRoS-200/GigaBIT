"""Print the model names the configured AI service offers, so LLM_MODEL / GEMINI_MODEL can be set correctly.

    python list_models.py

Uses LLM_PROVIDER from backend/.env (gemini, github or openai).
"""
import sys

import requests

from config.settings import settings
from core.llm import GITHUB_BASE_URL, GITHUB_DEFAULT_MODEL, GITHUB_HEADERS

CATALOG_URL = "https://models.github.ai/catalog/models"


def github() -> int:
    if not settings.GITHUB_MODELS_TOKEN:
        print("Set GITHUB_MODELS_TOKEN in backend/.env first.")
        return 1
    r = requests.get(CATALOG_URL, headers={"Authorization": f"Bearer {settings.GITHUB_MODELS_TOKEN}", **GITHUB_HEADERS}, timeout=30)
    if r.status_code != 200:
        print(f"GitHub Models answered {r.status_code}. The token needs the models:read permission.")
        return 1
    if "json" not in (r.headers.get("content-type") or ""):
        print(f"GitHub Models did not send a model list. It sent back {r.text.strip()[:60]!r} ({r.headers.get('content-type')}).")
        print("That is not GitHub's normal answer, so something on the network path (a proxy, firewall, VPN or a restricted shell) is probably replying.")
        print("Run this same command from the macOS Terminal app, on a different network if you can, and compare.")
        return 1
    rows = sorted(r.json(), key=lambda m: (m.get("rate_limit_tier") or "", m.get("id", "")))
    print(f"{'MODEL (use as LLM_MODEL)':45} {'FREE-LIMIT TIER':16} CAPABILITIES")
    for m in rows:
        if "chat-completion" not in (m.get("supported_output_modalities") or ["chat-completion"]) and "text" not in (m.get("supported_output_modalities") or ["text"]):
            continue
        caps = ", ".join(m.get("capabilities") or [])
        print(f"{m.get('id', '?'):45} {m.get('rate_limit_tier', '?'):16} {caps}")
    print(f"\nCurrent: {settings.LLM_MODEL or GITHUB_DEFAULT_MODEL} (endpoint {GITHUB_BASE_URL})")
    return 0


def gemini() -> int:
    if not settings.GEMINI_API_KEY:
        print("Set GEMINI_API_KEY in backend/.env first.")
        return 1
    r = requests.get("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", headers={"x-goog-api-key": settings.GEMINI_API_KEY}, timeout=30)
    if r.status_code != 200:
        print(f"Gemini answered {r.status_code}.")
        return 1
    for m in r.json().get("models", []):
        if "generateContent" in m.get("supportedGenerationMethods", []):
            print(m["name"].split("/", 1)[1])
    print(f"\nCurrent: {settings.GEMINI_MODEL}")
    return 0


def openai_style() -> int:
    if not (settings.LLM_BASE_URL and settings.LLM_API_KEY):
        print("Set LLM_BASE_URL and LLM_API_KEY in backend/.env first.")
        return 1
    r = requests.get(f"{settings.LLM_BASE_URL}/models", headers={"Authorization": f"Bearer {settings.LLM_API_KEY}"}, timeout=30)
    if r.status_code != 200 or "json" not in (r.headers.get("content-type") or ""):
        print(f"{settings.LLM_BASE_URL}/models answered {r.status_code} ({r.headers.get('content-type')}): {r.text.strip()[:120]!r}")
        print("A 401 or 403 means the key is wrong or lacks access.")
        return 1
    body = r.json()
    for m in sorted(body.get("data", body) if isinstance(body, dict) else body, key=lambda m: m.get("id", "")):
        print(m.get("id", "?"))
    print(f"\nCurrent: {settings.LLM_MODEL or '(not set: put one of the ids above in LLM_MODEL)'}")
    return 0


if __name__ == "__main__":
    provider = settings.LLM_PROVIDER
    handlers = {"github": github, "gemini": gemini, "openai": openai_style}
    if provider not in handlers:
        print(f"LLM_PROVIDER is '{provider}'. Use github, gemini or openai.")
        sys.exit(1)
    sys.exit(handlers[provider]())
