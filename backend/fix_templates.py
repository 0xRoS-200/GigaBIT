import os
import json
from dotenv import load_dotenv
from sqlalchemy import create_engine, text

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)

fixes = {
    "two-sum": json.dumps({
        "python3": "def two_sum(nums, target):\n    # Write your code here\n    pass",
        "javascript": "function two_sum(nums, target) {\n    // Write your code here\n}",
        "cpp": "class Solution {\npublic:\n    std::vector<int> two_sum(std::vector<int>& nums, int target) {\n        // Write your code here\n    }\n};",
        "java": "class Solution {\n    public int[] two_sum(int[] nums, int target) {\n        // Write your code here\n    }\n}"
    }),
    "fizz-buzz": json.dumps({
        "python3": "def fizz_buzz(n):\n    # Write your code here\n    pass",
        "javascript": "function fizz_buzz(n) {\n    // Write your code here\n}",
        "cpp": "class Solution {\npublic:\n    std::vector<std::string> fizz_buzz(int n) {\n        // Write your code here\n    }\n};",
        "java": "class Solution {\n    public List<String> fizz_buzz(int n) {\n        // Write your code here\n    }\n}"
    }),
    "reverse-string": json.dumps({
        "python3": "def reverse_string(s):\n    # Write your code here\n    pass",
        "javascript": "function reverse_string(s) {\n    // Write your code here\n}",
        "cpp": "class Solution {\npublic:\n    std::string reverse_string(std::string s) {\n        // Write your code here\n    }\n};",
        "java": "class Solution {\n    public String reverse_string(String s) {\n        // Write your code here\n    }\n}"
    })
}

with engine.connect() as conn:
    try:
        for key, code in fixes.items():
            conn.execute(text("UPDATE problems SET starter_code = :code WHERE problem_key = :key"), {"code": code, "key": key})
        conn.commit()
        print("Successfully updated broken templates!")
    except Exception as e:
        conn.rollback()
        print("Error:", e)
