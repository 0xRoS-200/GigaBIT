from database.models import Problem


def serialize_problem(p: Problem) -> dict:
    return {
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
        "companies": p.companies or "[]",
        "collections": p.collections or "[]",
        "status": p.status or "published",
        "test_cases_count": len(p.test_cases),
    }
