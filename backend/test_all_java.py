import requests
import json
import sqlite3

# Connect to database to get problem details
conn = sqlite3.connect("gigabit.db")
c = conn.cursor()
c.execute("SELECT problem_key, target_function FROM problems")
problems = c.fetchall()

def test_java(problem_key):
    # Dummy starter code for each problem
    # Just need something that compiles to see if driver compiles
    
    java_code = """
class Solution {
    public int[] twoSum(int[] nums, int target) { return new int[]{0, 1}; }
    public void reverseString(char[] s) {}
    public boolean isPalindrome(int x) { return true; }
    public boolean isValid(String s) { return true; }
    public int romanToInt(String s) { return 0; }
    public int searchInsert(int[] nums, int target) { return 0; }
    public int lengthOfLastWord(String s) { return 0; }
    public int[] plusOne(int[] digits) { return new int[]{0}; }
    public int strStr(String haystack, String needle) { return 0; }
    public int singleNumber(int[] nums) { return 0; }
}"""

    res = requests.post("http://127.0.0.1:8000/api/evaluate", data={
        "problem_key": problem_key,
        "language": "java",
        "user_code": java_code
    })
    
    if res.status_code == 200:
        data = res.json()
        print(f"Problem: {problem_key}")
        for r in data.get("results", []):
            if r.get("status") == "COMPILATION ERROR":
                print(f"  {r['status']}: {r.get('observed')}")
                return
        print("  OK")
    else:
        print(f"Failed to request {problem_key}: {res.status_code}")

for p in problems:
    test_java(p[0])
