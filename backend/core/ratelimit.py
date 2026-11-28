import time
from collections import defaultdict, deque
from threading import Lock

from fastapi import Depends, HTTPException

from core.security import get_current_user
from database.models import User

# In-memory sliding window per user and bucket. Good for a single backend instance; a multi-instance
# deployment would need a shared store (e.g. Redis) instead.
_hits: dict = defaultdict(deque)
_lock = Lock()


def rate_limit(bucket: str, limit: int, window_seconds: int):
    def dependency(current_user: User = Depends(get_current_user)) -> User:
        now = time.monotonic()
        key = (bucket, current_user.id)
        with _lock:
            hits = _hits[key]
            while hits and now - hits[0] > window_seconds:
                hits.popleft()
            if len(hits) >= limit:
                retry = int(window_seconds - (now - hits[0])) + 1
                raise HTTPException(
                    status_code=429,
                    detail=f"Too many requests. Try again in {retry}s.",
                    headers={"Retry-After": str(retry)},
                )
            hits.append(now)
        return current_user

    return dependency
