import os
import json
from database.connection import engine, Base, SessionLocal
from database.models import Problem, TestCase

def seed_database():
    database_file = "./playlogix.db"
    
    # Clean recreate: Delete old database file if it exists to clear corrupted mappings
    if os.path.exists(database_file):
        try:
            os.remove(database_file)
            print("🧹 Flushed existing playlogix.db binary tracking storage.")
        except PermissionError:
            print("⚠️ Database busy. Make sure Uvicorn is paused before seeding.")
            return

    # 1. Create relational tables based on modern SQLAlchemy schema metadata definitions
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    print("🌱 Database initialized. Generating dynamic challenge profiles...")

    # 2. SEED: Python3 Addition Challenge
    add_prob = Problem(
        problem_key="add", 
        title="Addition Challenge", 
        target_function="add", 
        language="python3"
    )
    db.add(add_prob)
    db.commit() # Commits to generate auto-incremented primary keys

    db.add_all([
        TestCase(problem_id=add_prob.id, inputs=json.dumps([12, 8]), expected="20"),
        TestCase(problem_id=add_prob.id, inputs=json.dumps([-5, -5]), expected="-10")
    ])

    # 3. SEED: JavaScript Reverse String Challenge
    rev_prob = Problem(
        problem_key="reverse_string", 
        title="Reverse String Challenge", 
        target_function="reverseString", 
        language="javascript"
    )
    db.add(rev_prob)
    db.commit()

    db.add_all([
        TestCase(problem_id=rev_prob.id, inputs=json.dumps(["rohit"]), expected="tihor"),
        TestCase(problem_id=rev_prob.id, inputs=json.dumps(["coding"]), expected="gnidoc")
    ])

    db.commit()
    db.close()
    print("✅ PlayLogix Database successfully populated with cross-language test matrices.")

if __name__ == "__main__":
    seed_database()