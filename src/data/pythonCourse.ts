import { CourseCatalog, CourseModule, Lesson } from '../types';

function makePythonLesson(
  partial: Omit<Lesson, 'courseId' | 'orderIndex'> & { orderIndex?: number }
): Lesson {
  return {
    courseId: 'python',
    orderIndex: partial.orderIndex ?? 0,
    ...partial,
  };
}

const pythonModulesRaw: Array<{
  id: string;
  number: number;
  title: string;
  summary: string;
  lessons: Omit<Lesson, 'courseId' | 'moduleId' | 'moduleNumber' | 'moduleTitle' | 'orderIndex'>[];
}> = [
  {
    id: 'py_mod_1',
    number: 1,
    title: 'Introduction to Python',
    summary: 'Understand how Python executes instructions, write your first program, and format readable output.',
    lessons: [
      {
        id: 'py_1_1_hello',
        title: 'Your First Python Program & print()',
        level: 'Beginner',
        durationMinutes: 10,
        objectives: [
          'Understand what an interpreted language is and why Python emphasizes readability.',
          'Use the built-in print() function to display text and numbers.',
          'Add single-line comments to document code intent.',
        ],
        explanation: [
          'Python is a high-level, interpreted programming language designed so code reads almost like structured English. Instead of compiling code into machine instructions ahead of time, Python runs each line sequentially through the Python interpreter.',
          'The print() function is your primary window into what a program is doing. Anything inside parentheses and quotes is written directly to standard output.',
        ],
        concepts: [
          { title: 'Interpreter Execution', detail: 'Python reads and executes statements top-to-bottom at runtime.' },
          { title: 'Comments (#)', detail: 'Anything after # on a line is ignored by Python and exists purely for human readers.' },
          { title: 'String Literals', detail: 'Text enclosed in single (\'...\') or double ("...") quotes.' },
        ],
        syntax: 'print(value1, value2, sep=" ", end="\\n")\n# This is a comment',
        codeExample: `# Display a welcome banner and student metadata\nprint("Welcome to SkillQuest!")\nprint("Track:", "Python", "Level:", 1)\nprint("Ready to build.", end=" ")\nprint("Let's begin!")`,
        expectedOutput: `Welcome to SkillQuest!\nTrack: Python Level: 1\nReady to build. Let's begin!`,
        realWorldApps: [
          'Command-line automation scripts for DevOps engineers',
          'Quick diagnostic logging in backend APIs and data pipelines',
        ],
        commonMistakes: [
          { mistake: 'Forgetting parentheses: print "Hello"', fix: 'Python 3 requires parentheses around arguments: print("Hello").' },
          { mistake: 'Mismatched quotes: print("Hello\')', fix: 'Always open and close a string with the exact same quote character.' },
        ],
        practiceExercise: {
          prompt: 'Write a program that prints your favorite programming topic on one line and the current year on the next line using sep=" - ".',
          starterCode: `# Print your topic and year\nprint("Topic", "Python Fundamentals", sep=": ")\n`,
          solutionHint: 'Pass multiple arguments separated by commas inside print(..., sep=" - ").',
        },
        quiz: [
          {
            id: 'py_1_1_q1',
            question: 'Which character starts a single-line comment in Python?',
            options: ['//', '#', '/*', '--'],
            correctIndex: 1,
            explanation: 'Python uses the hash symbol (#) for single-line comments.',
          },
          {
            id: 'py_1_1_q2',
            question: 'What is the output of print("A", "B", sep="-")?',
            options: ['A B', 'A-B', 'AB', 'SyntaxError'],
            correctIndex: 1,
            explanation: 'The sep parameter controls what string is placed between comma-separated arguments.',
          },
          {
            id: 'py_1_1_q3',
            question: 'Why does print("Hello") require parentheses in Python 3?',
            options: [
              'print is a built-in function',
              'Parentheses create a comment',
              'Quotes only work inside parentheses',
              'It is optional in Python 3',
            ],
            correctIndex: 0,
            explanation: 'In Python 3, print is a function, so arguments must be passed inside parentheses.',
          },
        ],
      },
      {
        id: 'py_1_2_input_indentation',
        title: 'Indentation & Program Structure',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Understand why whitespace indentation defines code blocks in Python.',
          'Use escape sequences like \\n and \\t cleanly.',
          'Structure multi-line output with triple-quoted strings.',
        ],
        explanation: [
          'Unlike C or Java, Python does not use curly braces {} to group blocks of code. Instead, Python enforces consistent indentation (conventionally 4 spaces) to define which lines belong together.',
          'Mastering clean indentation early eliminates one of the most frequent beginner errors: IndentationError.',
        ],
        concepts: [
          { title: '4-Space Standard', detail: 'PEP 8 recommends 4 spaces per indentation level rather than mixing tabs and spaces.' },
          { title: 'Escape Sequences', detail: '\\n inserts a newline and \\t inserts a horizontal tab.' },
          { title: 'Triple Quotes', detail: '"""...""" preserves line breaks across multiple lines.' },
        ],
        syntax: 'text = """Line 1\nLine 2"""\nprint("Row 1\\n\\tIndented Detail")',
        codeExample: `banner = """SkillQuest Python Syllabus\n--------------------------\n1. Syntax & Types\n2. Control Flow"""\nprint(banner)\nprint("Status:\\tReady")`,
        expectedOutput: `SkillQuest Python Syllabus\n--------------------------\n1. Syntax & Types\n2. Control Flow\nStatus:\tReady`,
        realWorldApps: [
          'Generating structured terminal reports and CLI tables',
          'Writing clean, PEP 8 compliant modules in collaborative repositories',
        ],
        commonMistakes: [
          { mistake: 'Adding an unexpected leading space before a top-level print()', fix: 'Top-level statements must start at column 0 with zero leading spaces.' },
          { mistake: 'Mixing tabs and spaces in the same file', fix: 'Configure your editor to insert 4 spaces when pressing Tab.' },
        ],
        practiceExercise: {
          prompt: 'Use a triple-quoted string to print a 3-line study checklist with at least one tab-indented sub-item.',
          starterCode: `checklist = """Today's Plan:\n\t- Review Python syntax\n\t- Run playground test"""\nprint(checklist)\n`,
          solutionHint: 'Triple quotes allow literal newlines, and \\t adds clean indentation.',
        },
        quiz: [
          {
            id: 'py_1_2_q1',
            question: 'How many spaces per indentation level does PEP 8 recommend?',
            options: ['2 spaces', '3 spaces', '4 spaces', '8 spaces'],
            correctIndex: 2,
            explanation: 'PEP 8, Python’s official style guide, specifies 4 spaces per indentation level.',
          },
          {
            id: 'py_1_2_q2',
            question: 'What does \\n represent inside a Python string?',
            options: ['Null character', 'Newline character', 'Number format', 'Negative sign'],
            correctIndex: 1,
            explanation: '\\n is the newline escape sequence that moves output to the next line.',
          },
          {
            id: 'py_1_2_q3',
            question: 'Which error occurs if a top-level statement has an accidental leading space?',
            options: ['ValueError', 'TypeError', 'IndentationError', 'NameError'],
            correctIndex: 2,
            explanation: 'Python raises IndentationError when whitespace indentation is inconsistent or unexpected.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_2',
    number: 2,
    title: 'Variables and Data Types',
    summary: 'Store values in named variables, inspect runtime types, and convert safely between strings and numbers.',
    lessons: [
      {
        id: 'py_2_1_variables',
        title: 'Variables, Naming & Dynamic Typing',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Assign values to variables using descriptive snake_case names.',
          'Recognize Python’s four core primitive types: int, float, str, and bool.',
          'Inspect variable types at runtime using type().',
        ],
        explanation: [
          'A variable is a named reference to an object stored in memory. In Python, you do not declare a variable’s type beforehand; Python infers the type dynamically from the assigned value.',
          'Good variable names describe what the data represents (such as student_score or hourly_rate) rather than cryptic abbreviations.',
        ],
        concepts: [
          { title: 'int & float', detail: 'Whole numbers (42) are int; decimal numbers (98.5) are float.' },
          { title: 'str & bool', detail: 'Text values are str; logical truth values True or False are bool.' },
          { title: 'snake_case', detail: 'Lowercase words joined by underscores are the Python naming standard.' },
        ],
        syntax: 'student_name = "Aarav"\ncompleted_units = 4\naverage_score = 91.5\nis_active = True',
        codeExample: `student_name = "Maya"\nlessons_done = 5\naccuracy = 94.2\nis_enrolled = True\n\nprint(student_name, type(student_name))\nprint(lessons_done, type(lessons_done))\nprint(accuracy, type(accuracy))\nprint(is_enrolled, type(is_enrolled))`,
        expectedOutput: `Maya <class 'str'>\n5 <class 'int'>\n94.2 <class 'float'>\nTrue <class 'bool'>`,
        realWorldApps: [
          'Storing user session state and configuration flags in web backends',
          'Representing numeric metrics in scientific and financial models',
        ],
        commonMistakes: [
          { mistake: 'Starting a variable name with a digit (e.g. 1st_score = 10)', fix: 'Variable names must start with a letter or underscore (_).' },
          { mistake: 'Writing true instead of True', fix: 'Python booleans are capitalized: True and False.' },
        ],
        practiceExercise: {
          prompt: 'Create variables for a book title (str), page count (int), price (float), and availability (bool), then print them.',
          starterCode: `book_title = "Clean Python"\npages = 240\nprice = 29.99\nin_stock = True\nprint(book_title, pages, price, in_stock)\n`,
          solutionHint: 'Use f-strings or comma-separated print() arguments to verify all four types.',
        },
        quiz: [
          {
            id: 'py_2_1_q1',
            question: 'Which of the following is a valid Python variable name?',
            options: ['2_score', 'user-name', 'total_xp', 'class'],
            correctIndex: 2,
            explanation: 'total_xp uses letters and an underscore. Digits cannot start a name, hyphens are subtraction, and class is a reserved keyword.',
          },
          {
            id: 'py_2_1_q2',
            question: 'What does type(3.0) return in Python?',
            options: ["<class 'int'>", "<class 'float'>", "<class 'str'>", "<class 'decimal'>"],
            correctIndex: 1,
            explanation: 'Any number written with a decimal point is stored as a float.',
          },
          {
            id: 'py_2_1_q3',
            question: 'How are boolean literals written in Python?',
            options: ['true / false', 'TRUE / FALSE', 'True / False', '1 / 0 only'],
            correctIndex: 2,
            explanation: 'Python requires exact title-case True and False.',
          },
        ],
      },
      {
        id: 'py_2_2_casting_fstrings',
        title: 'Type Casting & Formatted Strings (f-strings)',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Convert strings and numbers safely with int(), float(), and str().',
          'Interpolate variables and expressions cleanly with f-strings.',
          'Format decimal precision directly inside f-strings.',
        ],
        explanation: [
          'When reading text input or parsing CSV/JSON fields, numbers frequently arrive as strings like "42". Attempting arithmetic between a string and a number raises a TypeError unless you explicitly cast the value.',
          'f-strings (formatted string literals prefixed with f) let you embed variables and expressions directly inside curly braces {} for crisp, readable output.',
        ],
        concepts: [
          { title: 'Explicit Casting', detail: 'int("12") -> 12, float("3.5") -> 3.5, str(100) -> "100".' },
          { title: 'f-string Interpolation', detail: 'f"XP: {xp}" evaluates expressions inside {} at runtime.' },
          { title: 'Precision Formatting', detail: 'f"{ratio:.2f}" rounds a float display to 2 decimal places.' },
        ],
        syntax: 'count = int("15")\nprice = float("19.5")\nlabel = f"Total: ${count * price:.2f}"',
        codeExample: `raw_score = "88"\nbonus = 7\ntotal = int(raw_score) + bonus\naverage = total / 2\n\nprint(f"Combined Score: {total}")\nprint(f"Average Score: {average:.1f}")`,
        expectedOutput: `Combined Score: 95\nAverage Score: 47.5`,
        realWorldApps: [
          'Formatting currency totals and analytics summaries in dashboards',
          'Parsing user form inputs before database storage',
        ],
        commonMistakes: [
          { mistake: 'Doing int("3.14") directly', fix: 'Convert decimal strings with float("3.14") first, then int(...) if you want truncation.' },
          { mistake: 'Forgetting the f prefix before quotes in "{name}"', fix: 'Prefix the opening quote with f: f"{name}".' },
        ],
        practiceExercise: {
          prompt: 'Convert hours = "3" and rate = "45.5" to numeric types and print the formatted earnings to 2 decimal places.',
          starterCode: `hours = "3"\nrate = "45.5"\nearnings = int(hours) * float(rate)\nprint(f"Earnings: \${earnings:.2f}")\n`,
          solutionHint: 'Use int(hours) and float(rate), then format with :.2f inside an f-string.',
        },
        quiz: [
          {
            id: 'py_2_2_q1',
            question: 'What happens if you run "10" + 5 in Python?',
            options: ['15', '"105"', 'TypeError', 'SyntaxError'],
            correctIndex: 2,
            explanation: 'Python refuses implicit string-to-number coercion and raises TypeError.',
          },
          {
            id: 'py_2_2_q2',
            question: 'Which expression formats pi = 3.14159 as "3.14"?',
            options: ['f"{pi:.2f}"', 'f"{pi:2d}"', 'str(pi, 2)', 'round(pi, "2")'],
            correctIndex: 0,
            explanation: ':.2f formats a floating-point number to 2 decimal places.',
          },
          {
            id: 'py_2_2_q3',
            question: 'What does int(7.9) evaluate to?',
            options: ['8', '7', '7.9', 'ValueError'],
            correctIndex: 1,
            explanation: 'int() truncates toward zero rather than rounding, returning 7.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_3',
    number: 3,
    title: 'Operators',
    summary: 'Compute arithmetic expressions, compare values, and combine boolean conditions cleanly.',
    lessons: [
      {
        id: 'py_3_1_arithmetic',
        title: 'Arithmetic & Assignment Operators',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Distinguish standard division (/), floor division (//), and modulo (%).',
          'Use exponentiation (**) and compound assignment (+=, *=).',
          'Apply operator precedence reliably using parentheses.',
        ],
        explanation: [
          'Python gives you dedicated operators for exact float division (/) and integer floor division (//). The modulo operator (%) returns the remainder after division, which is invaluable for checking divisibility or wrapping indices.',
          'Compound assignment operators like xp += 25 update a variable cleanly without repeating its name.',
        ],
        concepts: [
          { title: 'True vs Floor Division', detail: '7 / 2 yields 3.5, whereas 7 // 2 yields 3.' },
          { title: 'Modulo (%)', detail: '17 % 5 yields 2 (the remainder).' },
          { title: 'Exponentiation (**)', detail: '2 ** 5 evaluates to 32.' },
        ],
        syntax: 'xp = 100\nxp += 25\nremainder = 17 % 5\npower = 2 ** 4',
        codeExample: `total_minutes = 135\nhours = total_minutes // 60\nminutes = total_minutes % 60\n\nxp = 450\nxp += 50\n\nprint(f"{hours}h {minutes}m")\nprint(f"Updated XP: {xp}")\nprint(f"2^8 = {2 ** 8}")`,
        expectedOutput: `2h 15m\nUpdated XP: 500\n2^8 = 256`,
        realWorldApps: [
          'Converting raw seconds into clock timestamps and pagination offsets',
          'Calculating interest, growth rates, and game score multipliers',
        ],
        commonMistakes: [
          { mistake: 'Using ^ for exponentiation (e.g. 2 ^ 3)', fix: '^ is bitwise XOR in Python; use ** for powers.' },
          { mistake: 'Assuming / returns an integer for 10 / 2', fix: '/ always returns a float (5.0); use // for integer division.' },
        ],
        practiceExercise: {
          prompt: 'Given total_seconds = 367, compute minutes and remaining seconds using // and %.',
          starterCode: `total_seconds = 367\nmins = total_seconds // 60\nsecs = total_seconds % 60\nprint(f"{mins}m {secs}s")\n`,
          solutionHint: 'Divide by 60 with // for whole minutes and use % 60 for remaining seconds.',
        },
        quiz: [
          {
            id: 'py_3_1_q1',
            question: 'What is the result of 15 // 4?',
            options: ['3.75', '3', '4', '1'],
            correctIndex: 1,
            explanation: '// performs floor division, returning the whole quotient 3.',
          },
          {
            id: 'py_3_1_q2',
            question: 'What does 19 % 4 evaluate to?',
            options: ['4', '3', '1', '4.75'],
            correctIndex: 1,
            explanation: '19 = 4 * 4 + 3, so the remainder is 3.',
          },
          {
            id: 'py_3_1_q3',
            question: 'Which operator computes exponents in Python?',
            options: ['^', '**', 'pow[]', '^^'],
            correctIndex: 1,
            explanation: '** raises the left operand to the power of the right operand.',
          },
        ],
      },
      {
        id: 'py_3_2_comparison_logical',
        title: 'Comparison & Logical Operators',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Compare values using ==, !=, <, <=, >, and >=.',
          'Combine boolean expressions with and, or, and not.',
          'Use chained comparisons unique to Python (e.g. 0 <= score <= 100).',
        ],
        explanation: [
          'Comparison operators always produce a boolean value (True or False). Notice that equality uses two equals signs (==), while a single equals sign (=) assigns a variable.',
          'Python lets you combine multiple checks cleanly using readable English keywords: and, or, and not—plus concise range chaining like 60 <= score <= 100.',
        ],
        concepts: [
          { title: 'Equality (==) vs Assignment (=)', detail: 'Use == to test equality and = to bind a variable.' },
          { title: 'Logical Operators', detail: 'and requires both sides True; or requires at least one True; not flips the boolean.' },
          { title: 'Chained Comparisons', detail: '10 <= x <= 20 checks both bounds concisely.' },
        ],
        syntax: 'is_valid = (0 <= score <= 100) and not is_locked',
        codeExample: `score = 84\nattendance = 90\nhas_completed_lab = True\n\neligible = (score >= 70) and (attendance >= 80 or has_completed_lab)\nin_range = 0 <= score <= 100\n\nprint("Eligible:", eligible)\nprint("Valid range:", in_range)\nprint("Not failing:", not (score < 50))`,
        expectedOutput: `Eligible: True\nValid range: True\nNot failing: True`,
        realWorldApps: [
          'Validating user permissions and form range constraints',
          'Filtering datasets by multi-column business rules',
        ],
        commonMistakes: [
          { mistake: 'Writing && or || instead of and / or', fix: 'Python uses English words: and, or, not.' },
          { mistake: 'Writing score = 100 inside a comparison', fix: 'Use == for equality checks.' },
        ],
        practiceExercise: {
          prompt: 'Check if age = 20 is between 18 and 65 inclusive and print True if valid.',
          starterCode: `age = 20\nis_adult_range = 18 <= age <= 65\nprint(is_adult_range)\n`,
          solutionHint: 'Chained comparison 18 <= age <= 65 evaluates cleanly to a boolean.',
        },
        quiz: [
          {
            id: 'py_3_2_q1',
            question: 'What is the result of (5 > 3) and (2 > 9)?',
            options: ['True', 'False', 'None', 'SyntaxError'],
            correctIndex: 1,
            explanation: 'and returns True only when both operands are True.',
          },
          {
            id: 'py_3_2_q2',
            question: 'Which keyword negates a boolean value in Python?',
            options: ['!', 'not', 'invert', '~='],
            correctIndex: 1,
            explanation: 'not flips True to False and False to True.',
          },
          {
            id: 'py_3_2_q3',
            question: 'What does 10 <= 15 < 20 evaluate to?',
            options: ['SyntaxError', 'True', 'False', '15'],
            correctIndex: 1,
            explanation: 'Python supports chained comparisons; both 10 <= 15 and 15 < 20 are True.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_4',
    number: 4,
    title: 'Conditional Statements',
    summary: 'Branch program execution dynamically using if, elif, else, and concise ternary expressions.',
    lessons: [
      {
        id: 'py_4_1_if_elif_else',
        title: 'Branching with if, elif, and else',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Write multi-branch decision trees using if, elif, and else.',
          'Understand why branch ordering matters when thresholds overlap.',
          'Recognize Python truthiness for strings, numbers, and collections.',
        ],
        explanation: [
          'Conditional statements let your program choose different execution paths depending on runtime data. Python evaluates conditions from top to bottom and runs ONLY the first branch whose condition is True.',
          'Because only the first matching branch executes, always place stricter or higher thresholds before broader ones.',
        ],
        concepts: [
          { title: 'Colon & Indent', detail: 'Every if/elif/else header ends with a colon (:) followed by an indented block.' },
          { title: 'Mutual Exclusion', detail: 'Once one elif branch matches, remaining elif/else branches are skipped.' },
          { title: 'Truthiness', detail: 'Empty strings "", 0, and [] evaluate as falsy; non-empty values are truthy.' },
        ],
        syntax: 'if condition:\n    ...\nelif other_condition:\n    ...\nelse:\n    ...',
        codeExample: `score = 86\n\nif score >= 90:\n    grade = "A"\nelif score >= 80:\n    grade = "B"\nelif score >= 70:\n    grade = "C"\nelse:\n    grade = "Needs Review"\n\nprint(f"Score {score} -> Grade {grade}")`,
        expectedOutput: `Score 86 -> Grade B`,
        realWorldApps: [
          'Pricing tiers, shipping rate calculators, and grading rubrics',
          'Authentication guards and API request routing',
        ],
        commonMistakes: [
          { mistake: 'Missing the colon : at the end of if/elif/else', fix: 'Always end conditional lines with :.' },
          { mistake: 'Using multiple independent if statements when only one outcome should trigger', fix: 'Chain mutually exclusive conditions with elif.' },
        ],
        practiceExercise: {
          prompt: 'Classify temperature = 28 as "Cold" (< 15), "Mild" (15–25), or "Warm" (> 25).',
          starterCode: `temperature = 28\nif temperature < 15:\n    print("Cold")\nelif temperature <= 25:\n    print("Mild")\nelse:\n    print("Warm")\n`,
          solutionHint: 'Check < 15 first, then <= 25, then else for anything above 25.',
        },
        quiz: [
          {
            id: 'py_4_1_q1',
            question: 'Which keyword introduces an alternative condition if the preceding if was False?',
            options: ['elseif', 'else if', 'elif', 'otherwise'],
            correctIndex: 2,
            explanation: 'Python spells else-if as the single keyword elif.',
          },
          {
            id: 'py_4_1_q2',
            question: 'If x = 95, and you check if x >= 70 before elif x >= 90, which block runs?',
            options: ['x >= 70', 'x >= 90', 'Both blocks', 'Neither block'],
            correctIndex: 0,
            explanation: 'Python stops at the first True condition in an if/elif chain.',
          },
          {
            id: 'py_4_1_q3',
            question: 'Which value is considered falsy in a Python if statement?',
            options: ['"False"', '[0]', '0', '-1'],
            correctIndex: 2,
            explanation: 'Numeric 0 is falsy, whereas non-empty strings ("False") and non-empty lists ([0]) are truthy.',
          },
        ],
      },
      {
        id: 'py_4_2_nested_ternary',
        title: 'Nested Conditionals & Ternary Expressions',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Combine nested conditions cleanly or flatten them with guard clauses.',
          'Write concise inline conditional expressions (value_if_true if cond else value_if_false).',
        ],
        explanation: [
          'Sometimes a decision depends on a second check inside an outer branch. While nested if blocks work, keeping nesting shallow (1–2 levels) makes logic far easier to debug.',
          'For simple binary value selection, Python’s inline conditional expression assigns one of two values in a single readable line.',
        ],
        concepts: [
          { title: 'Guard Logic', detail: 'Check invalid/edge conditions early to avoid deep nesting.' },
          { title: 'Conditional Expression', detail: 'label = "Pass" if score >= 70 else "Retry".' },
        ],
        syntax: 'result = "Pass" if score >= 70 else "Retry"',
        codeExample: `has_account = True\nverified = True\n\nif has_account:\n    status = "Active" if verified else "Pending Verification"\nelse:\n    status = "Guest"\n\nprint(f"Account Status: {status}")`,
        expectedOutput: `Account Status: Active`,
        realWorldApps: [
          'Setting default UI labels or fallback configuration values',
          'Checking multi-factor authorization states',
        ],
        commonMistakes: [
          { mistake: 'Writing Java-style condition ? a : b in Python', fix: 'Python uses a if condition else b.' },
        ],
        practiceExercise: {
          prompt: 'Use a single-line conditional expression to set badge = "Master" if xp >= 500 else "Learner".',
          starterCode: `xp = 620\nbadge = "Master" if xp >= 500 else "Learner"\nprint(badge)\n`,
          solutionHint: 'Follow the pattern value_true if condition else value_false.',
        },
        quiz: [
          {
            id: 'py_4_2_q1',
            question: 'What is the output of: msg = "Yes" if 4 > 9 else "No"; print(msg)?',
            options: ['Yes', 'No', 'True', 'SyntaxError'],
            correctIndex: 1,
            explanation: 'Since 4 > 9 is False, the else branch ("No") is chosen.',
          },
          {
            id: 'py_4_2_q2',
            question: 'Why should deeply nested if statements be avoided when possible?',
            options: [
              'Python only allows 2 levels',
              'Shallow conditions are easier to read and test',
              'Nested if statements run slower by 100x',
              'elif cannot be used inside functions',
            ],
            correctIndex: 1,
            explanation: 'Flat guard clauses or combined boolean logic keep code readable and maintainable.',
          },
          {
            id: 'py_4_2_q3',
            question: 'Which syntax is valid for a Python ternary expression?',
            options: [
              'cond ? x : y',
              'x if cond else y',
              'if cond then x else y',
              'choose(cond, x, y)',
            ],
            correctIndex: 1,
            explanation: 'Python’s conditional expression places the true result first: x if cond else y.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_5',
    number: 5,
    title: 'Loops',
    summary: 'Automate repetitive tasks using for loops, range(), while loops, break, and continue.',
    lessons: [
      {
        id: 'py_5_1_for_range',
        title: 'Iteration with for Loops & range()',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Iterate directly over sequences (strings, lists) with for.',
          'Generate numeric sequences using range(start, stop, step).',
          'Track both index and value cleanly using enumerate().',
        ],
        explanation: [
          'Python’s for loop iterates directly over items of any sequence, making off-by-one indexing bugs rare. When you need a numeric counter, range(start, stop, step) generates numbers on demand up to (but not including) stop.',
        ],
        concepts: [
          { title: 'range(n)', detail: 'Produces 0, 1, ..., n - 1.' },
          { title: 'range(start, stop, step)', detail: 'Stop is exclusive; step controls increment or countdown.' },
          { title: 'enumerate()', detail: 'Yields (index, item) pairs cleanly during iteration.' },
        ],
        syntax: 'for idx, item in enumerate(items, start=1):\n    print(idx, item)',
        codeExample: `languages = ["Python", "Java", "SQL"]\nfor index, lang in enumerate(languages, start=1):\n    print(f"{index}. {lang}")\n\ntotal = 0\nfor num in range(2, 11, 2):\n    total += num\nprint("Sum of evens 2..10:", total)`,
        expectedOutput: `1. Python\n2. Java\n3. SQL\nSum of evens 2..10: 30`,
        realWorldApps: [
          'Batch processing records, files, or API responses',
          'Computing aggregates, averages, and histograms',
        ],
        commonMistakes: [
          { mistake: 'Expecting range(1, 5) to include 5', fix: 'The stop argument is exclusive, so range(1, 5) yields 1, 2, 3, 4.' },
        ],
        practiceExercise: {
          prompt: 'Print a countdown from 5 down to 1 using range(5, 0, -1), followed by "Go!".',
          starterCode: `for n in range(5, 0, -1):\n    print(n)\nprint("Go!")\n`,
          solutionHint: 'Use a negative step (-1) in range(5, 0, -1).',
        },
        quiz: [
          {
            id: 'py_5_1_q1',
            question: 'Which numbers does range(1, 6, 2) generate?',
            options: ['1, 3, 5', '1, 2, 3, 4, 5', '1, 3, 5, 7', '2, 4, 6'],
            correctIndex: 0,
            explanation: 'Starting at 1, stepping by 2, stopping before 6 gives 1, 3, 5.',
          },
          {
            id: 'py_5_1_q2',
            question: 'What does enumerate(["a", "b"]) yield on each step?',
            options: ['Only values', 'Only indices', '(index, value) pairs', 'Reversed items'],
            correctIndex: 2,
            explanation: 'enumerate() produces tuples containing the loop index and the element.',
          },
          {
            id: 'py_5_1_q3',
            question: 'How many times does for i in range(4): run?',
            options: ['3', '4', '5', '0'],
            correctIndex: 1,
            explanation: 'range(4) generates 0, 1, 2, 3 — four iterations total.',
          },
        ],
      },
      {
        id: 'py_5_2_while_control',
        title: 'while Loops, break, and continue',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Repeat actions until a condition becomes False with while.',
          'Prevent infinite loops by updating loop state inside the body.',
          'Control loop flow precisely using break and continue.',
        ],
        explanation: [
          'Use a while loop when you do not know in advance how many iterations are needed—such as reading until a sentinel value or halving a value until it reaches a threshold.',
          'break exits the nearest enclosing loop immediately, while continue skips the rest of the current iteration and jumps to the next check.',
        ],
        concepts: [
          { title: 'Condition-Driven Loop', detail: 'while checks its condition before every iteration.' },
          { title: 'break', detail: 'Terminates the loop immediately.' },
          { title: 'continue', detail: 'Skips remaining statements in the current iteration.' },
        ],
        syntax: 'while count > 0:\n    if count == 2:\n        break\n    count -= 1',
        codeExample: `attempts = 0\nvalues = [4, -1, 7, 0, 9]\npositive_sum = 0\n\nfor val in values:\n    if val < 0:\n        continue\n    if val == 0:\n        break\n    positive_sum += val\n    attempts += 1\n\nprint(f"Processed {attempts} items, sum = {positive_sum}")`,
        expectedOutput: `Processed 2 items, sum = 11`,
        realWorldApps: [
          'Retry loops with backoff for network requests',
          'Skipping malformed rows and halting at EOF markers in streams',
        ],
        commonMistakes: [
          { mistake: 'Forgetting to update the loop variable inside while', fix: 'Ensure every execution path moves the condition toward termination.' },
        ],
        practiceExercise: {
          prompt: 'Use a while loop to double value = 1 until it exceeds 50, printing each step.',
          starterCode: `value = 1\nwhile value <= 50:\n    print(value)\n    value *= 2\n`,
          solutionHint: 'Multiply value *= 2 inside the loop body so it eventually exceeds 50.',
        },
        quiz: [
          {
            id: 'py_5_2_q1',
            question: 'What does the continue statement do inside a loop?',
            options: [
              'Exits the entire program',
              'Exits the loop completely',
              'Skips to the next iteration of the loop',
              'Restarts the loop from the beginning of the list',
            ],
            correctIndex: 2,
            explanation: 'continue skips remaining code in the current cycle and proceeds to the next iteration.',
          },
          {
            id: 'py_5_2_q2',
            question: 'What causes an infinite while loop?',
            options: [
              'Using a break statement',
              'The loop condition never becomes False',
              'Using an integer counter',
              'Printing inside the loop',
            ],
            correctIndex: 1,
            explanation: 'If the condition remains True forever and break is never hit, the loop never ends.',
          },
          {
            id: 'py_5_2_q3',
            question: 'Which keyword exits a loop early as soon as a target item is found?',
            options: ['stop', 'exit', 'break', 'skip'],
            correctIndex: 2,
            explanation: 'break immediately terminates the innermost enclosing loop.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_6',
    number: 6,
    title: 'Lists, Tuples, Sets and Dictionaries',
    summary: 'Choose the right Python data structure for ordered sequences, immutable records, unique sets, and key-value lookups.',
    lessons: [
      {
        id: 'py_6_1_lists_tuples',
        title: 'Lists, Slicing & Tuples',
        level: 'Intermediate',
        durationMinutes: 15,
        objectives: [
          'Create, index, slice, and mutate Python lists.',
          'Write concise list comprehensions to transform data.',
          'Know when to use an immutable tuple instead of a list.',
        ],
        explanation: [
          'Lists are ordered, mutable collections ideal for dynamic sequences. You can append, remove, sort, and slice portions of a list using [start:stop].',
          'Tuples look like lists with parentheses () instead of brackets [], but once created they cannot be modified—making them ideal for fixed records like coordinates or RGB colors.',
        ],
        concepts: [
          { title: 'List Slicing', detail: 'items[1:4] extracts elements at indices 1, 2, and 3.' },
          { title: 'List Comprehension', detail: '[x * 2 for x in nums if x > 0] filters and transforms in one step.' },
          { title: 'Tuple Immutability', detail: 'Protects fixed data structures from accidental modification.' },
        ],
        syntax: 'scores = [80, 92, 75]\nsquares = [n ** 2 for n in range(1, 5)]\ncoords = (37.77, -122.41)',
        codeExample: `scores = [72, 85, 91, 68, 95]\nscores.append(88)\ntop_three = sorted(scores, reverse=True)[:3]\npassed = [s for s in scores if s >= 80]\ncoords = (10, 20)\n\nprint("Top 3:", top_three)\nprint("Passed:", passed)\nprint("Coords:", coords[0], coords[1])`,
        expectedOutput: `Top 3: [95, 91, 88]\nPassed: [85, 91, 95, 88]\nCoords: 10 20`,
        realWorldApps: [
          'Maintaining ordered queues, leaderboards, and paginated datasets',
          'Returning multiple fixed values from a function via tuples',
        ],
        commonMistakes: [
          { mistake: 'Doing new_list = items.sort() expecting a returned list', fix: 'list.sort() sorts in-place and returns None; use sorted(items) for a new list.' },
        ],
        practiceExercise: {
          prompt: 'Use a list comprehension to build a list of squares for even numbers from 1 to 10.',
          starterCode: `even_squares = [n ** 2 for n in range(1, 11) if n % 2 == 0]\nprint(even_squares)\n`,
          solutionHint: 'Combine n ** 2 with if n % 2 == 0 inside square brackets.',
        },
        quiz: [
          {
            id: 'py_6_1_q1',
            question: 'What is the main difference between a list and a tuple?',
            options: [
              'Lists can only hold numbers',
              'Tuples are immutable after creation',
              'Tuples cannot be indexed',
              'Lists are always faster to hash',
            ],
            correctIndex: 1,
            explanation: 'Lists can be modified in-place; tuples are immutable.',
          },
          {
            id: 'py_6_1_q2',
            question: 'What does nums[-1] access in a non-empty list?',
            options: ['First element', 'Second element', 'Last element', 'IndexError'],
            correctIndex: 2,
            explanation: 'Negative indices count backward from the end of the sequence.',
          },
          {
            id: 'py_6_1_q3',
            question: 'What does [10, 20, 30, 40][1:3] return?',
            options: ['[10, 20]', '[20, 30]', '[20, 30, 40]', '[10, 20, 30]'],
            correctIndex: 1,
            explanation: 'Slicing includes the start index (1) and excludes the stop index (3).',
          },
        ],
      },
      {
        id: 'py_6_2_sets_dicts',
        title: 'Sets & Dictionaries',
        level: 'Intermediate',
        durationMinutes: 15,
        objectives: [
          'Eliminate duplicates and perform fast membership checks with sets.',
          'Store and retrieve structured records using dictionaries (key-value pairs).',
          'Safely access optional keys with dict.get() and iterate over .items().',
        ],
        explanation: [
          'A set stores unique, unordered elements and checks membership (x in my_set) in constant average time, plus supports mathematical union and intersection.',
          'A dictionary maps unique hashable keys to values—forming the backbone of JSON payloads, configuration objects, and fast lookup tables in Python.',
        ],
        concepts: [
          { title: 'Set Uniqueness', detail: 'set([1, 2, 2, 3]) automatically deduplicates to {1, 2, 3}.' },
          { title: 'Safe Lookup (.get)', detail: 'profile.get("bio", "N/A") avoids KeyError when a key is absent.' },
          { title: 'Iterating Entries', detail: 'for k, v in counts.items(): accesses both key and value.' },
        ],
        syntax: 'unique_tags = {"python", "java"}\nstudent = {"name": "Liam", "xp": 150}\nprint(student.get("xp", 0))',
        codeExample: `python_students = {"Ava", "Noah", "Liam"}\njava_students = {"Noah", "Mia", "Ava"}\nboth_tracks = python_students & java_students\n\nxp_by_student = {"Ava": 225, "Noah": 310}\nxp_by_student["Liam"] = 180\n\nprint("Both tracks:", sorted(both_tracks))\nfor name, xp in xp_by_student.items():\n    print(f"{name}: {xp} XP")`,
        expectedOutput: `Both tracks: ['Ava', 'Noah']\nAva: 225 XP\nNoah: 310 XP\nLiam: 180 XP`,
        realWorldApps: [
          'Frequency counters, caches, and JSON API payloads',
          'Finding overlapping tags or permissions using set intersections',
        ],
        commonMistakes: [
          { mistake: 'Creating an empty set with {}', fix: '{} creates an empty dict; always use set() for an empty set.' },
        ],
        practiceExercise: {
          prompt: 'Count how many times each word appears in words = ["py", "java", "py", "sql"] using a dictionary.',
          starterCode: `words = ["py", "java", "py", "sql"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)\n`,
          solutionHint: 'counts.get(w, 0) + 1 handles both new and existing keys cleanly.',
        },
        quiz: [
          {
            id: 'py_6_2_q1',
            question: 'What does {} create in Python?',
            options: ['An empty set', 'An empty dictionary', 'An empty tuple', 'A syntax error'],
            correctIndex: 1,
            explanation: '{} creates an empty dict; an empty set requires set().',
          },
          {
            id: 'py_6_2_q2',
            question: 'Which method retrieves a dictionary key without raising KeyError if missing?',
            options: ['.fetch()', '.find()', '.get()', '.lookup()'],
            correctIndex: 2,
            explanation: 'dict.get(key, default) returns the default value when the key is not found.',
          },
          {
            id: 'py_6_2_q3',
            question: 'Which operator finds elements present in BOTH set A and set B?',
            options: ['A + B', 'A & B', 'A % B', 'A // B'],
            correctIndex: 1,
            explanation: '& performs set intersection.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_7',
    number: 7,
    title: 'Functions',
    summary: 'Encapsulate reusable logic with parameters, default arguments, return values, and variable scope.',
    lessons: [
      {
        id: 'py_7_1_functions_basics',
        title: 'Defining Functions, Parameters & Return Values',
        level: 'Intermediate',
        durationMinutes: 15,
        objectives: [
          'Define reusable functions with def, parameters, and return.',
          'Provide sensible default parameter values and keyword arguments.',
          'Distinguish returning a value from printing a value.',
        ],
        explanation: [
          'Functions break complex programs into small, testable building blocks. A function receives inputs via parameters, performs work, and hands back a result using return.',
          'Returning a value lets callers store, combine, or test results programmatically—unlike print(), which only displays text on screen and returns None.',
        ],
        concepts: [
          { title: 'Default Arguments', detail: 'def greet(name, role="Student"): makes role optional.' },
          { title: 'Keyword Arguments', detail: 'Calling calc(rate=50, hours=4) improves call-site clarity.' },
          { title: 'Docstrings', detail: 'Triple-quoted summary immediately under def documents purpose.' },
        ],
        syntax: 'def compute_xp(lessons, bonus=0):\n    return lessons * 25 + bonus',
        codeExample: `def calculate_level(xp, xp_per_level=500):\n    """Return 1-based level and remaining XP to next level."""\n    level = (xp // xp_per_level) + 1\n    remaining = xp_per_level - (xp % xp_per_level)\n    return level, remaining\n\nlvl, to_next = calculate_level(640)\nprint(f"Level {lvl} ({to_next} XP to Level {lvl + 1})")`,
        expectedOutput: `Level 2 (360 XP to Level 3)`,
        realWorldApps: [
          'Business rule helpers, API handlers, and unit-testable utilities',
          'Data transformation pipelines with clear input/output contracts',
        ],
        commonMistakes: [
          { mistake: 'Using a mutable list [] as a default argument: def add(x, items=[])', fix: 'Use items=None and create items = [] inside the function.' },
        ],
        practiceExercise: {
          prompt: 'Write a function apply_discount(price, percent=10) that returns the discounted price rounded to 2 decimals.',
          starterCode: `def apply_discount(price, percent=10):\n    return round(price * (1 - percent / 100), 2)\n\nprint(apply_discount(100))\nprint(apply_discount(80, 25))\n`,
          solutionHint: 'Multiply price by (1 - percent / 100) and wrap with round(..., 2).',
        },
        quiz: [
          {
            id: 'py_7_1_q1',
            question: 'What does a Python function return if it has no return statement?',
            options: ['0', 'False', 'None', 'Empty string'],
            correctIndex: 2,
            explanation: 'Every Python function implicitly returns None when reaching its end without return.',
          },
          {
            id: 'py_7_1_q2',
            question: 'Why should mutable objects like [] not be used as default parameter values?',
            options: [
              'Python raises a SyntaxError',
              'The same list instance is shared across function calls',
              'Lists become immutable when passed as defaults',
              'Default arguments only accept integers',
            ],
            correctIndex: 1,
            explanation: 'Default argument objects are evaluated once at function definition time and reused across calls.',
          },
          {
            id: 'py_7_1_q3',
            question: 'What happens to code inside a function after a return statement executes?',
            options: [
              'It runs in the background',
              'It is skipped as the function exits immediately',
              'It runs on the next call',
              'It raises a warning',
            ],
            correctIndex: 1,
            explanation: 'return immediately ends execution of the current function and sends the value back to the caller.',
          },
        ],
      },
      {
        id: 'py_7_2_scope_lambda',
        title: 'Scope, *args/**kwargs & Lambda Functions',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Understand local vs global variable scope (LEGB rule).',
          'Accept flexible numbers of arguments with *args and **kwargs.',
          'Write short anonymous lambda functions for sorting keys.',
        ],
        explanation: [
          'Variables created inside a function live in local scope and disappear once the function finishes. Avoiding global mutations keeps your functions predictable and bug-free.',
          'Lambda functions let you define tiny one-line functions inline—especially helpful as the key= argument to sorted() or max().',
        ],
        concepts: [
          { title: '*args', detail: 'Collects extra positional arguments into a tuple.' },
          { title: '**kwargs', detail: 'Collects extra keyword arguments into a dictionary.' },
          { title: 'lambda', detail: 'lambda item: item["xp"] creates a quick inline key extractor.' },
        ],
        syntax: 'sorted_users = sorted(users, key=lambda u: u["xp"], reverse=True)',
        codeExample: `def summarize_scores(student, *scores):\n    avg = sum(scores) / len(scores)\n    return f"{student}: avg={avg:.1f}"\n\nprint(summarize_scores("Elena", 88, 92, 95))\n\nstudents = [{"name": "Sam", "xp": 150}, {"name": "Nora", "xp": 320}]\nranked = sorted(students, key=lambda s: s["xp"], reverse=True)\nprint("Top:", ranked[0]["name"])`,
        expectedOutput: `Elena: avg=91.7\nTop: Nora`,
        realWorldApps: [
          'Sorting analytics tables by custom fields',
          'Building flexible decorator wrappers and logging helpers',
        ],
        commonMistakes: [
          { mistake: 'Trying to modify a global integer inside a function without returning it', fix: 'Prefer passing state in as a parameter and returning the updated value.' },
        ],
        practiceExercise: {
          prompt: 'Sort tasks = [("Quiz", 15), ("Lesson", 25), ("Bonus", 100)] by XP ascending using lambda.',
          starterCode: `tasks = [("Quiz", 15), ("Lesson", 25), ("Bonus", 100)]\nordered = sorted(tasks, key=lambda t: t[1])\nprint(ordered)\n`,
          solutionHint: 'Use key=lambda t: t[1] to sort by the second element of each tuple.',
        },
        quiz: [
          {
            id: 'py_7_2_q1',
            question: 'What type does *args receive inside a function?',
            options: ['list', 'tuple', 'dict', 'set'],
            correctIndex: 1,
            explanation: 'Extra positional arguments collected by *args are packaged as a tuple.',
          },
          {
            id: 'py_7_2_q2',
            question: 'Where are lambda functions most idiomatic in Python?',
            options: [
              'Replacing every multi-line function',
              'Short inline callbacks like sorted(..., key=...)',
              'Defining classes',
              'Handling exceptions',
            ],
            correctIndex: 1,
            explanation: 'Lambdas are single-expression anonymous functions ideal for short sort/filter keys.',
          },
          {
            id: 'py_7_2_q3',
            question: 'Where does a variable assigned inside a function live by default?',
            options: ['Global scope', 'Local scope', 'Built-in scope', 'Module header'],
            correctIndex: 1,
            explanation: 'Assignments inside a function create local variables scoped to that call.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_8',
    number: 8,
    title: 'Object-Oriented Programming',
    summary: 'Model domain entities with Python classes, __init__ constructors, methods, and inheritance.',
    lessons: [
      {
        id: 'py_8_1_classes_objects',
        title: 'Classes, Objects & __init__',
        level: 'Intermediate',
        durationMinutes: 16,
        objectives: [
          'Define a class blueprint with __init__ and instance attributes.',
          'Write instance methods that operate on self.',
          'Format readable object representations with __str__.',
        ],
        explanation: [
          'Object-Oriented Programming (OOP) bundles data (attributes) and behavior (methods) into cohesive classes. Think of a class as a blueprint and each object created from it as an independent instance.',
          'The __init__ method runs automatically whenever a new object is instantiated, and self refers to that specific instance.',
        ],
        concepts: [
          { title: 'self Reference', detail: 'Always the first parameter of instance methods, bound automatically by Python.' },
          { title: '__init__', detail: 'Initializes instance attributes when the object is created.' },
          { title: '__str__', detail: 'Defines what print(obj) displays.' },
        ],
        syntax: 'class Student:\n    def __init__(self, name):\n        self.name = name',
        codeExample: `class Student:\n    def __init__(self, name, track="Python"):\n        self.name = name\n        self.track = track\n        self.xp = 0\n\n    def complete_lesson(self, points=25):\n        self.xp += points\n\n    def __str__(self):\n        return f"{self.name} ({self.track}) - {self.xp} XP"\n\ns1 = Student("Zara")\ns1.complete_lesson()\ns1.complete_lesson()\nprint(s1)`,
        expectedOutput: `Zara (Python) - 50 XP`,
        realWorldApps: [
          'Modeling domain entities like Users, Orders, Courses, and BankAccounts',
          'Building clean, stateful library APIs and game entities',
        ],
        commonMistakes: [
          { mistake: 'Forgetting self as the first parameter in a method definition', fix: 'Every instance method in a Python class takes self first.' },
        ],
        practiceExercise: {
          prompt: 'Create a Course class with title and lesson_count attributes and a summary() method.',
          starterCode: `class Course:\n    def __init__(self, title, lesson_count):\n        self.title = title\n        self.lesson_count = lesson_count\n\n    def summary(self):\n        return f"{self.title}: {self.lesson_count} lessons"\n\nc = Course("Python Mastery", 22)\nprint(c.summary())\n`,
          solutionHint: 'Store self.title and self.lesson_count inside __init__.',
        },
        quiz: [
          {
            id: 'py_8_1_q1',
            question: 'When is __init__ executed in Python?',
            options: [
              'When the module is imported',
              'Automatically when a new instance of the class is created',
              'Only when called manually',
              'When an object is deleted',
            ],
            correctIndex: 1,
            explanation: '__init__ is the initializer invoked automatically upon object instantiation.',
          },
          {
            id: 'py_8_1_q2',
            question: 'What does self represent inside an instance method?',
            options: ['The parent class', 'The current object instance', 'A global variable', 'The module file'],
            correctIndex: 1,
            explanation: 'self refers to the specific object on which the method was called.',
          },
          {
            id: 'py_8_1_q3',
            question: 'Which dunder method customizes the output of print(my_object)?',
            options: ['__init__', '__str__', '__len__', '__call__'],
            correctIndex: 1,
            explanation: '__str__ returns the human-readable string representation used by print() and str().',
          },
        ],
      },
      {
        id: 'py_8_2_inheritance',
        title: 'Inheritance & Polymorphism',
        level: 'Intermediate',
        durationMinutes: 16,
        objectives: [
          'Extend a base class using inheritance and super().__init__().',
          'Override parent methods to specialize subclass behavior.',
          'Leverage polymorphism to treat related objects uniformly.',
        ],
        explanation: [
          'Inheritance lets a subclass reuse attributes and methods from a parent class while adding specialized behavior. Calling super() delegates initialization or shared logic cleanly back to the parent.',
          'Polymorphism allows different subclasses to implement the same method name (such as calculate_reward()) in their own way.',
        ],
        concepts: [
          { title: 'Subclassing', detail: 'class VideoLesson(Lesson): inherits from Lesson.' },
          { title: 'super()', detail: 'Calls the parent class implementation cleanly.' },
          { title: 'Method Overriding', detail: 'Redefining a parent method in a child class.' },
        ],
        syntax: 'class Child(Parent):\n    def __init__(self, x, y):\n        super().__init__(x)\n        self.y = y',
        codeExample: `class Activity:\n    def __init__(self, title):\n        self.title = title\n    def xp_value(self):\n        return 10\n\nclass LessonActivity(Activity):\n    def xp_value(self):\n        return 25\n\nclass QuizActivity(Activity):\n    def xp_value(self):\n        return 15\n\nitems = [LessonActivity("Loops"), QuizActivity("Loops Quiz")]\ntotal = sum(item.xp_value() for item in items)\nprint("Total XP:", total)`,
        expectedOutput: `Total XP: 40`,
        realWorldApps: [
          'UI widget hierarchies, payment processor adapters, and notification channels',
          'Framework base classes in Django and FastAPI',
        ],
        commonMistakes: [
          { mistake: 'Overriding __init__ without calling super().__init__()', fix: 'Call super().__init__(...) so parent attributes are still initialized.' },
        ],
        practiceExercise: {
          prompt: 'Create a BonusActivity subclass of Activity that overrides xp_value() to return 100.',
          starterCode: `class Activity:\n    def xp_value(self):\n        return 10\n\nclass BonusActivity(Activity):\n    def xp_value(self):\n        return 100\n\nprint(BonusActivity().xp_value())\n`,
          solutionHint: 'Define BonusActivity(Activity) and implement def xp_value(self): return 100.',
        },
        quiz: [
          {
            id: 'py_8_2_q1',
            question: 'What does super() allow inside a subclass?',
            options: [
              'Creating global variables',
              'Calling methods defined on the parent class',
              'Deleting parent attributes',
              'Bypassing syntax checks',
            ],
            correctIndex: 1,
            explanation: 'super() delegates calls to the superclass, commonly used inside __init__.',
          },
          {
            id: 'py_8_2_q2',
            question: 'What is method overriding?',
            options: [
              'Writing two functions outside a class',
              'Redefining an inherited method in a subclass',
              'Copying a class file',
              'Deleting a method at runtime',
            ],
            correctIndex: 1,
            explanation: 'A subclass overrides a parent method by defining a method with the same name.',
          },
          {
            id: 'py_8_2_q3',
            question: 'Which feature lets a loop call .xp_value() on mixed LessonActivity and QuizActivity objects?',
            options: ['Polymorphism', 'Recursion', 'Slicing', 'Floor division'],
            correctIndex: 0,
            explanation: 'Polymorphism allows different types sharing a common interface to respond to the same method call.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_9',
    number: 9,
    title: 'Exception Handling',
    summary: 'Handle runtime errors gracefully using try, except, else, finally, and explicit raise.',
    lessons: [
      {
        id: 'py_9_1_try_except',
        title: 'Catching Errors with try / except / finally',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Catch specific exception types like ValueError and ZeroDivisionError.',
          'Use else for success-only logic and finally for cleanup.',
          'Avoid bare except clauses that mask real bugs.',
        ],
        explanation: [
          'Even well-written programs encounter unexpected input or missing resources at runtime. Rather than crashing with an unhandled traceback, try/except lets your program recover cleanly and report actionable feedback.',
          'Always catch the specific exception you expect (such as ValueError) rather than swallowing every error blindly.',
        ],
        concepts: [
          { title: 'Specific except', detail: 'except ValueError as err: catches parsing errors while letting bugs surface.' },
          { title: 'else Block', detail: 'Runs only if the try block succeeded with zero exceptions.' },
          { title: 'finally Block', detail: 'Always executes—ideal for releasing connections or closing files.' },
        ],
        syntax: 'try:\n    val = int(raw)\nexcept ValueError as e:\n    print("Invalid number:", e)\nfinally:\n    print("Done")',
        codeExample: `def safe_divide(a, b):\n    try:\n        result = a / b\n    except ZeroDivisionError:\n        return "Cannot divide by zero"\n    else:\n        return f"Result: {result:.2f}"\n\nprint(safe_divide(10, 4))\nprint(safe_divide(10, 0))`,
        expectedOutput: `Result: 2.50\nCannot divide by zero`,
        realWorldApps: [
          'Validating user numeric forms and external JSON payloads',
          'Handling network timeouts gracefully in API clients',
        ],
        commonMistakes: [
          { mistake: 'Writing bare except: pass', fix: 'Always name specific exceptions and handle or log them meaningfully.' },
        ],
        practiceExercise: {
          prompt: 'Write a function parse_int(text) that returns an int or None if ValueError occurs.',
          starterCode: `def parse_int(text):\n    try:\n        return int(text)\n    except ValueError:\n        return None\n\nprint(parse_int("42"), parse_int("abc"))\n`,
          solutionHint: 'Wrap int(text) in try and return None inside except ValueError.',
        },
        quiz: [
          {
            id: 'py_9_1_q1',
            question: 'When does the finally block execute?',
            options: [
              'Only when an exception occurs',
              'Only when no exception occurs',
              'Always, whether an exception occurred or not',
              'Never inside functions',
            ],
            correctIndex: 2,
            explanation: 'finally always runs, making it reliable for cleanup logic.',
          },
          {
            id: 'py_9_1_q2',
            question: 'Which exception is raised by int("hello")?',
            options: ['TypeError', 'ValueError', 'IndexError', 'KeyError'],
            correctIndex: 1,
            explanation: 'Passing a string with an invalid numeric format raises ValueError.',
          },
          {
            id: 'py_9_1_q3',
            question: 'Why should bare except: blocks be avoided?',
            options: [
              'They are deprecated syntax',
              'They hide unexpected bugs and KeyboardInterrupts',
              'They make integers negative',
              'They are slower than loops',
            ],
            correctIndex: 1,
            explanation: 'Catching all exceptions indiscriminately hides programming mistakes and system signals.',
          },
        ],
      },
      {
        id: 'py_9_2_raising_custom',
        title: 'Raising Exceptions & Custom Errors',
        level: 'Advanced',
        durationMinutes: 14,
        objectives: [
          'Enforce invariants by raising ValueError when inputs are invalid.',
          'Define custom domain exception classes inheriting from Exception.',
        ],
        explanation: [
          'Raising exceptions explicitly prevents corrupted data from propagating silently through your application. Custom exception classes let callers distinguish domain errors (like InsufficientBalanceError) from generic runtime failures.',
        ],
        concepts: [
          { title: 'raise Statement', detail: 'raise ValueError("XP cannot be negative") halts invalid state early.' },
          { title: 'Custom Exceptions', detail: 'class ValidationError(Exception): pass.' },
        ],
        syntax: 'class InvalidScoreError(Exception):\n    pass\n\nif score < 0:\n    raise InvalidScoreError("Score must be >= 0")',
        codeExample: `class InvalidXpError(Exception):\n    pass\n\ndef add_xp(current, delta):\n    if delta < 0:\n        raise InvalidXpError("XP delta must be non-negative")\n    return current + delta\n\ntry:\n    print(add_xp(100, 25))\n    print(add_xp(100, -10))\nexcept InvalidXpError as err:\n    print("Blocked:", err)`,
        expectedOutput: `125\nBlocked: XP delta must be non-negative`,
        realWorldApps: [
          'Enforcing domain invariants in billing, grading, and auth services',
          'Returning structured HTTP 400 error responses in web frameworks',
        ],
        commonMistakes: [
          { mistake: 'Using return "error" instead of raising in deep helper functions', fix: 'Raise descriptive exceptions so callers cannot accidentally ignore errors.' },
        ],
        practiceExercise: {
          prompt: 'Raise a ValueError if withdraw(amount, balance) has amount > balance.',
          starterCode: `def withdraw(amount, balance):\n    if amount > balance:\n        raise ValueError("Insufficient funds")\n    return balance - amount\n\ntry:\n    print(withdraw(200, 150))\nexcept ValueError as e:\n    print(e)\n`,
          solutionHint: 'Check if amount > balance and raise ValueError(...).',
        },
        quiz: [
          {
            id: 'py_9_2_q1',
            question: 'Which base class should custom Python exceptions inherit from?',
            options: ['ObjectError', 'Exception', 'Runtime', 'BaseType'],
            correctIndex: 1,
            explanation: 'User-defined exceptions should inherit from Exception.',
          },
          {
            id: 'py_9_2_q2',
            question: 'Which keyword triggers an exception manually in Python?',
            options: ['throw', 'raise', 'emit', 'panic'],
            correctIndex: 1,
            explanation: 'Python uses raise (whereas Java uses throw).',
          },
          {
            id: 'py_9_2_q3',
            question: 'What is the primary benefit of raising an exception on invalid input?',
            options: [
              'It formats strings automatically',
              'It stops invalid state from silently corrupting downstream logic',
              'It skips type checking',
              'It increases loop speed',
            ],
            correctIndex: 1,
            explanation: 'Fail-fast validation prevents bad data from silently propagating.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_10',
    number: 10,
    title: 'File Handling',
    summary: 'Read and write text and structured JSON data safely using context managers (with).',
    lessons: [
      {
        id: 'py_10_1_with_open',
        title: 'Reading & Writing Files with Context Managers',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Open files safely using the with open(...) context manager.',
          'Choose between read ("r"), write ("w"), and append ("a") modes.',
          'Work with in-memory text streams via io.StringIO when testing.',
        ],
        explanation: [
          'Always open files with the with statement. A context manager guarantees the file handle is closed automatically—even if an exception occurs mid-read or mid-write.',
          'Be mindful of mode flags: "w" overwrites an existing file completely, whereas "a" appends new lines to the end.',
        ],
        concepts: [
          { title: 'with Statement', detail: 'Automatically closes file descriptors when the block exits.' },
          { title: 'Modes r / w / a', detail: 'Read existing ("r"), overwrite/create ("w"), append ("a").' },
          { title: 'UTF-8 Encoding', detail: 'Always specify encoding="utf-8" for cross-platform consistency.' },
        ],
        syntax: 'with open("notes.txt", "w", encoding="utf-8") as f:\n    f.write("Hello\\n")',
        codeExample: `import io\n\n# Using an in-memory file-like stream with the same file API\nstream = io.StringIO()\nstream.write("Lesson 1: Complete\\n")\nstream.write("Lesson 2: In Progress\\n")\nstream.seek(0)\n\nfor line_no, line in enumerate(stream, start=1):\n    print(f"{line_no}: {line.strip()}")`,
        expectedOutput: `1: Lesson 1: Complete\n2: Lesson 2: In Progress`,
        realWorldApps: [
          'Exporting logs, CSV reports, and configuration files',
          'Streaming large datasets line-by-line without loading entire files into RAM',
        ],
        commonMistakes: [
          { mistake: 'Using mode "w" when intending to add lines to an existing log', fix: 'Use mode "a" to append without erasing prior content.' },
        ],
        practiceExercise: {
          prompt: 'Write two lines into an io.StringIO buffer, rewind with seek(0), and print the uppercase contents.',
          starterCode: `import io\nbuf = io.StringIO()\nbuf.write("skillquest\\npython\\n")\nbuf.seek(0)\nprint(buf.read().upper().strip())\n`,
          solutionHint: 'Call buf.seek(0) before buf.read() so the cursor is back at the start.',
        },
        quiz: [
          {
            id: 'py_10_1_q1',
            question: 'Why is the with open(...) pattern preferred over calling open() and close() manually?',
            options: [
              'It automatically closes the file even if an error occurs',
              'It compresses the file automatically',
              'It skips encoding checks',
              'It prevents reading lines',
            ],
            correctIndex: 0,
            explanation: 'Context managers guarantee deterministic cleanup of file handles.',
          },
          {
            id: 'py_10_1_q2',
            question: 'Which open() mode appends to an existing file without erasing it?',
            options: ['"r"', '"w"', '"a"', '"x"'],
            correctIndex: 2,
            explanation: '"a" opens for appending at the end of the file.',
          },
          {
            id: 'py_10_1_q3',
            question: 'What does .strip() commonly remove when iterating lines from a file?',
            options: ['All spaces inside words', 'Trailing newline \\n and outer whitespace', 'Numbers', 'Quotes'],
            correctIndex: 1,
            explanation: 'Each line read from a file retains its trailing \\n, which .strip() cleanly removes.',
          },
        ],
      },
      {
        id: 'py_10_2_json_files',
        title: 'Working with JSON Data',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Serialize Python dictionaries to JSON strings using json.dumps().',
          'Parse JSON text back into Python objects using json.loads().',
        ],
        explanation: [
          'JSON is the universal interchange format for web APIs and configuration files. Python’s built-in json module converts between Python dicts/lists and JSON text seamlessly.',
        ],
        concepts: [
          { title: 'json.dumps()', detail: 'Converts a Python dict/list into a JSON string (supports indent=2).' },
          { title: 'json.loads()', detail: 'Parses a JSON string into native Python dicts and lists.' },
        ],
        syntax: 'import json\npayload = json.dumps({"xp": 150}, indent=2)\ndata = json.loads(payload)',
        codeExample: `import json\n\nrecord = {"student": "Riya", "track": "Python", "xp": 275}\nserialized = json.dumps(record, indent=2)\nprint(serialized)\n\nparsed = json.loads(serialized)\nprint("Loaded XP:", parsed["xp"])`,
        expectedOutput: `{\n  "student": "Riya",\n  "track": "Python",\n  "xp": 275\n}\nLoaded XP: 275`,
        realWorldApps: [
          'Consuming REST API responses and saving user preferences',
          'Building structured data export utilities',
        ],
        commonMistakes: [
          { mistake: 'Using single quotes in raw JSON strings', fix: 'Valid JSON strictly requires double quotes around keys and strings.' },
        ],
        practiceExercise: {
          prompt: 'Parse json_str = \'{"module": "Files", "xp": 25}\' and print the module name.',
          starterCode: `import json\njson_str = '{"module": "Files", "xp": 25}'\ndata = json.loads(json_str)\nprint(data["module"])\n`,
          solutionHint: 'Use json.loads(json_str) to obtain a dictionary.',
        },
        quiz: [
          {
            id: 'py_10_2_q1',
            question: 'Which function converts a Python dictionary into a JSON-formatted string?',
            options: ['json.loads()', 'json.dumps()', 'json.parse()', 'json.read()'],
            correctIndex: 1,
            explanation: 'json.dumps() ("dump string") serializes Python objects to a JSON string.',
          },
          {
            id: 'py_10_2_q2',
            question: 'What Python type does a JSON array [...] become after json.loads()?',
            options: ['tuple', 'set', 'list', 'dict'],
            correctIndex: 2,
            explanation: 'JSON arrays map directly to Python lists.',
          },
          {
            id: 'py_10_2_q3',
            question: 'Which quotes are valid for keys in a JSON string?',
            options: ['Single quotes only', 'Double quotes only', 'Backticks', 'No quotes'],
            correctIndex: 1,
            explanation: 'The JSON specification strictly mandates double quotes.',
          },
        ],
      },
    ],
  },
  {
    id: 'py_mod_11',
    number: 11,
    title: 'Mini Projects',
    summary: 'Combine variables, loops, functions, classes, and error handling into practical end-to-end Python projects.',
    lessons: [
      {
        id: 'py_11_1_gradebook_project',
        title: 'Project 1: Student Gradebook Analyzer',
        level: 'Advanced',
        durationMinutes: 18,
        objectives: [
          'Design a clean multi-student gradebook processor combining dicts, functions, and sorting.',
          'Compute class averages, top performer, and pass rates accurately.',
        ],
        explanation: [
          'This capstone combines Python dictionaries, comprehensions, functions, and formatted f-string reporting to analyze a cohort of student scores cleanly.',
        ],
        concepts: [
          { title: 'Data Aggregation', detail: 'Compute mean, min, max, and pass threshold rates.' },
          { title: 'Clean Separation', detail: 'Keep calculation helpers separate from report printing.' },
        ],
        syntax: 'avg = sum(scores) / len(scores)',
        codeExample: `def analyze_gradebook(records):\n    avg = sum(r["score"] for r in records) / len(records)\n    top = max(records, key=lambda r: r["score"])\n    passed = [r["name"] for r in records if r["score"] >= 70]\n    return {"avg": avg, "top": top, "passed_count": len(passed)}\n\ncohort = [\n    {"name": "Ananya", "score": 94},\n    {"name": "Carlos", "score": 81},\n    {"name": "Mei", "score": 65},\n    {"name": "Devon", "score": 88},\n]\n\nsummary = analyze_gradebook(cohort)\nprint(f"Cohort Average: {summary['avg']:.1f}")\nprint(f"Top Student: {summary['top']['name']} ({summary['top']['score']})")\nprint(f"Passed: {summary['passed_count']}/{len(cohort)}")`,
        expectedOutput: `Cohort Average: 82.0\nTop Student: Ananya (94)\nPassed: 3/4`,
        realWorldApps: [
          'Automated grading dashboards and LMS analytics engines',
          'Sales or KPI summary scripts',
        ],
        commonMistakes: [
          { mistake: 'Dividing by len(records) without checking if records is empty', fix: 'Guard against empty input before dividing.' },
        ],
        practiceExercise: {
          prompt: 'Extend the analyzer to also print the names of students who need a retake (score < 70).',
          starterCode: `cohort = [{"name": "Ananya", "score": 94}, {"name": "Mei", "score": 65}]\nretakes = [r["name"] for r in cohort if r["score"] < 70]\nprint("Retake list:", retakes)\n`,
          solutionHint: 'Filter cohort with a list comprehension checking r["score"] < 70.',
        },
        quiz: [
          {
            id: 'py_11_1_q1',
            question: 'Which built-in function finds the student dict with the highest score?',
            options: ['top()', 'max(records, key=lambda r: r["score"])', 'sort()', 'highest()'],
            correctIndex: 1,
            explanation: 'max() accepts a key= function to compare dictionary records by any field.',
          },
          {
            id: 'py_11_1_q2',
            question: 'What happens if len(records) is 0 when computing sum / len?',
            options: ['Returns 0', 'Raises ZeroDivisionError', 'Returns None', 'Skips automatically'],
            correctIndex: 1,
            explanation: 'Dividing by zero raises ZeroDivisionError unless guarded.',
          },
          {
            id: 'py_11_1_q3',
            question: 'Why keep analyze_gradebook() returning a dict instead of only printing?',
            options: [
              'So the results can be unit-tested and reused by other code',
              'Dictionaries run faster than print()',
              'f-strings require dictionaries',
              'Loops only work on dictionaries',
            ],
            correctIndex: 0,
            explanation: 'Returning structured data decouples computation from presentation.',
          },
        ],
      },
      {
        id: 'py_11_2_task_tracker_project',
        title: 'Project 2: OOP Study Task Tracker',
        level: 'Advanced',
        durationMinutes: 20,
        objectives: [
          'Build an object-oriented TaskBoard that tracks pending and completed coding tasks.',
          'Combine classes, exceptions, and state filtering in a cohesive mini application.',
        ],
        explanation: [
          'In this final Python project, you combine OOP encapsulation, input validation, and formatted reporting into an interactive Study Task Tracker.',
        ],
        concepts: [
          { title: 'Encapsulation', detail: 'TaskBoard manages task creation, completion, and XP tallying.' },
          { title: 'Validation', detail: 'Reject empty titles or unknown task IDs cleanly.' },
        ],
        syntax: 'board.add_task("Practice Loops", xp=25)',
        codeExample: `class Task:\n    def __init__(self, task_id, title, xp=25):\n        self.task_id = task_id\n        self.title = title\n        self.xp = xp\n        self.done = False\n\nclass TaskBoard:\n    def __init__(self):\n        self.tasks = {}\n\n    def add(self, task_id, title, xp=25):\n        if not title.strip():\n            raise ValueError("Task title cannot be empty")\n        self.tasks[task_id] = Task(task_id, title, xp)\n\n    def complete(self, task_id):\n        if task_id not in self.tasks:\n            raise KeyError(f"Unknown task: {task_id}")\n        self.tasks[task_id].done = True\n\n    def total_earned_xp(self):\n        return sum(t.xp for t in self.tasks.values() if t.done)\n\nboard = TaskBoard()\nboard.add(1, "Python Basics", 25)\nboard.add(2, "Build Mini Project", 50)\nboard.complete(1)\nboard.complete(2)\nprint("Earned XP:", board.total_earned_xp())`,
        expectedOutput: `Earned XP: 75`,
        realWorldApps: [
          'Task planners, habit trackers, and educational XP engines',
          'Stateful service layers backing web APIs',
        ],
        commonMistakes: [
          { mistake: 'Allowing duplicate task completion to add XP repeatedly', fix: 'Store boolean done state on each Task and sum earned XP from state.' },
        ],
        practiceExercise: {
          prompt: 'Add a pending_titles() method to TaskBoard that returns titles of tasks where done is False.',
          starterCode: `class Task:\n    def __init__(self, title, done=False):\n        self.title = title\n        self.done = done\n\ntasks = [Task("Functions", True), Task("Files", False)]\npending = [t.title for t in tasks if not t.done]\nprint("Pending:", pending)\n`,
          solutionHint: 'Use a comprehension checking if not t.done.',
        },
        quiz: [
          {
            id: 'py_11_2_q1',
            question: 'Why does TaskBoard store tasks in a dictionary keyed by task_id?',
            options: [
              'To sort tasks alphabetically automatically',
              'For O(1) direct lookup by task_id when completing tasks',
              'Because lists cannot store class instances',
              'To disable error handling',
            ],
            correctIndex: 1,
            explanation: 'Dictionary lookups by key run in constant average time and prevent duplicate IDs.',
          },
          {
            id: 'py_11_2_q2',
            question: 'How does calculating total_earned_xp() from t.done prevent duplicate XP rewards?',
            options: [
              'Completing the same task twice keeps done = True without double-counting',
              'It uses floor division',
              'It deletes completed tasks',
              'It resets XP every call',
            ],
            correctIndex: 0,
            explanation: 'Idempotent state (done = True) ensures re-completing a task does not inflate total XP.',
          },
          {
            id: 'py_11_2_q3',
            question: 'Which exception does TaskBoard.complete() raise for a missing task_id?',
            options: ['ZeroDivisionError', 'KeyError', 'IndentationError', 'ImportError'],
            correctIndex: 1,
            explanation: 'Missing dictionary/record identifiers naturally map to KeyError.',
          },
        ],
      },
    ],
  },
];

let pyOrderCounter = 0;
export const pythonModules: CourseModule[] = pythonModulesRaw.map((mod) => ({
  id: mod.id,
  courseId: 'python',
  number: mod.number,
  title: mod.title,
  summary: mod.summary,
  lessons: mod.lessons.map((lesson) =>
    makePythonLesson({
      ...lesson,
      moduleId: mod.id,
      moduleNumber: mod.number,
      moduleTitle: mod.title,
      orderIndex: pyOrderCounter++,
    })
  ),
}));

export const pythonLessons: Lesson[] = pythonModules.flatMap((m) => m.lessons);

export const pythonCourse: CourseCatalog = {
  id: 'python',
  title: 'Python Programming',
  subtitle: 'Beginner to Applied Engineering',
  description:
    'Master Python from core syntax and data structures to object-oriented architecture, file I/O, and complete mini projects.',
  imageUrl: '/src/assets/images/course_python_track_1794906133529.jpg',
  modules: pythonModules,
  totalLessons: pythonLessons.length,
};
