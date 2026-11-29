import json

# Result formatting shared by every judged language. Lists print as [1, 2, 3]; strings inside lists are
# double-quoted (["a", "b"]); booleans are true/false; null is null. A top-level string or number prints plainly.
_PY_SUFFIX = """
def _pl_fmt(x):
    if isinstance(x, bool):
        return 'true' if x else 'false'
    if x is None:
        return 'null'
    if isinstance(x, (list, tuple)):
        return '[' + ', '.join(_pl_fmt(i) for i in x) + ']'
    if isinstance(x, str):
        return __import__('json').dumps(x, ensure_ascii=False)
    return str(x)

if __name__ == '__main__':
    res = __FN__(__ARGS__)
    if isinstance(res, (list, tuple)):
        print(_pl_fmt(res))
    elif isinstance(res, bool):
        print(str(res).lower())
    else:
        print(res)
"""

_JS_SUFFIX = """
const __plFmt = (x) => Array.isArray(x) ? '[' + x.map(__plFmt).join(', ') + ']' : (typeof x === 'string' ? JSON.stringify(x) : String(x));
const res = __FN__(__ARGS__);
if (Array.isArray(res)) {
  console.log(__plFmt(res));
} else if (typeof res === 'boolean') {
  console.log(res ? 'true' : 'false');
} else {
  console.log(res);
}
"""


def format_result(res) -> str:
    """What the Python driver prints for a result; used to compute expected outputs for new problems."""
    def fmt(x):
        if isinstance(x, bool):
            return "true" if x else "false"
        if x is None:
            return "null"
        if isinstance(x, (list, tuple)):
            return "[" + ", ".join(fmt(i) for i in x) + "]"
        if isinstance(x, str):
            return json.dumps(x, ensure_ascii=False)
        return str(x)
    if isinstance(res, (list, tuple)):
        return fmt(res)
    return str(res).lower() if isinstance(res, bool) else str(res)

