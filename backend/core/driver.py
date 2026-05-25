import json

def generate_driver(language: str, function_name: str, inputs: list) -> tuple[str, str]:
    
    if language == "python3":
        args_str = ", ".join(json.dumps(x) for x in inputs)
        suffix = f"\nif __name__ == '__main__':\n    res = {function_name}({args_str})\n    if isinstance(res, list):\n        print('[' + ', '.join(map(str, res)) + ']')\n    elif isinstance(res, bool):\n        print(str(res).lower())\n    else:\n        print(res)\n"
        return "", suffix
        
    elif language == "javascript":
        args_str = ", ".join(json.dumps(x) for x in inputs)
        suffix = f"\nconst res = {function_name}({args_str});\nif (Array.isArray(res)) {{\n  console.log('[' + res.join(', ') + ']');\n}} else if (typeof res === 'boolean') {{\n  console.log(res ? 'true' : 'false');\n}} else {{\n  console.log(res);\n}}\n"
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