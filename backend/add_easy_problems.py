import json
from database.connection import SessionLocal, engine, Base
from database.models import Problem, TestCase

def seed_easy_problems():
    db = SessionLocal()
    
    problems = [
        {
            "problem_key": "is-even",
            "title": "Check if Even",
            "target_function": "is_even",
            "difficulty": "Easy",
            "acceptance": "95.0%",
            "frequency": "Low",
            "tags": json.dumps(["Math", "Basics"]),
            "description": "Write a function that takes an integer `n` and returns `true` if it is even, and `false` otherwise.",
            "examples": json.dumps([
                {"input": "n = 4", "output": "true"},
                {"input": "n = 7", "output": "false"}
            ]),
            "constraints": json.dumps(["-1000 <= n <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def is_even(n):\n    # Write your code here\n    pass",
                "javascript": "function is_even(n) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    bool is_even(int n) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public boolean is_even(int n) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def is_even(n):\n    return n % 2 == 0",
                "javascript": "function is_even(n) {\n    return n % 2 === 0;\n}",
                "cpp": "class Solution {\npublic:\n    bool is_even(int n) {\n        return n % 2 == 0;\n    }\n};",
                "java": "class Solution {\n    public boolean is_even(int n) {\n        return n % 2 == 0;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ 4 ]", "expected": "true"},
                {"inputs": "[ 7 ]", "expected": "false"},
                {"inputs": "[ 0 ]", "expected": "true"}
            ]
        },
        {
            "problem_key": "multiply-two",
            "title": "Multiply by Two",
            "target_function": "multiply_two",
            "difficulty": "Easy",
            "acceptance": "99.0%",
            "frequency": "Low",
            "tags": json.dumps(["Math", "Basics"]),
            "description": "Given an integer `n`, return the integer multiplied by 2.",
            "examples": json.dumps([
                {"input": "n = 5", "output": "10"},
                {"input": "n = -3", "output": "-6"}
            ]),
            "constraints": json.dumps(["-1000 <= n <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def multiply_two(n):\n    # Write your code here\n    pass",
                "javascript": "function multiply_two(n) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int multiply_two(int n) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int multiply_two(int n) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def multiply_two(n):\n    return n * 2",
                "javascript": "function multiply_two(n) {\n    return n * 2;\n}",
                "cpp": "class Solution {\npublic:\n    int multiply_two(int n) {\n        return n * 2;\n    }\n};",
                "java": "class Solution {\n    public int multiply_two(int n) {\n        return n * 2;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ 5 ]", "expected": "10"},
                {"inputs": "[ -3 ]", "expected": "-6"},
                {"inputs": "[ 0 ]", "expected": "0"}
            ]
        },
        {
            "problem_key": "area-rectangle",
            "title": "Area of Rectangle",
            "target_function": "area",
            "difficulty": "Easy",
            "acceptance": "98.0%",
            "frequency": "Low",
            "tags": json.dumps(["Math"]),
            "description": "Given the length `l` and width `w` of a rectangle, return its area.",
            "examples": json.dumps([
                {"input": "l = 5, w = 4", "output": "20"},
                {"input": "l = 10, w = 10", "output": "100"}
            ]),
            "constraints": json.dumps(["0 <= l, w <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def area(l, w):\n    # Write your code here\n    pass",
                "javascript": "function area(l, w) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int area(int l, int w) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int area(int l, int w) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def area(l, w):\n    return l * w",
                "javascript": "function area(l, w) {\n    return l * w;\n}",
                "cpp": "class Solution {\npublic:\n    int area(int l, int w) {\n        return l * w;\n    }\n};",
                "java": "class Solution {\n    public int area(int l, int w) {\n        return l * w;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ 5, 4 ]", "expected": "20"},
                {"inputs": "[ 10, 10 ]", "expected": "100"},
                {"inputs": "[ 0, 5 ]", "expected": "0"}
            ]
        },
        {
            "problem_key": "is-positive",
            "title": "Check if Positive",
            "target_function": "is_positive",
            "difficulty": "Easy",
            "acceptance": "97.0%",
            "frequency": "Low",
            "tags": json.dumps(["Math"]),
            "description": "Return `true` if `n` is strictly greater than 0, otherwise `false`.",
            "examples": json.dumps([
                {"input": "n = 5", "output": "true"},
                {"input": "n = -2", "output": "false"}
            ]),
            "constraints": json.dumps(["-1000 <= n <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def is_positive(n):\n    # Write your code here\n    pass",
                "javascript": "function is_positive(n) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    bool is_positive(int n) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public boolean is_positive(int n) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def is_positive(n):\n    return n > 0",
                "javascript": "function is_positive(n) {\n    return n > 0;\n}",
                "cpp": "class Solution {\npublic:\n    bool is_positive(int n) {\n        return n > 0;\n    }\n};",
                "java": "class Solution {\n    public boolean is_positive(int n) {\n        return n > 0;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ 5 ]", "expected": "true"},
                {"inputs": "[ -2 ]", "expected": "false"},
                {"inputs": "[ 0 ]", "expected": "false"}
            ]
        },
        {
            "problem_key": "string-length",
            "title": "String Length",
            "target_function": "string_length",
            "difficulty": "Easy",
            "acceptance": "96.0%",
            "frequency": "Low",
            "tags": json.dumps(["String"]),
            "description": "Return the length of the given string `s`.",
            "examples": json.dumps([
                {"input": "s = \"hello\"", "output": "5"},
                {"input": "s = \"\"", "output": "0"}
            ]),
            "constraints": json.dumps(["0 <= s.length <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def string_length(s):\n    # Write your code here\n    pass",
                "javascript": "function string_length(s) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int string_length(std::string s) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int string_length(String s) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def string_length(s):\n    return len(s)",
                "javascript": "function string_length(s) {\n    return s.length;\n}",
                "cpp": "class Solution {\npublic:\n    int string_length(std::string s) {\n        return s.length();\n    }\n};",
                "java": "class Solution {\n    public int string_length(String s) {\n        return s.length();\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ \"hello\" ]", "expected": "5"},
                {"inputs": "[ \"\" ]", "expected": "0"},
                {"inputs": "[ \"gigabit\" ]", "expected": "7"}
            ]
        },
        {
            "problem_key": "sum-array",
            "title": "Sum of Array",
            "target_function": "sum_array",
            "difficulty": "Easy",
            "acceptance": "94.0%",
            "frequency": "Low",
            "tags": json.dumps(["Array", "Math"]),
            "description": "Given an array of integers `nums`, return the sum of all elements.",
            "examples": json.dumps([
                {"input": "nums = [1,2,3]", "output": "6"},
                {"input": "nums = [5,5,5]", "output": "15"}
            ]),
            "constraints": json.dumps(["0 <= nums.length <= 100", "-100 <= nums[i] <= 100"]),
            "starter_code": json.dumps({
                "python3": "def sum_array(nums):\n    # Write your code here\n    pass",
                "javascript": "function sum_array(nums) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int sum_array(std::vector<int>& nums) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int sum_array(int[] nums) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def sum_array(nums):\n    return sum(nums)",
                "javascript": "function sum_array(nums) {\n    return nums.reduce((a,b)=>a+b, 0);\n}",
                "cpp": "class Solution {\npublic:\n    int sum_array(std::vector<int>& nums) {\n        int s = 0;\n        for(int n : nums) s+=n;\n        return s;\n    }\n};",
                "java": "class Solution {\n    public int sum_array(int[] nums) {\n        int s = 0;\n        for(int n : nums) s+=n;\n        return s;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ [1,2,3] ]", "expected": "6"},
                {"inputs": "[ [5,5,5] ]", "expected": "15"},
                {"inputs": "[ [] ]", "expected": "0"}
            ]
        },
        {
            "problem_key": "find-max",
            "title": "Find Maximum",
            "target_function": "find_max",
            "difficulty": "Easy",
            "acceptance": "92.0%",
            "frequency": "Low",
            "tags": json.dumps(["Array", "Math"]),
            "description": "Given an array of integers `nums`, return the maximum value. You may assume the array is not empty.",
            "examples": json.dumps([
                {"input": "nums = [1, 5, 2]", "output": "5"},
                {"input": "nums = [-1, -5, -2]", "output": "-1"}
            ]),
            "constraints": json.dumps(["1 <= nums.length <= 100", "-1000 <= nums[i] <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def find_max(nums):\n    # Write your code here\n    pass",
                "javascript": "function find_max(nums) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int find_max(std::vector<int>& nums) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int find_max(int[] nums) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def find_max(nums):\n    return max(nums)",
                "javascript": "function find_max(nums) {\n    return Math.max(...nums);\n}",
                "cpp": "class Solution {\npublic:\n    int find_max(std::vector<int>& nums) {\n        int m = nums[0];\n        for(int n : nums) if(n > m) m = n;\n        return m;\n    }\n};",
                "java": "class Solution {\n    public int find_max(int[] nums) {\n        int m = nums[0];\n        for(int n : nums) if(n > m) m = n;\n        return m;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ [1,5,2] ]", "expected": "5"},
                {"inputs": "[ [-1,-5,-2] ]", "expected": "-1"},
                {"inputs": "[ [10] ]", "expected": "10"}
            ]
        },
        {
            "problem_key": "subtract-two",
            "title": "Subtract Two Numbers",
            "target_function": "subtract",
            "difficulty": "Easy",
            "acceptance": "98.0%",
            "frequency": "Low",
            "tags": json.dumps(["Math"]),
            "description": "Given two integers `a` and `b`, return `a - b`.",
            "examples": json.dumps([
                {"input": "a = 5, b = 2", "output": "3"},
                {"input": "a = 2, b = 5", "output": "-3"}
            ]),
            "constraints": json.dumps(["-1000 <= a, b <= 1000"]),
            "starter_code": json.dumps({
                "python3": "def subtract(a, b):\n    # Write your code here\n    pass",
                "javascript": "function subtract(a, b) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int subtract(int a, int b) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int subtract(int a, int b) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def subtract(a, b):\n    return a - b",
                "javascript": "function subtract(a, b) {\n    return a - b;\n}",
                "cpp": "class Solution {\npublic:\n    int subtract(int a, int b) {\n        return a - b;\n    }\n};",
                "java": "class Solution {\n    public int subtract(int a, int b) {\n        return a - b;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ 5, 2 ]", "expected": "3"},
                {"inputs": "[ 2, 5 ]", "expected": "-3"},
                {"inputs": "[ 10, 10 ]", "expected": "0"}
            ]
        },
        {
            "problem_key": "first-element",
            "title": "Get First Element",
            "target_function": "get_first",
            "difficulty": "Easy",
            "acceptance": "99.0%",
            "frequency": "Low",
            "tags": json.dumps(["Array"]),
            "description": "Return the first element of the given array `nums`.",
            "examples": json.dumps([
                {"input": "nums = [10, 20, 30]", "output": "10"}
            ]),
            "constraints": json.dumps(["1 <= nums.length <= 100"]),
            "starter_code": json.dumps({
                "python3": "def get_first(nums):\n    # Write your code here\n    pass",
                "javascript": "function get_first(nums) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int get_first(std::vector<int>& nums) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int get_first(int[] nums) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def get_first(nums):\n    return nums[0]",
                "javascript": "function get_first(nums) {\n    return nums[0];\n}",
                "cpp": "class Solution {\npublic:\n    int get_first(std::vector<int>& nums) {\n        return nums[0];\n    }\n};",
                "java": "class Solution {\n    public int get_first(int[] nums) {\n        return nums[0];\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ [10, 20, 30] ]", "expected": "10"},
                {"inputs": "[ [-5, 0] ]", "expected": "-5"},
                {"inputs": "[ [99] ]", "expected": "99"}
            ]
        },
        {
            "problem_key": "last-element",
            "title": "Get Last Element",
            "target_function": "get_last",
            "difficulty": "Easy",
            "acceptance": "96.0%",
            "frequency": "Low",
            "tags": json.dumps(["Array"]),
            "description": "Return the last element of the given array `nums`.",
            "examples": json.dumps([
                {"input": "nums = [10, 20, 30]", "output": "30"}
            ]),
            "constraints": json.dumps(["1 <= nums.length <= 100"]),
            "starter_code": json.dumps({
                "python3": "def get_last(nums):\n    # Write your code here\n    pass",
                "javascript": "function get_last(nums) {\n    // Write your code here\n}",
                "cpp": "class Solution {\npublic:\n    int get_last(std::vector<int>& nums) {\n        // Write your code here\n    }\n};",
                "java": "class Solution {\n    public int get_last(int[] nums) {\n        // Write your code here\n    }\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def get_last(nums):\n    return nums[-1]",
                "javascript": "function get_last(nums) {\n    return nums[nums.length - 1];\n}",
                "cpp": "class Solution {\npublic:\n    int get_last(std::vector<int>& nums) {\n        return nums.back();\n    }\n};",
                "java": "class Solution {\n    public int get_last(int[] nums) {\n        return nums[nums.length - 1];\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ [10, 20, 30] ]", "expected": "30"},
                {"inputs": "[ [-5, 0] ]", "expected": "0"},
                {"inputs": "[ [99] ]", "expected": "99"}
            ]
        }
    ]

    for p_data in problems:
        # Check if already exists
        existing = db.query(Problem).filter(Problem.problem_key == p_data["problem_key"]).first()
        if existing:
            continue
            
        test_cases_data = p_data.pop("test_cases")
        problem = Problem(**p_data)
        db.add(problem)
        db.commit()
        db.refresh(problem)
        
        for tc in test_cases_data:
            test_case = TestCase(problem_id=problem.id, **tc)
            db.add(test_case)
        db.commit()
        print(f"Added {problem.title}")

    print("Added 10 easy problems successfully!")
    db.close()

if __name__ == "__main__":
    seed_easy_problems()
