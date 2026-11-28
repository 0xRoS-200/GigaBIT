import os
from dotenv import load_dotenv

load_dotenv()

JUDGE0_URL = os.getenv("JUDGE0_URL", "http://localhost:2358").rstrip("/")
# Sent as X-Auth-Token when set (Judge0's AUTHN_HEADER / AUTHN_TOKEN). Required once Judge0 is reachable from the internet.
JUDGE0_AUTH_TOKEN = os.getenv("JUDGE0_AUTH_TOKEN", "")

GEMINI_API_KEY = os.getenv("GEMINI_API_KEY", "")
GEMINI_MODEL = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

# Comma-separated list of allowed browser origins, e.g. "https://playlogix.vercel.app".
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",") if o.strip()]

class AppSettings:
    CORS_ORIGINS: list = CORS_ORIGINS
    JUDGE0_AUTH_TOKEN: str = JUDGE0_AUTH_TOKEN
    GEMINI_API_KEY: str = GEMINI_API_KEY
    GEMINI_MODEL: str = GEMINI_MODEL
    JUDGE0_SUBMIT_URL: str = f"{JUDGE0_URL}/submissions"
    JUDGE0_RESULT_URL: str = f"{JUDGE0_URL}/submissions"
    
    LANGUAGES: dict = {
        "python3": 71,
        "javascript": 63,
        "c": 50,
        "cpp": 54,
        "java": 62
    }

settings = AppSettings()