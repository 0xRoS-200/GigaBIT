import json
from typing import Optional 
from fastapi import FastAPI, Depends, HTTPException, UploadFile, Form, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database.connection import get_db
from database.models import Problem
from core.driver import generate_driver
from core.judge import evaluate_against_sandbox

app = FastAPI(title="GigaBIT Hybrid Engine API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/evaluate")
async def process_candidate_submission(
    problem_key: str = Form(...),
    language: str = Form(...),
    user_code: Optional[str] = Form(None),                 
    code_file: Optional[UploadFile] = File(None),          
    db: Session = Depends(get_db)
):

    final_user_code = ""

    if code_file and code_file.filename:
        try:
            file_bytes = await code_file.read()
            final_user_code = file_bytes.decode("utf-8")
        except Exception:
            raise HTTPException(status_code=400, detail="Corrupted file transmission stream.")
    elif user_code and user_code.strip():
        final_user_code = user_code
    else:
        raise HTTPException(
            status_code=422, 
            detail="Evaluation payload missing code inputs. Provide a 'user_code' string or attach a 'code_file'."
        )

    problem = db.query(Problem).filter(Problem.problem_key == problem_key).first()
    if not problem:
        raise HTTPException(status_code=404, detail=f"Challenge key '{problem_key}' not discovered.")

    from concurrent.futures import ThreadPoolExecutor

    def eval_case(case):
        try:
            parsed_inputs = json.loads(case.inputs)
            prefix, suffix = generate_driver(language, problem.target_function, parsed_inputs)
            unified_execution_package = prefix + "\n" + final_user_code + "\n" + suffix
            metric_results = evaluate_against_sandbox(unified_execution_package, language, case.expected)
            return {
                "case_id": case.id,
                "inputs": parsed_inputs,
                "expected": case.expected,
                "observed": metric_results["observed_output"],
                "time_taken": metric_results["time_taken"],
                "memory_alloc": metric_results["memory_alloc"],
                "status": metric_results["status"],
                "is_correct": metric_results["is_correct"]
            }
        except Exception as error:
            return {
                "case_id": case.id,
                "status": "💥 PROCESSING_FAULT",
                "error_log": str(error),
                "is_correct": False
            }

    with ThreadPoolExecutor(max_workers=min(4, len(problem.test_cases))) as executor:
        report_matrix = list(executor.map(eval_case, problem.test_cases))

    total_passed = sum(1 for r in report_matrix if r.get("is_correct"))
    for r in report_matrix:
        r.pop("is_correct", None)

    return {
        "problem_title": problem.title,
        "score": f"{total_passed} / {len(problem.test_cases)}",
        "pass_percentage": (total_passed / len(problem.test_cases)) * 100,
        "results": report_matrix
    }