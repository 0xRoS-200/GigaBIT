from pydantic import BaseModel
from typing import List

class TestCaseCreate(BaseModel):
    inputs: str
    expected: str

class ProblemCreate(BaseModel):
    problem_key: str
    title: str
    target_function: str
    language: str = "javascript"
    test_cases: List[TestCaseCreate]
    difficulty: str = "Easy"
    acceptance: str = "0%"
    frequency: str = "Low"
    tags: str = "[]"
    description: str = ""
    examples: str = "[]"
    constraints: str = "[]"
    starter_code: str = "{}"
    solution_code: str = "{}"
    companies: str = "[]"
