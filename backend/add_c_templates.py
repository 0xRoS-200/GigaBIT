import os
import json
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

c_templates = {
    "two-sum": "int* two_sum(int* nums, int numsSize, int target, int* returnSize) {\n    // Write your code here\n}",
    "fizz-buzz": "char** fizz_buzz(int n, int* returnSize) {\n    // Write your code here\n}",
    "reverse-string": "char* reverse_string(char* s) {\n    // Write your code here\n}",
    "is-even": "bool is_even(int n) {\n    // Write your code here\n}",
    "multiply-two": "int multiply_two(int n) {\n    // Write your code here\n}",
    "area-rectangle": "int area(int l, int w) {\n    // Write your code here\n}",
    "is-positive": "bool is_positive(int n) {\n    // Write your code here\n}",
    "string-length": "int string_length(char* s) {\n    // Write your code here\n}",
    "sum-array": "int sum_array(int* nums, int numsSize) {\n    // Write your code here\n}",
    "find-max": "int find_max(int* nums, int numsSize) {\n    // Write your code here\n}",
    "subtract-two": "int subtract(int a, int b) {\n    // Write your code here\n}",
    "first-element": "int get_first(int* nums, int numsSize) {\n    // Write your code here\n}",
    "last-element": "int get_last(int* nums, int numsSize) {\n    // Write your code here\n}"
}

with engine.connect() as conn:
    try:
        # Fetch current templates
        result = conn.execute(text("SELECT problem_key, starter_code FROM problems;")).fetchall()
        for row in result:
            key = row[0]
            if key in c_templates:
                starter = json.loads(row[1]) if isinstance(row[1], str) else row[1]
                starter["c"] = c_templates[key]
                conn.execute(text("UPDATE problems SET starter_code = :code WHERE problem_key = :key"), {"code": json.dumps(starter), "key": key})
        conn.commit()
        print("Successfully added C templates to all problems!")
    except Exception as e:
        conn.rollback()
        print("Error:", e)
