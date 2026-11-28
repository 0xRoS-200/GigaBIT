import json
import requests
from fastapi import HTTPException

from config.settings import settings

_ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"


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
        raise HTTPException(status_code=502, detail=f"Gemini request failed ({resp.status_code}).")

    try:
        text = resp.json()["candidates"][0]["content"]["parts"][0]["text"]
        return json.loads(text)
    except (KeyError, IndexError, ValueError, TypeError):
        raise HTTPException(status_code=502, detail="Gemini returned an unreadable response.")
