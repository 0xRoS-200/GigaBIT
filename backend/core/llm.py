"""One function, generate_json(), backed by Gemini, GitHub Models or any OpenAI-style API.

Pick the service with LLM_PROVIDER in backend/.env. Every caller asks for JSON that matches a schema
and validates the answer itself, so a weaker free model is caught by that validation rather than trusted.
"""
import json
import re
from typing import Optional

import requests
from fastapi import HTTPException

from config.settings import settings

_GEMINI_URL = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
GITHUB_BASE_URL = "https://models.github.ai/inference"
GITHUB_DEFAULT_MODEL = "openai/gpt-4.1-mini"
GITHUB_HEADERS = {"Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"}
TIMEOUT_SECONDS = 90


def generate_json(system: str, prompt: str, schema: dict, temperature: float = 0.2) -> dict:
    """Return the parsed JSON object that matches `schema`.

    `schema` is written in Gemini's style (upper-case type names); it is converted for other providers.
    Raises HTTPException: 503 when the service is not configured or unreachable, 429 on rate limits,
    502 for any other failure, each with a message that says what to fix."""
    provider = settings.LLM_PROVIDER
    if provider == "gemini":
        return _gemini(system, prompt, schema, temperature)
    if provider == "github":
        if not settings.GITHUB_MODELS_TOKEN:
            raise HTTPException(status_code=503, detail="GitHub Models is not configured on this server (set GITHUB_MODELS_TOKEN).")
        return _openai_style(
            label="GitHub Models", base_url=GITHUB_BASE_URL, token=settings.GITHUB_MODELS_TOKEN,
            model=settings.LLM_MODEL or GITHUB_DEFAULT_MODEL, extra_headers=GITHUB_HEADERS,
            system=system, prompt=prompt, schema=schema, temperature=temperature,
        )
    if provider == "openai":
        if not (settings.LLM_BASE_URL and settings.LLM_API_KEY and settings.LLM_MODEL):
            raise HTTPException(status_code=503, detail="The AI service is not configured on this server (set LLM_BASE_URL, LLM_API_KEY and LLM_MODEL).")
        return _openai_style(
            label="The AI service", base_url=settings.LLM_BASE_URL, token=settings.LLM_API_KEY, model=settings.LLM_MODEL,
            extra_headers={}, system=system, prompt=prompt, schema=schema, temperature=temperature,
        )
    raise HTTPException(status_code=503, detail=f"Unknown LLM_PROVIDER '{provider}'. Use gemini, github or openai.")


# ------------------------------------------------------------------ shared helpers

def _error_message(resp: requests.Response) -> str:
    try:
        body = resp.json()
    except ValueError:
        return ""
    error = body.get("error") if isinstance(body, dict) else None
    if isinstance(error, dict):
        return str(error.get("message", ""))
    return error if isinstance(error, str) else ""


def _post(url: str, headers: dict, body: dict, label: str) -> requests.Response:
    try:
        return requests.post(url, headers=headers, json=body, timeout=TIMEOUT_SECONDS)
    except requests.exceptions.RequestException:
        raise HTTPException(status_code=503, detail=f"Could not reach {label}.")


def _parse_json_text(text: str) -> dict:
    """Parse a JSON object from model text. Tolerates a ```json fence and prose around the object."""
    text = text.strip()
    fenced = re.match(r"^```(?:json)?\s*(.*?)\s*```$", text, re.DOTALL)
    candidate = fenced.group(1) if fenced else text
    try:
        parsed = json.loads(candidate)
    except ValueError:
        start, end = candidate.find("{"), candidate.rfind("}")
        if start == -1 or end <= start:
            raise
        parsed = json.loads(candidate[start:end + 1])
    if not isinstance(parsed, dict):
        raise ValueError("not a JSON object")
    return parsed


def _snippet(text: str, limit: int = 90) -> str:
    return re.sub(r"\s+", " ", text).strip()[:limit]


def _unreadable(label: str, resp: requests.Response, content: Optional[str] = None, finish: Optional[str] = None) -> HTTPException:
    """Say WHY a 200 reply could not be used, and keep the raw start of it in the server log."""
    content_type = (resp.headers.get("content-type") or "").split(";")[0]
    print(f"[llm] unreadable reply from {label}: HTTP {resp.status_code} {content_type} finish={finish} body={_snippet(resp.text, 300)!r}", flush=True)
    if content_type and "json" not in content_type:
        detail = (f"{label} sent back '{_snippet(resp.text, 40)}' ({content_type}) instead of an answer. "
                  "Something between this server and the service (a proxy, firewall or VPN) may be intercepting the request.")
    elif finish == "length":
        detail = f"The answer from {label} was cut off (it hit the output limit). Try a smaller request, or a model with a larger limit."
    elif finish == "content_filter":
        detail = f"{label} blocked the answer with its content filter."
    elif not content:
        detail = f"{label} returned an empty answer."
    else:
        detail = f"{label} did not reply with valid JSON (it said: '{_snippet(content, 60)}'). Try again, or choose a stronger model in LLM_MODEL."
    return HTTPException(status_code=502, detail=detail)


# ------------------------------------------------------------------ Gemini

