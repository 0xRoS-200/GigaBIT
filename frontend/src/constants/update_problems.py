import re

file_path = "c:/Users/offic/Desktop/Projects/PlayLogix/frontend/src/constants/problems.ts"

with open(file_path, "r", encoding="utf-8") as f:
    content = f.read()

# Replace starterCode with solutionCode
content = content.replace("starterCode: {", "solutionCode: {")

# Now we need to insert new starterCode for each problem.
# We can find `solutionCode: {` and insert `starterCode` right above it.

# Let's extract the function signatures from the solutionCode.
# We'll use a regex that finds `solutionCode: { ... }` block and extracts the signatures.
# Actually, since it's hard to parse, let's just insert a generic starter code or specific ones.

# We can find the signature by looking for the first line of the solution string for each language.
import json

def process_problem(match):
    full_text = match.group(0)
    
    # Extract signatures
    js_sig = re.search(r'javascript: `(.*?)\{', full_text, re.DOTALL)
    py_sig = re.search(r'python3: `def (.*?):', full_text, re.DOTALL)
    java_sig = re.search(r'java: `class Solution \{\s+(.*?)\{', full_text, re.DOTALL)
    cpp_sig = re.search(r'cpp: `class Solution \{\s+public:\s+(.*?)\{', full_text, re.DOTALL)
    c_sig = re.search(r'c: `(.*?)\{', full_text, re.DOTALL)
    
    js_stub = js_sig.group(1).strip() + " {\n  // Type your code here\n}`" if js_sig else "function solve() {\n  // Type your code here\n}`"
    py_stub = "def " + py_sig.group(1).strip() + ":\n    # Type your code here\n    pass`" if py_sig else "def solve():\n    # Type your code here\n    pass`"
    java_stub = "class Solution {\n    " + java_sig.group(1).strip() + " {\n        // Type your code here\n        return null;\n    }\n}`" if java_sig else "class Solution {\n    // Type your code here\n}`"
    
    # Fix Java return stub based on return type
    if java_sig:
        sig_str = java_sig.group(1).strip()
        if sig_str.startswith("public int[]"):
            java_stub = "class Solution {\n    " + sig_str + " {\n        // Type your code here\n        return new int[]{};\n    }\n}`"
        elif sig_str.startswith("public int"):
            java_stub = "class Solution {\n    " + sig_str + " {\n        // Type your code here\n        return 0;\n    }\n}`"
        elif sig_str.startswith("public boolean"):
            java_stub = "class Solution {\n    " + sig_str + " {\n        // Type your code here\n        return false;\n    }\n}`"
        elif sig_str.startswith("public String"):
            java_stub = "class Solution {\n    " + sig_str + " {\n        // Type your code here\n        return \"\";\n    }\n}`"

    cpp_stub = "class Solution {\npublic:\n    " + cpp_sig.group(1).strip() + " {\n        // Type your code here\n    }\n};`" if cpp_sig else "class Solution {\npublic:\n    // Type your code here\n};`"
    
    if cpp_sig:
        sig_str = cpp_sig.group(1).strip()
        if sig_str.startswith("int"):
            cpp_stub = "class Solution {\npublic:\n    " + sig_str + " {\n        // Type your code here\n        return 0;\n    }\n};`"
        elif sig_str.startswith("bool"):
            cpp_stub = "class Solution {\npublic:\n    " + sig_str + " {\n        // Type your code here\n        return false;\n    }\n};`"
        elif sig_str.startswith("std::vector"):
            cpp_stub = "class Solution {\npublic:\n    " + sig_str + " {\n        // Type your code here\n        return {};\n    }\n};`"
        elif sig_str.startswith("std::string"):
            cpp_stub = "class Solution {\npublic:\n    " + sig_str + " {\n        // Type your code here\n        return \"\";\n    }\n};`"
    
    c_stub = c_sig.group(1).strip() + " {\n    // Type your code here\n}`" if c_sig else "void solve() {\n    // Type your code here\n}`"
    if c_sig:
        sig_str = c_sig.group(1).strip()
        if sig_str.startswith("int*"):
            c_stub = sig_str + " {\n    // Type your code here\n    return NULL;\n}`"
        elif sig_str.startswith("int"):
            c_stub = sig_str + " {\n    // Type your code here\n    return 0;\n}`"
        elif sig_str.startswith("bool"):
            c_stub = sig_str + " {\n    // Type your code here\n    return false;\n}`"
        elif sig_str.startswith("char*"):
            c_stub = sig_str + " {\n    // Type your code here\n    return NULL;\n}`"

    starter_code = f"""starterCode: {{
      javascript: `{js_stub},
      python3: `{py_stub},
      java: `{java_stub},
      cpp: `{cpp_stub},
      c: `{c_stub}
    }},
    """
    return starter_code + full_text

# Regex to match the solutionCode block including its content up to the closing brace of solutionCode
pattern = r'solutionCode: \{\s*javascript:.*?c: `.*?`\s*\}'
new_content = re.sub(pattern, process_problem, content, flags=re.DOTALL)

with open(file_path, "w", encoding="utf-8") as f:
    f.write(new_content)

print("Done")
