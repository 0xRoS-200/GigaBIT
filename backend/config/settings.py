class AppSettings:
    JUDGE0_SUBMIT_URL: str = "http://172.26.218.167:2358/submissions"
    JUDGE0_RESULT_URL: str = "http://172.26.218.167:2358/submissions"
    
    LANGUAGES: dict = {
        "python3": 71,
        "javascript": 63,
        "c": 50,
        "cpp": 54,
        "java": 62
    }

settings = AppSettings()