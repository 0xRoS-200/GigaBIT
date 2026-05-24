import json
from database.connection import SessionLocal, engine, Base
from database.models import Problem, TestCase

def seed_database():
    # Drop and recreate all tables
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    
    db = SessionLocal()
    
    problems_data = [
        {
            "key": "two_sum",
            "title": "Two Sum",
            "func": "twoSum",
            "cases": [
                {"i": [[2, 7, 11, 15], 9], "o": "[0, 1]"},
                {"i": [[3, 2, 4], 6], "o": "[1, 2]"},
                {"i": [[3, 3], 6], "o": "[0, 1]"}
            ]
        },
        {
            "key": "reverse_string",
            "title": "Reverse String",
            "func": "reverseString",
            "cases": [
                {"i": ["hello"], "o": "olleh"},
                {"i": ["Hannah"], "o": "hannaH"}
            ]
        },
        {
            "key": "palindrome_number",
            "title": "Palindrome Number",
            "func": "isPalindrome",
            "cases": [
                {"i": [121], "o": "true"},
                {"i": [-121], "o": "false"},
                {"i": [10], "o": "false"}
            ]
        },
        {
            "key": "valid_parentheses",
            "title": "Valid Parentheses",
            "func": "isValid",
            "cases": [
                {"i": ["()"], "o": "true"},
                {"i": ["()[]{}"], "o": "true"},
                {"i": ["(]"], "o": "false"}
            ]
        },
        {
            "key": "roman_to_integer",
            "title": "Roman to Integer",
            "func": "romanToInt",
            "cases": [
                {"i": ["III"], "o": "3"},
                {"i": ["LVIII"], "o": "58"},
                {"i": ["MCMXCIV"], "o": "1994"}
            ]
        },
        {
            "key": "search_insert_position",
            "title": "Search Insert Position",
            "func": "searchInsert",
            "cases": [
                {"i": [[1, 3, 5, 6], 5], "o": "2"},
                {"i": [[1, 3, 5, 6], 2], "o": "1"},
                {"i": [[1, 3, 5, 6], 7], "o": "4"}
            ]
        },
        {
            "key": "length_of_last_word",
            "title": "Length of Last Word",
            "func": "lengthOfLastWord",
            "cases": [
                {"i": ["Hello World"], "o": "5"},
                {"i": ["   fly me   to   the moon  "], "o": "4"},
                {"i": ["luffy is still joyboy"], "o": "6"}
            ]
        },
        {
            "key": "plus_one",
            "title": "Plus One",
            "func": "plusOne",
            "cases": [
                {"i": [[1, 2, 3]], "o": "[1, 2, 4]"},
                {"i": [[4, 3, 2, 1]], "o": "[4, 3, 2, 2]"},
                {"i": [[9]], "o": "[1, 0]"}
            ]
        },
        {
            "key": "find_index",
            "title": "Find the Index of the First Occurrence",
            "func": "strStr",
            "cases": [
                {"i": ["sadbutsad", "sad"], "o": "0"},
                {"i": ["leetcode", "leeto"], "o": "-1"}
            ]
        },
        {
            "key": "single_number",
            "title": "Single Number",
            "func": "singleNumber",
            "cases": [
                {"i": [[2, 2, 1]], "o": "1"},
                {"i": [[4, 1, 2, 1, 2]], "o": "4"},
                {"i": [[1]], "o": "1"}
            ]
        }
    ]

    for p_data in problems_data:
        p = Problem(
            problem_key=p_data["key"],
            title=p_data["title"],
            target_function=p_data["func"]
        )
        db.add(p)
        db.flush()
        
        for c in p_data["cases"]:
            tc = TestCase(
                problem_id=p.id,
                inputs=json.dumps(c["i"]),
                expected=str(c["o"]).lower() if isinstance(c["o"], bool) else str(c["o"])
            )
            db.add(tc)

    db.commit()
    db.close()
    print("🚀 Seeded 10 problems successfully!")

if __name__ == "__main__":
    seed_database()
