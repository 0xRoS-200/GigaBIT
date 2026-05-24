from pydantic import BaseModel
from typing import List, Dict, Any

class TestCaseSchema(BaseModel):
    id: int
    inputs: List[Any]
    expected: str

class SubmissionRequest(BaseModel):
    user_code: str
    language: str
    target_function: str
    test_suite: List[TestCaseSchema]