import type { Problem } from '../types';

// Legacy static list, no longer used by the app (problems come from the API).
export const PROBLEMS: Omit<Problem, 'problem_key' | 'companies'>[] = [
  {
    id: 1,
    key: 'two_sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    acceptance: '51.2%',
    frequency: 'High',
    tags: ['Array', 'Hash Table'],
    description: `Given an array of integers <code>nums</code> and an integer <code>target</code>, return indices of the two numbers such that they add up to <code>target</code>.<br/><br/>You may assume that each input would have exactly one solution, and you may not use the same element twice.`,
    examples: [
      { id: 1, input: 'nums = [2,7,11,15], target = 9', output: '[0,1]' },
      { id: 2, input: 'nums = [3,2,4], target = 6', output: '[1,2]' },
      { id: 3, input: 'nums = [3,3], target = 6', output: '[0,1]' }
    ],
    constraints: [
      '2 ≤ nums.length ≤ 10⁴',
      '-10⁹ ≤ nums[i] ≤ 10⁹',
      '-10⁹ ≤ target ≤ 10⁹'
    ],
    starterCode: {
      javascript: `function twoSum(nums, target) {
  
}`,
      python3: `def twoSum(nums, target):
    # Type your code here
    pass`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        
        return {};
    }
};`,
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    
    return NULL;
}`
    },
    solutionCode: {
      javascript: `function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
  return [];
}`,
      python3: `def twoSum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        java.util.Map<Integer, Integer> map = new java.util.HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[0];
    }
}`,
      cpp: `class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        std::unordered_map<int, int> m;
        for(int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if(m.count(complement)) {
                return {m[complement], i};
            }
            m[nums[i]] = i;
        }
        return {};
    }
};`,
      c: `int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    int* res = (int*)malloc(2 * sizeof(int));
    *returnSize = 2;
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                res[0] = i;
                res[1] = j;
                return res;
            }
        }
    }
    return res;
}`
    }
  },
  {
    id: 2,
    key: 'reverse_string',
    title: 'Reverse String',
    difficulty: 'Easy',
    acceptance: '78.3%',
    frequency: 'High',
    tags: ['String', 'Two Pointers'],
    description: `Write a function that reverses a string.<br/><br/>You must do this by modifying the input array <strong>in-place</strong> with <code>O(1)</code> extra memory.`,
    examples: [
      { id: 1, input: 's = "hello"', output: '"olleh"' },
      { id: 2, input: 's = "Hannah"', output: '"hannaH"' }
    ],
    constraints: [
      '1 ≤ s.length ≤ 10⁵'
    ],
    starterCode: {
      javascript: `function reverseString(s) {
  
}`,
      python3: `def reverseString(s):
    # Type your code here
    pass`,
      java: `class Solution {
    public String reverseString(String s) {
        
        return "";
    }
}`,
      cpp: `class Solution {
public:
    std::string reverseString(std::string s) {
        
        return "";
    }
};`,
      c: `char* reverseString(char* s) {
    
    return NULL;
}`
    },
    solutionCode: {
      javascript: `function reverseString(s) {
  let arr = s.split('');
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    let temp = arr[left];
    arr[left] = arr[right];
    arr[right] = temp;
    left++;
    right--;
  }
  return arr.join('');
}`,
      python3: `def reverseString(s):
    return s[::-1]`,
      java: `class Solution {
    public String reverseString(String s) {
        char[] arr = s.toCharArray();
        int left = 0;
        int right = arr.length - 1;
        while (left < right) {
            char temp = arr[left];
            arr[left] = arr[right];
            arr[right] = temp;
            left++;
            right--;
        }
        return new String(arr);
    }
}`,
      cpp: `class Solution {
public:
    std::string reverseString(std::string s) {
        int left = 0;
        int right = s.length() - 1;
        while (left < right) {
            std::swap(s[left], s[right]);
            left++;
            right--;
        }
        return s;
    }
};`,
      c: `char* reverseString(char* s) {
    int left = 0;
    int right = strlen(s) - 1;
    char* res = strdup(s);
    while (left < right) {
        char temp = res[left];
        res[left] = res[right];
        res[right] = temp;
        left++;
        right--;
    }
    return res;
}`
    }
  },
  {
    id: 3,
    key: 'palindrome_number',
    title: 'Palindrome Number',
    difficulty: 'Easy',
    acceptance: '55.3%',
    frequency: 'High',
    tags: ['Math'],
    description: `Given an integer <code>x</code>, return <code>true</code> if <code>x</code> is a palindrome, and <code>false</code> otherwise.`,
    examples: [
      { id: 1, input: 'x = 121', output: 'true' },
      { id: 2, input: 'x = -121', output: 'false' },
      { id: 3, input: 'x = 10', output: 'false' }
    ],
    constraints: [
      '-2³¹ ≤ x ≤ 2³¹ - 1'
    ],
    starterCode: {
      javascript: `function isPalindrome(x) {
  
}`,
      python3: `def isPalindrome(x):
    # Type your code here
    pass`,
      java: `class Solution {
    public boolean isPalindrome(int x) {
        
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(int x) {
        
        return false;
    }
};`,
      c: `bool isPalindrome(int x) {
    
    return false;
}`
    },
    solutionCode: {
      javascript: `function isPalindrome(x) {
  if (x < 0) return false;
  let rev = 0;
  let num = x;
  while (num > 0) {
    rev = rev * 10 + (num % 10);
    num = Math.floor(num / 10);
  }
  return rev === x;
}`,
      python3: `def isPalindrome(x):
    if x < 0:
        return False
    return str(x) == str(x)[::-1]`,
      java: `class Solution {
    public boolean isPalindrome(int x) {
        if (x < 0) return false;
        long rev = 0;
        long num = x;
        while (num > 0) {
            rev = rev * 10 + (num % 10);
            num /= 10;
        }
        return rev == x;
    }
}`,
      cpp: `class Solution {
public:
    bool isPalindrome(int x) {
        if (x < 0) return false;
        long rev = 0;
        long num = x;
        while (num > 0) {
            rev = rev * 10 + (num % 10);
            num /= 10;
        }
        return rev == x;
    }
};`,
      c: `bool isPalindrome(int x) {
    if (x < 0) return false;
    long rev = 0;
    long num = x;
    while (num > 0) {
        rev = rev * 10 + (num % 10);
        num /= 10;
    }
    return rev == x;
}`
    }
  },
  {
    id: 4,
    key: 'valid_parentheses',
    title: 'Valid Parentheses',
    difficulty: 'Easy',
    acceptance: '40.3%',
    frequency: 'High',
    tags: ['String', 'Stack'],
    description: `Given a string <code>s</code> containing just the characters <code>'('</code>, <code>')'</code>, <code>'{'</code>, <code>'}'</code>, <code>'['</code> and <code>']'</code>, determine if the input string is valid.`,
    examples: [
      { id: 1, input: 's = "()"', output: 'true' },
      { id: 2, input: 's = "()[]{}"', output: 'true' },
      { id: 3, input: 's = "(]"', output: 'false' }
    ],
    constraints: [
      '1 ≤ s.length ≤ 10⁴'
    ],
    starterCode: {
      javascript: `function isValid(s) {
  
}`,
      python3: `def isValid(s):
    # Type your code here
    pass`,
      java: `class Solution {
    public boolean isValid(String s) {
        
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isValid(std::string s) {
        
        return false;
    }
};`,
      c: `bool isValid(char* s) {
    
    return false;
}`
    },
    solutionCode: {
      javascript: `function isValid(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (char === '(' || char === '{' || char === '[') {
      stack.push(char);
    } else {
      if (stack.pop() !== map[char]) return false;
    }
  }
  return stack.length === 0;
}`,
      python3: `def isValid(s):
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return not stack`,
      java: `class Solution {
    public boolean isValid(String s) {
        java.util.Stack<Character> stack = new java.util.Stack<>();
        for (char c : s.toCharArray()) {
            if (c == '(' || c == '{' || c == '[') {
                stack.push(c);
            } else {
                if (stack.isEmpty()) return false;
                char top = stack.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        return stack.isEmpty();
    }
}`,
      cpp: `class Solution {
public:
    bool isValid(std::string s) {
        std::stack<char> st;
        for (char c : s) {
            if (c == '(' || c == '{' || c == '[') {
                st.push(c);
            } else {
                if (st.empty()) return false;
                char top = st.top();
                st.pop();
                if (c == ')' && top != '(') return false;
                if (c == '}' && top != '{') return false;
                if (c == ']' && top != '[') return false;
            }
        }
        return st.empty();
    }
};`,
      c: `bool isValid(char* s) {
    int len = strlen(s);
    char* stack = (char*)malloc(len);
    int top = -1;
    for (int i = 0; i < len; i++) {
        char c = s[i];
        if (c == '(' || c == '{' || c == '[') {
            stack[++top] = c;
        } else {
            if (top == -1) { free(stack); return false; }
            char t = stack[top--];
            if (c == ')' && t != '(') { free(stack); return false; }
            if (c == '}' && t != '{') { free(stack); return false; }
            if (c == ']' && t != '[') { free(stack); return false; }
        }
    }
    bool valid = top == -1;
    free(stack);
    return valid;
}`
    }
  },
  {
    id: 5,
    key: 'roman_to_integer',
    title: 'Roman to Integer',
    difficulty: 'Easy',
    acceptance: '60.3%',
    frequency: 'High',
    tags: ['Math', 'String'],
    description: `Given a roman numeral, convert it to an integer.`,
    examples: [
      { id: 1, input: 's = "III"', output: '3' },
      { id: 2, input: 's = "LVIII"', output: '58' },
      { id: 3, input: 's = "MCMXCIV"', output: '1994' }
    ],
    constraints: [
      '1 ≤ s.length ≤ 15'
    ],
    starterCode: {
      javascript: `function romanToInt(s) {
  
}`,
      python3: `def romanToInt(s):
    # Type your code here
    pass`,
      java: `class Solution {
    public int romanToInt(String s) {
        
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int romanToInt(std::string s) {
        
        return 0;
    }
};`,
      c: `int romanToInt(char* s) {
    
    return 0;
}`
    },
    solutionCode: {
      javascript: `function romanToInt(s) {
  const map = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let result = 0;
  for (let i = 0; i < s.length; i++) {
    if (i < s.length - 1 && map[s[i]] < map[s[i + 1]]) {
      result -= map[s[i]];
    } else {
      result += map[s[i]];
    }
  }
  return result;
}`,
      python3: `def romanToInt(s):
    mapping = {'I': 1, 'V': 5, 'X': 10, 'L': 50, 'C': 100, 'D': 500, 'M': 1000}
    res = 0
    for i in range(len(s)):
        if i < len(s) - 1 and mapping[s[i]] < mapping[s[i+1]]:
            res -= mapping[s[i]]
        else:
            res += mapping[s[i]]
    return res`,
      java: `class Solution {
    public int romanToInt(String s) {
        int[] map = new int[256];
        map['I'] = 1; map['V'] = 5; map['X'] = 10; map['L'] = 50;
        map['C'] = 100; map['D'] = 500; map['M'] = 1000;
        int res = 0;
        for (int i = 0; i < s.length(); i++) {
            if (i < s.length() - 1 && map[s.charAt(i)] < map[s.charAt(i+1)]) {
                res -= map[s.charAt(i)];
            } else {
                res += map[s.charAt(i)];
            }
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    int romanToInt(std::string s) {
        int map[256] = {0};
        map['I'] = 1; map['V'] = 5; map['X'] = 10; map['L'] = 50;
        map['C'] = 100; map['D'] = 500; map['M'] = 1000;
        int res = 0;
        for (int i = 0; i < s.length(); i++) {
            if (i < s.length() - 1 && map[s[i]] < map[s[i+1]]) {
                res -= map[s[i]];
            } else {
                res += map[s[i]];
            }
        }
        return res;
    }
};`,
      c: `int romanToInt(char* s) {
    int map[256] = {0};
    map['I'] = 1; map['V'] = 5; map['X'] = 10; map['L'] = 50;
    map['C'] = 100; map['D'] = 500; map['M'] = 1000;
    int res = 0;
    int len = strlen(s);
    for (int i = 0; i < len; i++) {
        if (i < len - 1 && map[s[i]] < map[s[i+1]]) {
            res -= map[s[i]];
        } else {
            res += map[s[i]];
        }
    }
    return res;
}`
    }
  },
  {
    id: 6,
    key: 'search_insert_position',
    title: 'Search Insert Position',
    difficulty: 'Easy',
    acceptance: '44.3%',
    frequency: 'Medium',
    tags: ['Array', 'Binary Search'],
    description: `Given a sorted array of distinct integers and a target value, return the index if the target is found. If not, return the index where it would be if it were inserted in order.<br/><br/>You must write an algorithm with <code>O(log n)</code> runtime complexity.`,
    examples: [
      { id: 1, input: 'nums = [1,3,5,6], target = 5', output: '2' },
      { id: 2, input: 'nums = [1,3,5,6], target = 2', output: '1' },
      { id: 3, input: 'nums = [1,3,5,6], target = 7', output: '4' }
    ],
    constraints: [
      '1 ≤ nums.length ≤ 10⁴',
      'nums contains distinct values sorted in ascending order.'
    ],
    starterCode: {
      javascript: `function searchInsert(nums, target) {
  
}`,
      python3: `def searchInsert(nums, target):
    # Type your code here
    pass`,
      java: `class Solution {
    public int searchInsert(int[] nums, int target) {
        
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int searchInsert(std::vector<int>& nums, int target) {
        
        return 0;
    }
};`,
      c: `int searchInsert(int* nums, int numsSize, int target) {
    
    return 0;
}`
    },
    solutionCode: {
      javascript: `function searchInsert(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return left;
}`,
      python3: `def searchInsert(nums, target):
    left, right = 0, len(nums) - 1
    while left <= right:
        mid = (left + right) 
        if nums[mid] == target:
            return mid
        elif nums[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return left`,
      java: `class Solution {
    public int searchInsert(int[] nums, int target) {
        int left = 0, right = nums.length - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return left;
    }
}`,
      cpp: `class Solution {
public:
    int searchInsert(std::vector<int>& nums, int target) {
        int left = 0, right = nums.size() - 1;
        while (left <= right) {
            int mid = left + (right - left) / 2;
            if (nums[mid] == target) return mid;
            if (nums[mid] < target) left = mid + 1;
            else right = mid - 1;
        }
        return left;
    }
};`,
      c: `int searchInsert(int* nums, int numsSize, int target) {
    int left = 0, right = numsSize - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return left;
}`
    }
  },
  {
    id: 7,
    key: 'length_of_last_word',
    title: 'Length of Last Word',
    difficulty: 'Easy',
    acceptance: '43.2%',
    frequency: 'Medium',
    tags: ['String'],
    description: `Given a string <code>s</code> consisting of words and spaces, return the length of the <strong>last</strong> word in the string.`,
    examples: [
      { id: 1, input: 's = "Hello World"', output: '5' },
      { id: 2, input: 's = "   fly me   to   the moon  "', output: '4' },
      { id: 3, input: 's = "luffy is still joyboy"', output: '6' }
    ],
    constraints: [
      '1 ≤ s.length ≤ 10⁴'
    ],
    starterCode: {
      javascript: `function lengthOfLastWord(s) {
  
}`,
      python3: `def lengthOfLastWord(s):
    # Type your code here
    pass`,
      java: `class Solution {
    public int lengthOfLastWord(String s) {
        
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLastWord(std::string s) {
        
        return 0;
    }
};`,
      c: `int lengthOfLastWord(char* s) {
    
    return 0;
}`
    },
    solutionCode: {
      javascript: `function lengthOfLastWord(s) {
  let len = 0;
  let i = s.length - 1;
  while (i >= 0 && s[i] === ' ') i--;
  while (i >= 0 && s[i] !== ' ') {
    len++;
    i--;
  }
  return len;
}`,
      python3: `def lengthOfLastWord(s):
    return len(s.split()[-1])`,
      java: `class Solution {
    public int lengthOfLastWord(String s) {
        int len = 0;
        int i = s.length() - 1;
        while (i >= 0 && s.charAt(i) == ' ') i--;
        while (i >= 0 && s.charAt(i) != ' ') {
            len++;
            i--;
        }
        return len;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLastWord(std::string s) {
        int len = 0;
        int i = s.length() - 1;
        while (i >= 0 && s[i] == ' ') i--;
        while (i >= 0 && s[i] != ' ') {
            len++;
            i--;
        }
        return len;
    }
};`,
      c: `int lengthOfLastWord(char* s) {
    int len = 0;
    int i = strlen(s) - 1;
    while (i >= 0 && s[i] == ' ') i--;
    while (i >= 0 && s[i] != ' ') {
        len++;
        i--;
    }
    return len;
}`
    }
  },
  {
    id: 8,
    key: 'plus_one',
    title: 'Plus One',
    difficulty: 'Easy',
    acceptance: '44.3%',
    frequency: 'Medium',
    tags: ['Array', 'Math'],
    description: `You are given a large integer represented as an integer array <code>digits</code>, where each <code>digits[i]</code> is the <code>i<sup>th</sup></code> digit of the integer. Increment the large integer by one and return the resulting array of digits.`,
    examples: [
      { id: 1, input: 'digits = [1,2,3]', output: '[1,2,4]' },
      { id: 2, input: 'digits = [4,3,2,1]', output: '[4,3,2,2]' },
      { id: 3, input: 'digits = [9]', output: '[1,0]' }
    ],
    constraints: [
      '1 ≤ digits.length ≤ 100'
    ],
    starterCode: {
      javascript: `function plusOne(digits) {
  
}`,
      python3: `def plusOne(digits):
    # Type your code here
    pass`,
      java: `class Solution {
    public int[] plusOne(int[] digits) {
        
        return new int[]{};
    }
}`,
      cpp: `class Solution {
public:
    std::vector<int> plusOne(std::vector<int>& digits) {
        
        return {};
    }
};`,
      c: `int* plusOne(int* digits, int digitsSize, int* returnSize) {
    
    return NULL;
}`
    },
    solutionCode: {
      javascript: `function plusOne(digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }
    digits[i] = 0;
  }
  digits.unshift(1);
  return digits;
}`,
      python3: `def plusOne(digits):
    for i in range(len(digits)-1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0
    return [1] + digits`,
      java: `class Solution {
    public int[] plusOne(int[] digits) {
        for (int i = digits.length - 1; i >= 0; i--) {
            if (digits[i] < 9) {
                digits[i]++;
                return digits;
            }
            digits[i] = 0;
        }
        int[] res = new int[digits.length + 1];
        res[0] = 1;
        return res;
    }
}`,
      cpp: `class Solution {
public:
    std::vector<int> plusOne(std::vector<int>& digits) {
        for (int i = digits.size() - 1; i >= 0; i--) {
            if (digits[i] < 9) {
                digits[i]++;
                return digits;
            }
            digits[i] = 0;
        }
        digits.insert(digits.begin(), 1);
        return digits;
    }
};`,
      c: `int* plusOne(int* digits, int digitsSize, int* returnSize) {
    for (int i = digitsSize - 1; i >= 0; i--) {
        if (digits[i] < 9) {
            digits[i]++;
            *returnSize = digitsSize;
            int* res = (int*)malloc(digitsSize * sizeof(int));
            for(int j=0; j<digitsSize; j++) res[j] = digits[j];
            return res;
        }
        digits[i] = 0;
    }
    *returnSize = digitsSize + 1;
    int* res = (int*)malloc((digitsSize + 1) * sizeof(int));
    res[0] = 1;
    for (int i = 1; i <= digitsSize; i++) res[i] = 0;
    return res;
}`
    }
  },
  {
    id: 9,
    key: 'find_index',
    title: 'Find the Index of the First Occurrence',
    difficulty: 'Easy',
    acceptance: '40.3%',
    frequency: 'Medium',
    tags: ['Two Pointers', 'String'],
    description: `Given two strings <code>needle</code> and <code>haystack</code>, return the index of the first occurrence of <code>needle</code> in <code>haystack</code>, or <code>-1</code> if <code>needle</code> is not part of <code>haystack</code>.`,
    examples: [
      { id: 1, input: 'haystack = "sadbutsad", needle = "sad"', output: '0' },
      { id: 2, input: 'haystack = "leetcode", needle = "leeto"', output: '-1' }
    ],
    constraints: [
      '1 ≤ haystack.length, needle.length ≤ 10⁴'
    ],
    starterCode: {
      javascript: `function strStr(haystack, needle) {
  
}`,
      python3: `def strStr(haystack, needle):
    # Type your code here
    pass`,
      java: `class Solution {
    public int strStr(String haystack, String needle) {
        
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int strStr(std::string haystack, std::string needle) {
        
        return 0;
    }
};`,
      c: `int strStr(char* haystack, char* needle) {
    
    return 0;
}`
    },
    solutionCode: {
      javascript: `function strStr(haystack, needle) {
  return haystack.indexOf(needle);
}`,
      python3: `def strStr(haystack, needle):
    return haystack.find(needle)`,
      java: `class Solution {
    public int strStr(String haystack, String needle) {
        return haystack.indexOf(needle);
    }
}`,
      cpp: `class Solution {
public:
    int strStr(std::string haystack, std::string needle) {
        size_t pos = haystack.find(needle);
        if (pos == std::string::npos) return -1;
        return pos;
    }
};`,
      c: `int strStr(char* haystack, char* needle) {
    char* pos = strstr(haystack, needle);
    if (!pos) return -1;
    return pos - haystack;
}`
    }
  },
  {
    id: 10,
    key: 'single_number',
    title: 'Single Number',
    difficulty: 'Easy',
    acceptance: '71.2%',
    frequency: 'High',
    tags: ['Array', 'Bit Manipulation'],
    description: `Given a <strong>non-empty</strong> array of integers <code>nums</code>, every element appears twice except for one. Find that single one.<br/><br/>You must implement a solution with a linear runtime complexity and use only constant extra space.`,
    examples: [
      { id: 1, input: 'nums = [2,2,1]', output: '1' },
      { id: 2, input: 'nums = [4,1,2,1,2]', output: '4' },
      { id: 3, input: 'nums = [1]', output: '1' }
    ],
    constraints: [
      '1 ≤ nums.length ≤ 3 * 10⁴'
    ],
    starterCode: {
      javascript: `function singleNumber(nums) {
  
}`,
      python3: `def singleNumber(nums):
    # Type your code here
    pass`,
      java: `class Solution {
    public int singleNumber(int[] nums) {
        
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int singleNumber(std::vector<int>& nums) {
        
        return 0;
    }
};`,
      c: `int singleNumber(int* nums, int numsSize) {
    
    return 0;
}`
    },
    solutionCode: {
      javascript: `function singleNumber(nums) {
  let res = 0;
  for (let num of nums) {
    res ^= num;
  }
  return res;
}`,
      python3: `def singleNumber(nums):
    res = 0
    for num in nums:
        res ^= num
    return res`,
      java: `class Solution {
    public int singleNumber(int[] nums) {
        int res = 0;
        for (int num : nums) {
            res ^= num;
        }
        return res;
    }
}`,
      cpp: `class Solution {
public:
    int singleNumber(std::vector<int>& nums) {
        int res = 0;
        for (int num : nums) {
            res ^= num;
        }
        return res;
    }
};`,
      c: `int singleNumber(int* nums, int numsSize) {
    int res = 0;
    for (int i = 0; i < numsSize; i++) {
        res ^= nums[i];
    }
    return res;
}`
    }
  },
  {
    id: 12,
    key: 'fizz_buzz',
    title: 'Fizz Buzz Challenge',
    difficulty: 'Easy',
    acceptance: '89.0%',
    frequency: 'High',
    tags: ['Math', 'String', 'Simulation'],
    description: `Given an integer <code>n</code>, return a string array <code>answer</code> (1-indexed) where:<br/>
<ul>
<li><code>answer[i] == "FizzBuzz"</code> if <code>i</code> is divisible by 3 and 5.</li>
<li><code>answer[i] == "Fizz"</code> if <code>i</code> is divisible by 3.</li>
<li><code>answer[i] == "Buzz"</code> if <code>i</code> is divisible by 5.</li>
<li><code>answer[i] == i</code> (as a string) if none of the above conditions are true.</li>
</ul>
Wait, in this specific challenge format, our backend test case expects a direct result for a single integer. Return the appropriate string ("Fizz", "Buzz", "FizzBuzz", or the number itself as a string) for the given input integer.`,
    examples: [
      { id: 1, input: 'n = 3', output: '"Fizz"' },
      { id: 2, input: 'n = 5', output: '"Buzz"' },
      { id: 3, input: 'n = 15', output: '"FizzBuzz"' },
      { id: 4, input: 'n = 7', output: '"7"' }
    ],
    constraints: [
      '1 ≤ n ≤ 10⁴'
    ],
    starterCode: {
      javascript: `function fizzBuzz(n) {
  
}`,
      python3: `def fizzBuzz(n):
    # Type your code here
    pass`,
      java: `class Solution {
    public String fizzBuzz(int n) {
        
        return "";
    }
}`,
      cpp: `class Solution {
public:
    std::string fizzBuzz(int n) {
        
        return "";
    }
};`,
      c: `char* fizzBuzz(int n) {
    
    return NULL;
}`
    },
    solutionCode: {
      javascript: `function fizzBuzz(n) {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 3 === 0) return "Fizz";
  if (n % 5 === 0) return "Buzz";
  return n.toString();
}`,
      python3: `def fizzBuzz(n):
    if n % 15 == 0: return "FizzBuzz"
    if n % 3 == 0: return "Fizz"
    if n % 5 == 0: return "Buzz"
    return str(n)`,
      java: `class Solution {
    public String fizzBuzz(int n) {
        if (n % 15 == 0) return "FizzBuzz";
        if (n % 3 == 0) return "Fizz";
        if (n % 5 == 0) return "Buzz";
        return Integer.toString(n);
    }
}`,
      cpp: `class Solution {
public:
    std::string fizzBuzz(int n) {
        if (n % 15 == 0) return "FizzBuzz";
        if (n % 3 == 0) return "Fizz";
        if (n % 5 == 0) return "Buzz";
        return std::to_string(n);
    }
};`,
      c: `char* fizzBuzz(int n) {
    if (n % 15 == 0) return strdup("FizzBuzz");
    if (n % 3 == 0) return strdup("Fizz");
    if (n % 5 == 0) return strdup("Buzz");
    char* res = (char*)malloc(12);
    sprintf(res, "%d", n);
    return res;
}`
    }
  }
];

export const getProblemById = (id: number): (typeof PROBLEMS)[number] | undefined =>
  PROBLEMS.find((p) => p.id === id);
