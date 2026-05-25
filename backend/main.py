import json
from typing import Optional 
from fastapi import FastAPI, Depends, HTTPException, UploadFile, Form, File
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, joinedload

from database.connection import get_db, engine, Base
from database.models import Problem, TestCase, User
from schemas.problem import ProblemCreate
from schemas.user import UserCreate, UserLogin, Token, UserResponse, ProfileUpdate
from core.driver import generate_driver
from core.judge import evaluate_against_sandbox
from core.security import get_current_user
import os
import resend

# Create all tables (useful for when we switch DBs)
Base.metadata.create_all(bind=engine)

resend.api_key = os.getenv("RESEND_API_KEY", "")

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
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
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

    pass_percentage = (total_passed / len(problem.test_cases)) * 100 if len(problem.test_cases) > 0 else 0

    if pass_percentage == 100:
        current_user.questions_solved += 1
        current_user.score += 100 # Arbitrary 100 points per problem
        db.commit()

    return {
        "problem_title": problem.title,
        "score": f"{total_passed} / {len(problem.test_cases)}",
        "pass_percentage": pass_percentage,
        "results": report_matrix
    }

# --- Auth Endpoints ---
@app.get("/api/me")
async def get_my_profile(current_user: User = Depends(get_current_user)):
    return {
        "id": current_user.id,
        "email": current_user.email,
        "name": current_user.name,
        "score": current_user.score,
        "questions_solved": current_user.questions_solved,
        "location": current_user.location,
        "linkedin": current_user.linkedin,
        "github": current_user.github,
        "skills": current_user.skills,
        "photo_url": current_user.photo_url,
        "role": current_user.role
    }

@app.put("/api/me")
async def update_my_profile(
    profile_data: ProfileUpdate, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    if profile_data.name is not None:
        current_user.name = profile_data.name
    if profile_data.location is not None:
        current_user.location = profile_data.location
    if profile_data.linkedin is not None:
        current_user.linkedin = profile_data.linkedin
    if profile_data.github is not None:
        current_user.github = profile_data.github
    if profile_data.skills is not None:
        current_user.skills = profile_data.skills
    if profile_data.photo_url is not None:
        current_user.photo_url = profile_data.photo_url
        
    db.commit()
    db.refresh(current_user)
    return {"message": "Profile updated successfully"}

# --- Problem Endpoints ---
@app.post("/api/problems")
async def create_problem(problem_data: ProblemCreate, db: Session = Depends(get_db), current_user: User = Depends(get_current_user)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Not authorized to create problems")
    
    existing_problem = db.query(Problem).filter(Problem.problem_key == problem_data.problem_key).first()
    if existing_problem:
        raise HTTPException(status_code=400, detail=f"Challenge key '{problem_data.problem_key}' already exists.")

    new_problem = Problem(
        problem_key=problem_data.problem_key,
        title=problem_data.title,
        target_function=problem_data.target_function,
        difficulty=problem_data.difficulty,
        acceptance=problem_data.acceptance,
        frequency=problem_data.frequency,
        tags=problem_data.tags,
        description=problem_data.description,
        examples=problem_data.examples,
        constraints=problem_data.constraints,
        starter_code=problem_data.starter_code,
        solution_code=problem_data.solution_code
    )
    db.add(new_problem)
    db.commit()
    db.refresh(new_problem)

    test_cases_to_add = [
        TestCase(problem_id=new_problem.id, inputs=tc.inputs, expected=tc.expected)
        for tc in problem_data.test_cases
    ]
    db.add_all(test_cases_to_add)
    db.commit()

    return {"message": "Problem created successfully", "problem_id": new_problem.id}

@app.get("/api/problems")
async def get_problems(db: Session = Depends(get_db)):
    problems = db.query(Problem).options(joinedload(Problem.test_cases)).all()
    result = []
    for p in problems:
        result.append({
            "id": p.id,
            "problem_key": p.problem_key,
            "title": p.title,
            "target_function": p.target_function,
            "difficulty": p.difficulty,
            "acceptance": p.acceptance,
            "frequency": p.frequency,
            "tags": p.tags,
            "description": p.description,
            "examples": p.examples,
            "constraints": p.constraints,
            "starter_code": p.starter_code,
            "solution_code": p.solution_code,
            "test_cases_count": len(p.test_cases)
        })
    return result

@app.delete("/api/problems/{problem_id}")
async def delete_problem(problem_id: int, db: Session = Depends(get_db)):
    problem = db.query(Problem).filter(Problem.id == problem_id).first()
    if not problem:
        raise HTTPException(status_code=404, detail="Problem not found")
    
    db.delete(problem)
    db.commit()
    return {"message": "Problem deleted successfully"}