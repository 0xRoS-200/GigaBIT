import requests

java_code = """class Solution {
    public int[] twoSum(int[] nums, int target) {
        return new int[]{0, 1};
    }
}"""

res = requests.post("http://127.0.0.1:8000/api/evaluate", data={
    "problem_key": "two_sum",
    "language": "java",
    "user_code": java_code
})
print(res.json())
