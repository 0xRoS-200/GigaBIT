import json
import requests
from fastapi import HTTPException

from config.settings import settings

_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


def _explain(resp: requests.Response) -> str:
    """A short, useful reason for a failed Gemini call, taken from Google's own error message."""
    try:
        body = resp.json()
    except ValueError:
        body = None
    error = body.get("error") if isinstance(body, dict) else None
    message = str(error.get("message", "")) if isinstance(error, dict) else ""
    code = resp.status_code
    if code == 402:
        return "Gemini has no credits left on this API key's Google project. Add credits in Google AI Studio, or use a key from a project with free quota."
    if code == 404:
        return f"Gemini model '{settings.GEMINI_MODEL}' was not found. Check GEMINI_MODEL (for example gemini-2.5-flash)."
    if code in (400, 401, 403) and ("API key" in message or "api key" in message or code in (401, 403)):
        return "Gemini rejected the API key. Check GEMINI_API_KEY."
    return f"Gemini request failed ({code}): {message[:200]}" if message else f"Gemini request failed ({code})."


def generate_json(system: str, prompt: str, schema: dict, temperature: float = 0.2) -> dict:
    """Call Gemini and return the parsed JSON object that matches `schema`.

    Raises HTTPException: 503 when no key is configured or Gemini is unreachable, 502 on a bad reply.
    """
    if not settings.GEMINI_API_KEY:
        raise HTTPException(status_code=503, detail="Gemini is not configured on this server.")

    body = {
        "systemInstruction": {"parts": [{"text": system}]},
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseMimeType": "application/json",
            "responseSchema": schema,
            "temperature": temperature,
        },
    }
    try:
        resp = requests.post(
            _ENDPOINT.format(model=settings.GEMINI_MODEL),
            headers={"x-goog-api-key": settings.GEMINI_API_KEY, "Content-Type": "application/json"},
            json=body,
            timeout=60,
        )
    except requests.exceptions.RequestException:
        raise HTTPException(status_code=503, detail="Could not reach Gemini.")

    if resp.status_code == 429:
        raise HTTPException(status_code=429, detail="Gemini rate limit reached. Try again shortly.")
    if resp.status_code != 200:
        raise HTTPException(status_code=502, detail=_explain(resp))

    try:
        text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
        return json.loads(text)
    except (KeyError, IndexError, ValueError, TypeError):
        raise HTTPException(status_code=502, detail="Gemini returned an unreadable response.")