def generate_driver(language: str, function_name: str, inputs: list) -> tuple[str, str]:
    
    if language == "python3":
        args_str = ", ".join(repr(x) for x in inputs)
        suffix = _PY_SUFFIX.replace("__FN__", function_name).replace("__ARGS__", args_str)
        return "", suffix
        
    elif language == "javascript":
        args_str = ", ".join(json.dumps(x) for x in inputs)
        suffix = _JS_SUFFIX.replace("__FN__", function_name).replace("__ARGS__", args_str)
        return "", suffix

    elif language == "cpp":
        def format_cpp_arg(arg):
            if isinstance(arg, bool): return "true" if arg else "false"
            if isinstance(arg, int): return str(arg)
            if isinstance(arg, str): return f'"{arg}"'
            if isinstance(arg, list):
                return f"std::vector<int>{{{', '.join(format_cpp_arg(x) for x in arg)}}}"
        
        arg_declarations = "\n    ".join(f"auto arg{i} = {format_cpp_arg(x)};" for i, x in enumerate(inputs))
        arg_names = ", ".join(f"arg{i}" for i in range(len(inputs)))
        
        prefix = """#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
"""
        suffix = f"""
template<typename T> void print_res(T res) {{ std::cout << res << std::endl; }}
template<typename T> void print_res(std::vector<T> res) {{
    std::cout << "[";
    for(size_t i=0; i<res.size(); ++i) {{ std::cout << res[i]; if(i!=res.size()-1) std::cout << ", "; }}
    std::cout << "]" << std::endl;
}}
void print_res(bool res) {{ std::cout << (res ? "true" : "false") << std::endl; }}

int main() {{
    Solution sol;
    {arg_declarations}
    auto res = sol.{function_name}({arg_names});
    print_res(res);
    return 0;
}}
"""
        return prefix, suffix

    elif language == "java":
        def format_java_arg(arg):
            if isinstance(arg, bool): return "true" if arg else "false"
            if isinstance(arg, int): return str(arg)
            if isinstance(arg, str): return f'"{arg}"'
            if isinstance(arg, list):
                return f"new int[]{{{', '.join(format_java_arg(x) for x in arg)}}}"

        args_str = ", ".join(format_java_arg(x) for x in inputs)
        prefix = "import java.util.*;\n"
        suffix = f"""
class Main {{
    static void print_res(int res) {{ System.out.println(res); }}
    static void print_res(String res) {{ System.out.println(res); }}
    static void print_res(boolean res) {{ System.out.println(res ? "true" : "false"); }}
    static void print_res(int[] res) {{
        System.out.print("[");
        for(int i=0; i<res.length; i++) {{ System.out.print(res[i]); if(i!=res.length-1) System.out.print(", "); }}
        System.out.println("]");
    }}
    public static void main(String[] args) {{
        Solution sol = new Solution();
        print_res(sol.{function_name}({args_str}));
    }}
}}
"""
        return prefix, suffix

    elif language == "c":
        prefix = """#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>
"""
        if function_name == "two_sum":
            items = ", ".join(str(x) for x in inputs[0])
            suffix = f"""
int main() {{
    int nums[] = {{{items}}};
    int returnSize;
    int* res = two_sum(nums, {len(inputs[0])}, {inputs[1]}, &returnSize);
    if(res) {{ printf("[%d, %d]\\n", res[0], res[1]); free(res); }}
    return 0;
}}
"""
        elif function_name == "fizz_buzz":
            suffix = f"""
int main() {{
    int returnSize;
    char** res = fizz_buzz({inputs[0]}, &returnSize);
    printf("[");
    for(int i=0; i<returnSize; i++) {{ printf("\\"%s\\"", res[i]); if(i!=returnSize-1) printf(", "); free(res[i]); }}
    printf("]\\n");
    free(res);
    return 0;
}}
"""
        elif function_name == "reverse_string":
            suffix = f"""
int main() {{
    char* res = reverse_string("{inputs[0]}");
    printf("%s\\n", res);
    free(res);
    return 0;
}}
"""
        elif function_name == "is_even":
            suffix = f"""
int main() {{
    bool res = is_even({inputs[0]});
    printf(res ? "true\\n" : "false\\n");
    return 0;
}}
"""
        elif function_name == "multiply_two":
            suffix = f"""
int main() {{
    int res = multiply_two({inputs[0]});
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "area":
            suffix = f"""
int main() {{
    int res = area({inputs[0]}, {inputs[1]});
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "is_positive":
            suffix = f"""
int main() {{
    bool res = is_positive({inputs[0]});
    printf(res ? "true\\n" : "false\\n");
    return 0;
}}
"""
        elif function_name == "string_length":
            suffix = f"""
int main() {{
    int res = string_length("{inputs[0]}");
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "sum_array":
            items = ", ".join(str(x) for x in inputs[0])
            suffix = f"""
int main() {{
    int nums[] = {{{items}}};
    int res = sum_array(nums, {len(inputs[0])});
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "find_max":
            items = ", ".join(str(x) for x in inputs[0])
            suffix = f"""
int main() {{
    int nums[] = {{{items}}};
    int res = find_max(nums, {len(inputs[0])});
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "subtract":
            suffix = f"""
int main() {{
    int res = subtract({inputs[0]}, {inputs[1]});
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "get_first":
            items = ", ".join(str(x) for x in inputs[0])
            suffix = f"""
int main() {{
    int nums[] = {{{items}}};
    int res = get_first(nums, {len(inputs[0])});
    printf("%d\\n", res);
    return 0;
}}
"""
        elif function_name == "get_last":
            items = ", ".join(str(x) for x in inputs[0])
            suffix = f"""
int main() {{
    int nums[] = {{{items}}};
    int res = get_last(nums, {len(inputs[0])});
    printf("%d\\n", res);
    return 0;
}}
"""
        else:
            suffix = "int main() { return 0; }"
        return prefix, suffix

    raise ValueError(f"Runtime runner profile not mapped for: {language}")