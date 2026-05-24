import json
from database.connection import SessionLocal
from database.models import Problem, TestCase

db = SessionLocal()

#Create problem definition record
two_sum = Problem(
    problem_key="two_sum",
    title="Two Sum Challenge",
    target_function="twoSum",
    language="javascript"
)
db.add(two_sum)
db.commit()

#hidden test cases
db.add_all([
    TestCase(problem_id=two_sum.id, inputs=json.dumps([[2, 7, 11, 15], 9]), expected="[0,1]"),
    TestCase(problem_id=two_sum.id, inputs=json.dumps([[3, 2, 4], 6]), expected="[1,2]")
])

db.commit()
db.close()
print("🚀 Two Sum challenge successfully injected into SQLite DBMS!")