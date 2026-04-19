import javalang

def analyze_java_code(code: str):
    race_conditions = []
    shared_variables = []
    thread_methods = []
    lines = code.split("\n")

    try:
        tree = javalang.parse.parse(code)
    except Exception as e:
        return {"error": f"Failed to parse Java code: {str(e)}"}

    for path, node in tree:
        if isinstance(node, javalang.tree.FieldDeclaration):
            modifiers = node.modifiers or []
            if "volatile" not in modifiers and "static" in modifiers:
                for declarator in node.declarators:
                    shared_variables.append({
                        "name": declarator.name,
                        "line": node.position.line if node.position else "N/A"
                    })

        if isinstance(node, javalang.tree.MethodDeclaration):
            modifiers = node.modifiers or []
            if "synchronized" not in modifiers:
                thread_methods.append({
                    "name": node.name,
                    "line": node.position.line if node.position else "N/A"
                })

    for var in shared_variables:
        for method in thread_methods:
            race_conditions.append({
                "variable": var["name"],
                "variable_line": var["line"],
                "method": method["name"],
                "method_line": method["line"],
                "risk": "HIGH",
                "description": f"Shared variable '{var['name']}' (line {var['line']}) accessed in unsynchronized method '{method['name']}' (line {method['line']})"
            })

    suggestions = generate_suggestions(race_conditions)

    return {
        "race_conditions": race_conditions,
        "shared_variables": shared_variables,
        "thread_methods": thread_methods,
        "suggestions": suggestions,
        "total_issues": len(race_conditions)
    }

def generate_suggestions(race_conditions: list):
    if not race_conditions:
        return "No race conditions detected. Your code looks safe!"

    suggestions = "SYNCHRONIZATION FIXES:\n\n"
    suggestions += "1. Add 'synchronized' keyword to methods:\n"
    suggestions += "   public synchronized void methodName() { ... }\n\n"
    suggestions += "2. Use 'volatile' keyword for shared variables:\n"
    suggestions += "   private volatile static int counter = 0;\n\n"
    suggestions += "3. Use AtomicInteger for thread-safe counters:\n"
    suggestions += "   private static AtomicInteger counter = new AtomicInteger(0);\n\n"
    suggestions += "4. Use ReentrantLock for fine-grained control:\n"
    suggestions += "   private final ReentrantLock lock = new ReentrantLock();\n"
    suggestions += "   lock.lock();\n"
    suggestions += "   try { ... } finally { lock.unlock(); }\n\n"
    suggestions += f"Found {len(race_conditions)} potential race condition(s). Apply the above fixes to the affected methods and variables."

    return suggestions