def _gemini_explain(resp: requests.Response) -> str:
    message = _error_message(resp)
    code = resp.status_code
    if code == 402:
        return "Gemini has no credits left on this API key's Google project. Add credits in Google AI Studio, or use a key from a project with free quota."
    if code == 404:
        return f"Gemini model '{settings.GEMINI_MODEL}' was not found. Check GEMINI_MODEL (for example gemini-2.5-flash)."
    if code in (400, 401, 403) and ("API key" in message or "api key" in message or code in (401, 403)):
        return "Gemini rejected the API key. Check GEMINI_API_KEY."
    return f"Gemini request failed ({code}): {message[:200]}" if message else f"Gemini request failed ({code})."


def _gemini(system: str, prompt: str, schema: dict, temperature: float) -> dict:
    if not settings.GEMINI_API_KEY:
        raise HTTPException(status_code=503, detail="Gemini is not configured on this server (set GEMINI_API_KEY).")
    body = {
        "systemInstruction": {"parts": [{"text": system}]},
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {"responseMimeType": "application/json", "responseSchema": schema, "temperature": temperature},
    }
    resp = _post(
        _GEMINI_URL.format(model=settings.GEMINI_MODEL),
        {"x-goog-api-key": settings.GEMINI_API_KEY, "Content-Type": "application/json"}, body, "Gemini",
    )
    if resp.status_code == 429:
        raise HTTPException(status_code=429, detail="Gemini rate limit reached. Try again shortly.")
    if resp.status_code != 200:
        raise HTTPException(status_code=502, detail=_gemini_explain(resp))
    try:
        return _parse_json_text(resp.json()["candidates"][0]["content"]["parts"][0]["text"])
    except (KeyError, IndexError, ValueError, TypeError):
        raise HTTPException(status_code=502, detail="Gemini returned an unreadable response.")


# ------------------------------------------------------------------ OpenAI-style (GitHub Models and others)

def to_json_schema(node):
    """Gemini-style schema (STRING, OBJECT, ...) to standard JSON Schema (string, object, ...)."""
    if isinstance(node, dict):
        out = {k: (v.lower() if k == "type" and isinstance(v, str) else to_json_schema(v)) for k, v in node.items()}
        if out.get("type") == "object":
            out.setdefault("additionalProperties", False)
        return out
    if isinstance(node, list):
        return [to_json_schema(x) for x in node]
    return node


def _openai_explain(label: str, resp: requests.Response, model: str) -> str:
    message = _error_message(resp)
    code = resp.status_code
    github = label == "GitHub Models"
    if code in (401, 403):
        return ("GitHub Models rejected the token. Use a token with the models:read permission (GITHUB_MODELS_TOKEN)."
                if github else f"{label} rejected the API key. Check LLM_API_KEY.")
    if code == 404:
        lowered = message.lower()
        if "model" in lowered and ("not exist" in lowered or "not found" in lowered or "no access" in lowered or "access to it" in lowered):
            return f"{label} has no model '{model}'. Check LLM_MODEL (run python list_models.py to see the available ones)."
        # A 404 that is not about the model means the request address itself is wrong.
        return f"{label} said the address was not found ({message[:80] or '404'}). Check LLM_BASE_URL, which should look like https://api.groq.com/openai/v1, and LLM_MODEL."
    if code == 402:
        return f"{label} says this account is out of credits."
    if code in (413,) or "tokens_limit" in message.lower() or "too large" in message.lower():
        return f"The request was too large for the free limits of {label}."
    return f"{label} request failed ({code}): {message[:200]}" if message else f"{label} request failed ({code})."


def _openai_style(*, label: str, base_url: str, token: str, model: str, extra_headers: dict,
                  system: str, prompt: str, schema: dict, temperature: float) -> dict:
    headers = {"Authorization": f"Bearer {token}", "Content-Type": "application/json", **extra_headers}
    url = f"{base_url}/chat/completions"
    json_schema = to_json_schema(schema)

    def ask(response_format: dict, system_text: str) -> requests.Response:
        return _post(url, headers, {
            "model": model, "temperature": temperature, "response_format": response_format,
            "messages": [{"role": "system", "content": system_text}, {"role": "user", "content": prompt}],
        }, label)

    resp = ask({"type": "json_schema", "json_schema": {"name": "result", "schema": json_schema}}, system)
    if resp.status_code == 400:
        # Some models do not support schema-constrained output: fall back to plain JSON mode, with the
        # schema spelled out in the instructions. The caller validates the result either way.
        resp = ask({"type": "json_object"}, f"{system}\n\nReply with a single JSON object that matches this JSON Schema:\n{json.dumps(json_schema)}")

    if resp.status_code == 429:
        wait = resp.headers.get("Retry-After")
        hint = f" Try again in about {wait} seconds." if wait and wait.isdigit() else " Try again later."
        raise HTTPException(status_code=429, detail=f"{label} rate limit reached (free tiers are limited per minute and per day).{hint}")
    if resp.status_code != 200:
        raise HTTPException(status_code=502, detail=_openai_explain(label, resp, model))
    try:
        choice = resp.json()["choices"][0]
    except (KeyError, IndexError, ValueError, TypeError, AttributeError):
        raise _unreadable(label, resp)
    content = choice.get("message", {}).get("content") if isinstance(choice, dict) else None
    if isinstance(content, list):  # some services return a list of text parts
        content = "".join(p.get("text", "") for p in content if isinstance(p, dict))
    finish = choice.get("finish_reason") if isinstance(choice, dict) else None
    try:
        return _parse_json_text(content or "")
    except ValueError:
        raise _unreadable(label, resp, content, finish)
