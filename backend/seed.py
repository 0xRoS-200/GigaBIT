import json
from database.connection import SessionLocal, engine, Base
from database.models import Problem, TestCase

def seed_db():
    print("Creating tables...")
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    # Check if problems already exist
    existing = db.query(Problem).count()
    if existing > 0:
        print(f"Database already has {existing} problems. Skipping seed.")
        db.close()
        return

    print("Seeding problems...")
    
    problems = [
        {
            "problem_key": "two-sum",
            "title": "Two Sum",
            "target_function": "two_sum",
            "difficulty": "Easy",
            "acceptance": "49.2%",
            "frequency": "High",
            "tags": json.dumps(["Array", "Hash Table"]),
            "description": "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
            "examples": json.dumps([
                {"input": "nums = [2,7,11,15], target = 9", "output": "[0,1]"},
                {"input": "nums = [3,2,4], target = 6", "output": "[1,2]"}
            ]),
            "constraints": json.dumps([
                "2 <= nums.length <= 10^4",
                "-10^9 <= nums[i] <= 10^9",
                "-10^9 <= target <= 10^9"
            ]),
            "starter_code": json.dumps({
                "python3": "def two_sum(nums, target):\n    # Write your code here\n    pass",
                "javascript": "function twoSum(nums, target) {\n    // Write your code here\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i",
                "javascript": "function twoSum(nums, target) {\n    const seen = {};\n    for (let i=0; i<nums.length; i++) {\n        if (target - nums[i] in seen) return [seen[target - nums[i]], i];\n        seen[nums[i]] = i;\n    }\n}"
            }),
            "test_cases": [
                {"inputs": "[ [2,7,11,15], 9 ]", "expected": "[0, 1]"},
                {"inputs": "[ [3,2,4], 6 ]", "expected": "[1, 2]"},
                {"inputs": "[ [3,3], 6 ]", "expected": "[0, 1]"}
            ]
        },
        {
            "problem_key": "fizz-buzz",
            "title": "Fizz Buzz",
            "target_function": "fizz_buzz",
            "difficulty": "Easy",
            "acceptance": "70.1%",
            "frequency": "High",
            "tags": json.dumps(["Math", "String", "Simulation"]),
            "description": "Given an integer n, return a string array answer (1-indexed) where:\n\nanswer[i] == 'FizzBuzz' if i is divisible by 3 and 5.\nanswer[i] == 'Fizz' if i is divisible by 3.\nanswer[i] == 'Buzz' if i is divisible by 5.\nanswer[i] == i (as a string) if none of the above conditions are true.",
            "examples": json.dumps([
                {"input": "n = 3", "output": "[\"1\",\"2\",\"Fizz\"]"},
                {"input": "n = 5", "output": "[\"1\",\"2\",\"Fizz\",\"4\",\"Buzz\"]"}
            ]),
            "constraints": json.dumps([
                "1 <= n <= 10^4"
            ]),
            "starter_code": json.dumps({
                "python3": "def fizz_buzz(n):\n    # Write your code here\n    pass",
                "javascript": "function fizzBuzz(n) {\n    // Write your code here\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def fizz_buzz(n):\n    ans = []\n    for i in range(1, n+1):\n        if i%15==0: ans.append('FizzBuzz')\n        elif i%3==0: ans.append('Fizz')\n        elif i%5==0: ans.append('Buzz')\n        else: ans.append(str(i))\n    return ans",
                "javascript": "function fizzBuzz(n) {\n    const ans = [];\n    for (let i=1; i<=n; i++) {\n        if (i%15===0) ans.push('FizzBuzz');\n        else if (i%3===0) ans.push('Fizz');\n        else if (i%5===0) ans.push('Buzz');\n        else ans.push(String(i));\n    }\n    return ans;\n}"
            }),
            "test_cases": [
                {"inputs": "[ 3 ]", "expected": "[\"1\", \"2\", \"Fizz\"]"},
                {"inputs": "[ 5 ]", "expected": "[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\"]"},
                {"inputs": "[ 15 ]", "expected": "[\"1\", \"2\", \"Fizz\", \"4\", \"Buzz\", \"Fizz\", \"7\", \"8\", \"Fizz\", \"Buzz\", \"11\", \"Fizz\", \"13\", \"14\", \"FizzBuzz\"]"}
            ]
        },
        {
            "problem_key": "reverse-string",
            "title": "Reverse String",
            "target_function": "reverse_string",
            "difficulty": "Easy",
            "acceptance": "76.4%",
            "frequency": "Medium",
            "tags": json.dumps(["Two Pointers", "String"]),
            "description": "Write a function that reverses a string. The input string is given as an array of characters s.\n\nYou must do this by modifying the input array in-place with O(1) extra memory.",
            "examples": json.dumps([
                {"input": "s = [\"h\",\"e\",\"l\",\"l\",\"o\"]", "output": "[\"o\",\"l\",\"l\",\"e\",\"h\"]"},
                {"input": "s = [\"H\",\"a\",\"n\",\"n\",\"a\",\"h\"]", "output": "[\"h\",\"a\",\"n\",\"n\",\"a\",\"H\"]"}
            ]),
            "constraints": json.dumps([
                "1 <= s.length <= 10^5",
                "s[i] is a printable ascii character."
            ]),
            "starter_code": json.dumps({
                "python3": "def reverse_string(s):\n    # Write your code here\n    pass",
                "javascript": "function reverseString(s) {\n    // Write your code here\n}"
            }),
            "solution_code": json.dumps({
                "python3": "def reverse_string(s):\n    s.reverse()\n    return s",
                "javascript": "function reverseString(s) {\n    return s.reverse();\n}"
            }),
            "test_cases": [
                {"inputs": "[ [\"h\",\"e\",\"l\",\"l\",\"o\"] ]", "expected": "[\"o\", \"l\", \"l\", \"e\", \"h\"]"},
                {"inputs": "[ [\"H\",\"a\",\"n\",\"n\",\"a\",\"h\"] ]", "expected": "[\"h\", \"a\", \"n\", \"n\", \"a\", \"H\"]"}
            ]
        }
    ]

    for p_data in problems:
        test_cases_data = p_data.pop("test_cases")
        problem = Problem(**p_data)
        db.add(problem)
        db.commit()
        db.refresh(problem)
        
        for tc in test_cases_data:
            test_case = TestCase(problem_id=problem.id, **tc)
            db.add(test_case)
        db.commit()
        
    print("Database seeded successfully!")
    db.close()

if __name__ == "__main__":
    seed_db()
