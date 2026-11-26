import { CourseCatalog, CourseModule, Lesson } from '../types';

function makeJavaLesson(
  partial: Omit<Lesson, 'courseId' | 'orderIndex'> & { orderIndex?: number }
): Lesson {
  return {
    courseId: 'java',
    orderIndex: partial.orderIndex ?? 0,
    ...partial,
  };
}

const javaModulesRaw: Array<{
  id: string;
  number: number;
  title: string;
  summary: string;
  lessons: Omit<Lesson, 'courseId' | 'moduleId' | 'moduleNumber' | 'moduleTitle' | 'orderIndex'>[];
}> = [
  {
    id: 'java_mod_1',
    number: 1,
    title: 'Introduction to Java',
    summary: 'Learn how the JVM executes compiled bytecode and build your first strongly-typed Java class.',
    lessons: [
      {
        id: 'java_1_1_jvm_hello',
        title: 'The JVM, Classes & main() Entry Point',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Understand how javac compiles Java source into platform-independent bytecode for the JVM.',
          'Recognize the anatomy of a public class and public static void main(String[] args).',
          'Print formatted text with System.out.println() and System.out.print().',
        ],
        explanation: [
          'Java is a statically typed, compiled object-oriented language built around "Write Once, Run Anywhere." The Java compiler (javac) translates .java source files into .class bytecode, which the Java Virtual Machine (JVM) executes across operating systems.',
          'Every executable Java application starts inside a class containing a main method with the exact signature public static void main(String[] args).',
        ],
        concepts: [
          { title: 'Bytecode & JVM', detail: 'Code compiles once to .class bytecode and runs on any OS with a JVM.' },
          { title: 'Semicolons (;)', detail: 'Every statement in Java must terminate with a semicolon.' },
          { title: 'Class File Rule', detail: 'A public class named Main must live inside Main.java.' },
        ],
        syntax: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, SkillQuest!");\n    }\n}',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Welcome to SkillQuest Java!");\n        System.out.print("Track: ");\n        System.out.println("Core Java");\n    }\n}`,
        expectedOutput: `Welcome to SkillQuest Java!\nTrack: Core Java`,
        realWorldApps: [
          'High-throughput enterprise backends, banking ledgers, and Spring Boot microservices',
          'Android application logic and distributed stream processing (Kafka / Flink)',
        ],
        commonMistakes: [
          { mistake: 'Omitting the semicolon at the end of System.out.println(...)', fix: 'Add ; at the end of every Java statement.' },
          { mistake: 'Mismatched class name and filename', fix: 'Ensure public class Foo is saved in Foo.java.' },
        ],
        practiceExercise: {
          prompt: 'Write a Main class that prints two lines: your name and your learning goal.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        System.out.println("Student: Alex");\n        System.out.println("Goal: Master Java OOP");\n    }\n}`,
          solutionHint: 'Place two System.out.println(...) calls inside main(String[] args).',
        },
        quiz: [
          {
            id: 'java_1_1_q1',
            question: 'What does javac produce when compiling a .java file?',
            options: ['Python scripts', 'JVM bytecode (.class)', 'HTML markup', 'SQL tables'],
            correctIndex: 1,
            explanation: 'javac compiles Java source files into platform-neutral .class bytecode executed by the JVM.',
          },
          {
            id: 'java_1_1_q2',
            question: 'Which method serves as the entry point of a standalone Java application?',
            options: ['start()', 'run()', 'public static void main(String[] args)', 'init()'],
            correctIndex: 2,
            explanation: 'The JVM looks specifically for public static void main(String[] args).',
          },
          {
            id: 'java_1_1_q3',
            question: 'What is the difference between System.out.print() and System.out.println()?',
            options: [
              'println appends a newline after printing',
              'print only accepts numbers',
              'println skips strings',
              'There is no difference',
            ],
            correctIndex: 0,
            explanation: 'println ("print line") moves the cursor to a new line after outputting the argument.',
          },
        ],
      },
      {
        id: 'java_1_2_comments_blocks',
        title: 'Code Blocks, Comments & Formatting',
        level: 'Beginner',
        durationMinutes: 10,
        objectives: [
          'Group statements cleanly with curly braces { }.',
          'Write single-line (//), multi-line (/* */), and Javadoc (/** */) comments.',
          'Use System.out.printf() for aligned numeric formatting.',
        ],
        explanation: [
          'Unlike Python, Java defines scope and code blocks with curly braces { }. Indentation does not affect compilation, yet clean 4-space indentation keeps nested classes and loops readable.',
          'System.out.printf() brings C-style format specifiers (%s for strings, %d for integers, %.2f for decimals) to console output.',
        ],
        concepts: [
          { title: 'Curly Braces { }', detail: 'Every class, method, and control block is enclosed in matching braces.' },
          { title: 'Comments', detail: '// single-line, /* multi-line */, and /** Javadoc */.' },
          { title: 'printf()', detail: 'Formats text and numbers using %s, %d, %.2f, and %n.' },
        ],
        syntax: 'System.out.printf("Level %d | Score: %.1f%n", 2, 95.5);',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        // Format a student summary row\n        System.out.printf("Course: %s | Credits: %d | Avg: %.1f%%%n", "Java", 4, 92.5);\n    }\n}`,
        expectedOutput: `Course: Java | Credits: 4 | Avg: 92.5%`,
        realWorldApps: [
          'Generating Javadoc API documentation for enterprise libraries',
          'Formatting financial ledgers and CLI diagnostic tables',
        ],
        commonMistakes: [
          { mistake: 'Using printf without %n or \\n when a line break is desired', fix: 'printf does not append a newline automatically; include %n at the end.' },
        ],
        practiceExercise: {
          prompt: 'Use System.out.printf to display an item name and price rounded to 2 decimal places.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        System.out.printf("Item: %s | Price: $%.2f%n", "Java Guide", 24.5);\n    }\n}`,
          solutionHint: 'Use %.2f for two decimal places and %n for a portable newline.',
        },
        quiz: [
          {
            id: 'java_1_2_q1',
            question: 'Which symbol begins a single-line comment in Java?',
            options: ['#', '//', '--', '<!--'],
            correctIndex: 1,
            explanation: 'Java uses // for single-line comments.',
          },
          {
            id: 'java_1_2_q2',
            question: 'What defines a code block boundary in Java?',
            options: ['Indentation only', 'Curly braces { }', 'Colons :', 'Square brackets [ ]'],
            correctIndex: 1,
            explanation: 'Java uses matching curly braces { } to delimit blocks.',
          },
          {
            id: 'java_1_2_q3',
            question: 'Which format specifier outputs a floating-point number with 2 decimals in printf?',
            options: ['%2d', '%.2f', '%s2', '%f.2'],
            correctIndex: 1,
            explanation: '%.2f formats a floating-point value to 2 digits after the decimal point.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_2',
    number: 2,
    title: 'Variables and Data Types',
    summary: 'Declare statically typed primitives, immutable final constants, and reference Strings safely.',
    lessons: [
      {
        id: 'java_2_1_primitives',
        title: 'Primitive Types & Static Typing',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Declare int, double, boolean, and char variables explicitly.',
          'Understand compile-time type safety and constants with final.',
          'Follow Java camelCase naming conventions.',
        ],
        explanation: [
          'Java is statically typed: every variable must declare its type before it is used, and the compiler rejects incompatible assignments before your program ever runs.',
          'The most commonly used primitive types are int (32-bit whole numbers), long (64-bit integers with L suffix), double (64-bit decimals), boolean (true/false), and char (single UTF-16 character in single quotes).',
        ],
        concepts: [
          { title: 'Primitive Types', detail: 'int, long, double, boolean, and char hold raw values directly.' },
          { title: 'final Constants', detail: 'final int MAX_XP = 500; prevents accidental reassignment.' },
          { title: 'camelCase', detail: 'Local variables and fields start lowercase: totalScore, isPassed.' },
        ],
        syntax: 'int lessonsCompleted = 4;\ndouble averageScore = 91.5;\nboolean isActive = true;\nchar grade = \'A\';\nfinal int XP_PER_LEVEL = 500;',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        final int XP_PER_LESSON = 25;\n        int completed = 6;\n        double accuracy = 94.5;\n        char grade = 'A';\n        boolean active = true;\n\n        System.out.println("Total XP: " + (completed * XP_PER_LESSON));\n        System.out.println("Accuracy: " + accuracy + "% | Grade: " + grade + " | Active: " + active);\n    }\n}`,
        expectedOutput: `Total XP: 150\nAccuracy: 94.5% | Grade: A | Active: true`,
        realWorldApps: [
          'Eliminating type-mismatch bugs at compile time in large engineering teams',
          'Modeling precise numeric limits and configuration constants',
        ],
        commonMistakes: [
          { mistake: 'Using double quotes for a char: char g = "A";', fix: 'char literals use single quotes (\'A\'); double quotes create a String.' },
          { mistake: 'Assigning a decimal to an int without casting: int x = 3.5;', fix: 'Use double for decimal values or explicitly cast if truncation is intended.' },
        ],
        practiceExercise: {
          prompt: 'Declare a final constant TAX_RATE = 0.08, a double price = 50.0, and print the total.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        final double TAX_RATE = 0.08;\n        double price = 50.0;\n        double total = price * (1 + TAX_RATE);\n        System.out.println("Total: " + total);\n    }\n}`,
          solutionHint: 'Multiply price by (1 + TAX_RATE) and store in a double.',
        },
        quiz: [
          {
            id: 'java_2_1_q1',
            question: 'Which keyword prevents a Java variable from being reassigned?',
            options: ['const', 'immutable', 'final', 'static'],
            correctIndex: 2,
            explanation: 'final makes a variable constant after its initial assignment.',
          },
          {
            id: 'java_2_1_q2',
            question: 'Which quotes are required for a char literal in Java?',
            options: ['Double quotes ("A")', 'Single quotes (\'A\')', 'Backticks (`A`)', 'No quotes'],
            correctIndex: 1,
            explanation: 'Single quotes denote a single char; double quotes denote a String.',
          },
          {
            id: 'java_2_1_q3',
            question: 'What happens if you write int count = "10"; in Java?',
            options: [
              'Java converts it automatically',
              'Compilation fails with incompatible types error',
              'count becomes 0',
              'It runs and throws later',
            ],
            correctIndex: 1,
            explanation: 'Java enforces static typing at compile time and rejects assigning a String to an int.',
          },
        ],
      },
      {
        id: 'java_2_2_casting_strings',
        title: 'Type Casting & String Fundamentals',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Distinguish widening (implicit) vs narrowing (explicit) numeric casts.',
          'Work with String as a reference type and parse numbers with Integer.parseInt().',
        ],
        explanation: [
          'Converting a smaller numeric type into a larger one (int to double) happens automatically without data loss. Converting a larger type into a smaller one (double to int) requires an explicit cast like (int) value because fractional precision is truncated.',
          'Unlike primitives, String is an immutable object class offering useful methods such as .length(), .toUpperCase(), and .equals().',
        ],
        concepts: [
          { title: 'Narrowing Cast', detail: '(int) 9.8 truncates to 9.' },
          { title: 'Parsing Strings', detail: 'Integer.parseInt("42") converts numeric text into an int.' },
          { title: 'Integer Division Pitfall', detail: '5 / 2 evaluates to 2; cast (double) 5 / 2 to get 2.5.' },
        ],
        syntax: 'int truncated = (int) 9.9;\nint parsed = Integer.parseInt("125");',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        int earned = 17;\n        int total = 20;\n        double ratio = (double) earned / total * 100;\n        int roundedDown = (int) ratio;\n\n        String track = "Java Core";\n        System.out.println("Percentage: " + ratio + "%");\n        System.out.println("Whole %: " + roundedDown + "% | Length: " + track.length());\n    }\n}`,
        expectedOutput: `Percentage: 85.0%\nWhole %: 85% | Length: 9`,
        realWorldApps: [
          'Preventing silent integer truncation in percentage calculations',
          'Parsing environment variables and HTTP query strings into numbers',
        ],
        commonMistakes: [
          { mistake: 'Computing double pct = 3 / 4; and expecting 0.75', fix: '3 / 4 performs integer division first (yielding 0); cast one operand: (double) 3 / 4.' },
        ],
        practiceExercise: {
          prompt: 'Parse "25" and "15" using Integer.parseInt and print their sum.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        int a = Integer.parseInt("25");\n        int b = Integer.parseInt("15");\n        System.out.println("Sum: " + (a + b));\n    }\n}`,
          solutionHint: 'Wrap a + b in parentheses when concatenating with a String.',
        },
        quiz: [
          {
            id: 'java_2_2_q1',
            question: 'What does 7 / 2 evaluate to in Java?',
            options: ['3.5', '3', '4', 'Compilation error'],
            correctIndex: 1,
            explanation: 'Dividing two ints in Java performs integer division and discards the remainder, returning 3.',
          },
          {
            id: 'java_2_2_q2',
            question: 'Which method converts "300" into an int?',
            options: ['int("300")', 'Integer.parseInt("300")', 'String.toInt("300")', '(int) "300"'],
            correctIndex: 1,
            explanation: 'Integer.parseInt() parses a numeric String into a primitive int.',
          },
          {
            id: 'java_2_2_q3',
            question: 'What is the value of (int) 8.95 in Java?',
            options: ['9', '8', '8.95', 'Compilation error'],
            correctIndex: 1,
            explanation: 'Narrowing casts from double to int truncate toward zero.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_3',
    number: 3,
    title: 'Operators',
    summary: 'Apply arithmetic, increment/decrement, relational, and short-circuit logical operators.',
    lessons: [
      {
        id: 'java_3_1_arithmetic_unary',
        title: 'Arithmetic, Modulo & Increment Operators',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Use +, -, *, /, and % accurately on integer and floating-point types.',
          'Understand prefix (++x) vs postfix (x++) increment behavior.',
        ],
        explanation: [
          'Java shares familiar arithmetic operators plus the unary increment (++) and decrement (--) operators. When used standalone (e.g. count++;), prefix and postfix behave identically; inside expressions, ++x increments before evaluating while x++ evaluates before incrementing.',
        ],
        concepts: [
          { title: 'Compound Assignment', detail: 'xp += 25; adds 25 and reassigns xp.' },
          { title: 'Postfix vs Prefix', detail: 'x++ returns old value then increments; ++x increments first.' },
        ],
        syntax: 'int xp = 100;\nxp += 25;\nint rem = xp % 60;',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        int streak = 5;\n        streak++;\n        int xp = 120;\n        xp += 25;\n        System.out.println("Streak: " + streak + ", XP: " + xp);\n        System.out.println("Remainder mod 50: " + (xp % 50));\n    }\n}`,
        expectedOutput: `Streak: 6, XP: 145\nRemainder mod 50: 45`,
        realWorldApps: [
          'Loop counters, pagination math, and hash bucket indexing',
        ],
        commonMistakes: [
          { mistake: 'Using ** for exponentiation in Java', fix: 'Java does not have **; use Math.pow(base, exp) instead.' },
        ],
        practiceExercise: {
          prompt: 'Compute 2 to the power of 5 using Math.pow(2, 5) cast to int.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        int result = (int) Math.pow(2, 5);\n        System.out.println(result);\n    }\n}`,
          solutionHint: 'Math.pow returns a double, so cast with (int).',
        },
        quiz: [
          {
            id: 'java_3_1_q1',
            question: 'How do you compute exponents in Java?',
            options: ['2 ** 3', '2 ^ 3', 'Math.pow(2, 3)', 'pow[2, 3]'],
            correctIndex: 2,
            explanation: 'Java uses Math.pow(base, exponent); ^ is bitwise XOR.',
          },
          {
            id: 'java_3_1_q2',
            question: 'If int x = 5; int y = ++x;, what are x and y?',
            options: ['x=5, y=5', 'x=6, y=5', 'x=6, y=6', 'x=5, y=6'],
            correctIndex: 2,
            explanation: 'Prefix ++x increments x to 6 first, then assigns 6 to y.',
          },
          {
            id: 'java_3_1_q3',
            question: 'What does 23 % 5 evaluate to?',
            options: ['4', '3', '5', '2'],
            correctIndex: 1,
            explanation: '23 divided by 5 leaves remainder 3.',
          },
        ],
      },
      {
        id: 'java_3_2_logical_relational',
        title: 'Relational & Short-Circuit Logical Operators',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Combine boolean checks with && (AND), || (OR), and ! (NOT).',
          'Compare Strings properly using .equals() instead of ==.',
        ],
        explanation: [
          'Java uses &&, ||, and ! for boolean logic. Both && and || short-circuit: if the left side already determines the result, the right side is not evaluated—protecting against null pointer errors.',
          'Crucially, never compare String contents with == (which compares memory references); always call str1.equals(str2).',
        ],
        concepts: [
          { title: 'Short-Circuiting', detail: 'str != null && str.length() > 0 safely avoids NullPointerException.' },
          { title: 'String Equality', detail: '"java".equals(track) compares actual character contents.' },
        ],
        syntax: 'boolean valid = (score >= 70) && track.equals("java");',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        String track = new String("Java");\n        int score = 88;\n        boolean passed = score >= 70 && track.equals("Java");\n        System.out.println("Passed Java check: " + passed);\n        System.out.println("Negated: " + !passed);\n    }\n}`,
        expectedOutput: `Passed Java check: true\nNegated: false`,
        realWorldApps: [
          'Null-safe validation guards in backend services',
          'Role-based access checks combining multiple boolean predicates',
        ],
        commonMistakes: [
          { mistake: 'Comparing Strings with ==', fix: 'Use .equals() or .equalsIgnoreCase() to compare String values.' },
        ],
        practiceExercise: {
          prompt: 'Check if name is non-null and has length > 2 using short-circuit &&.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        String name = "Maya";\n        boolean ok = name != null && name.length() > 2;\n        System.out.println(ok);\n    }\n}`,
          solutionHint: 'Put name != null on the left side of &&.',
        },
        quiz: [
          {
            id: 'java_3_2_q1',
            question: 'How should two String values be compared for equal text in Java?',
            options: ['s1 == s2', 's1.equals(s2)', 's1 === s2', 's1.same(s2)'],
            correctIndex: 1,
            explanation: '.equals() compares character sequences rather than object references.',
          },
          {
            id: 'java_3_2_q2',
            question: 'In (a != null && a.length() > 0), what happens if a is null?',
            options: [
              'NullPointerException is thrown',
              'Short-circuiting skips a.length() and evaluates to false',
              'It evaluates to true',
              'Compilation fails',
            ],
            correctIndex: 1,
            explanation: 'Because the left side of && is false, Java never evaluates the right side.',
          },
          {
            id: 'java_3_2_q3',
            question: 'Which operator represents logical OR in Java?',
            options: ['or', '||', '|&', '//'],
            correctIndex: 1,
            explanation: '|| is Java’s short-circuit logical OR operator.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_4',
    number: 4,
    title: 'Conditional Statements',
    summary: 'Control execution flow with if / else if / else, switch statements, and modern switch expressions.',
    lessons: [
      {
        id: 'java_4_1_if_else',
        title: 'Decision Making with if, else if, and Ternary ?:',
        level: 'Beginner',
        durationMinutes: 12,
        objectives: [
          'Write parenthesized boolean conditions in if / else if / else blocks.',
          'Use the ternary operator (condition ? a : b) for concise assignments.',
        ],
        explanation: [
          'Java requires parentheses around every if condition and strictly requires a boolean expression (integers like 1 or 0 cannot be used directly as booleans).',
        ],
        concepts: [
          { title: 'Strict Boolean Condition', detail: 'if (count > 0) is valid; if (count) does not compile in Java.' },
          { title: 'Ternary Operator', detail: 'String status = score >= 70 ? "Pass" : "Retry";' },
        ],
        syntax: 'if (score >= 90) {\n    grade = "A";\n} else if (score >= 70) {\n    grade = "B";\n} else {\n    grade = "C";\n}',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        int xp = 420;\n        String tier;\n        if (xp >= 1000) {\n            tier = "Gold";\n        } else if (xp >= 400) {\n            tier = "Silver";\n        } else {\n            tier = "Bronze";\n        }\n        String badge = xp >= 400 ? "Eligible" : "Locked";\n        System.out.println("Tier: " + tier + " | Badge: " + badge);\n    }\n}`,
        expectedOutput: `Tier: Silver | Badge: Eligible`,
        realWorldApps: [
          'Tiered billing logic, discount eligibility, and validation rules',
        ],
        commonMistakes: [
          { mistake: 'Writing if (x = 5) instead of if (x == 5)', fix: 'Use == for equality comparison.' },
        ],
        practiceExercise: {
          prompt: 'Use a ternary expression to print "Even" if num = 14 is divisible by 2, else "Odd".',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        int num = 14;\n        System.out.println(num % 2 == 0 ? "Even" : "Odd");\n    }\n}`,
          solutionHint: 'Check num % 2 == 0 before the ? operator.',
        },
        quiz: [
          {
            id: 'java_4_1_q1',
            question: 'Does if (1) compile in Java?',
            options: ['Yes, 1 is truthy', 'No, condition must be a boolean', 'Yes, inside main()', 'Only with final'],
            correctIndex: 1,
            explanation: 'Java requires an explicit boolean expression inside if (...).',
          },
          {
            id: 'java_4_1_q2',
            question: 'What is the output of: int x = 8; System.out.println(x > 10 ? "High" : "Low");?',
            options: ['High', 'Low', '8', 'false'],
            correctIndex: 1,
            explanation: 'Since 8 > 10 is false, the ternary evaluates to "Low".',
          },
          {
            id: 'java_4_1_q3',
            question: 'How is "else if" written in Java?',
            options: ['elif', 'elseif', 'else if', 'otherwise'],
            correctIndex: 2,
            explanation: 'Java uses two separate keywords: else if.',
          },
        ],
      },
      {
        id: 'java_4_2_switch',
        title: 'Multi-Way Branching with switch',
        level: 'Beginner',
        durationMinutes: 13,
        objectives: [
          'Dispatch discrete cases cleanly using switch and break.',
          'Use modern Java arrow switch expressions (->) with zero fall-through.',
        ],
        explanation: [
          'When branching on a single discrete variable (like a day code, menu command, or enum), switch is cleaner than a long else-if chain. Modern Java (14+) supports arrow syntax (case "A" -> ...) which eliminates accidental fall-through bugs.',
        ],
        concepts: [
          { title: 'Classic switch + break', detail: 'Without break, execution falls through into the next case.' },
          { title: 'Arrow switch Expression', detail: 'case 1 -> "Beginner"; returns a value cleanly without break.' },
        ],
        syntax: 'String label = switch (level) {\n    case 1 -> "Beginner";\n    case 2 -> "Intermediate";\n    default -> "Advanced";\n};',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        int level = 2;\n        String difficulty = switch (level) {\n            case 1 -> "Beginner";\n            case 2 -> "Intermediate";\n            case 3 -> "Advanced";\n            default -> "Custom";\n        };\n        System.out.println("Selected: " + difficulty);\n    }\n}`,
        expectedOutput: `Selected: Intermediate`,
        realWorldApps: [
          'Command routers, HTTP status code handlers, and state machines',
        ],
        commonMistakes: [
          { mistake: 'Forgetting break in a classic colon-style switch (case 1: ...)', fix: 'Include break; or use modern arrow syntax (->).' },
        ],
        practiceExercise: {
          prompt: 'Write a switch expression mapping grade \'A\' -> "Excellent", \'B\' -> "Good", default -> "Keep Practicing".',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        char grade = 'A';\n        String msg = switch (grade) {\n            case 'A' -> "Excellent";\n            case 'B' -> "Good";\n            default -> "Keep Practicing";\n        };\n        System.out.println(msg);\n    }\n}`,
          solutionHint: 'Include a default branch so the switch expression covers all char values.',
        },
        quiz: [
          {
            id: 'java_4_2_q1',
            question: 'What happens in a classic switch (case 1:) if break is omitted?',
            options: [
              'Compilation fails',
              'Execution falls through into the subsequent case',
              'It exits the method',
              'It throws an exception',
            ],
            correctIndex: 1,
            explanation: 'Classic colon-style cases fall through unless terminated with break or return.',
          },
          {
            id: 'java_4_2_q2',
            question: 'Which advantage does modern arrow switch syntax (case 1 -> ...) provide?',
            options: [
              'No fall-through and can yield a value directly',
              'Runs without a JVM',
              'Allows floating-point cases',
              'Eliminates default branches',
            ],
            correctIndex: 0,
            explanation: 'Arrow cases never fall through and work cleanly as value-returning expressions.',
          },
          {
            id: 'java_4_2_q3',
            question: 'Which branch handles unmatched values in a switch?',
            options: ['else', 'fallback', 'default', 'other'],
            correctIndex: 2,
            explanation: 'default catches any value not matched by explicit cases.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_5',
    number: 5,
    title: 'Loops',
    summary: 'Repeat actions efficiently using for, enhanced for-each, while, and do-while loops.',
    lessons: [
      {
        id: 'java_5_1_for_loops',
        title: 'Standard for & Enhanced for-each Loops',
        level: 'Beginner',
        durationMinutes: 14,
        objectives: [
          'Write counter-controlled for (init; condition; update) loops.',
          'Iterate cleanly over arrays and collections with enhanced for (Type item : collection).',
        ],
        explanation: [
          'Java’s standard for loop puts initialization, continuation check, and counter update in one concise header. When you simply want every element without needing an index, the enhanced for-each loop prevents off-by-one errors.',
        ],
        concepts: [
          { title: '3-Part for Header', detail: 'for (int i = 0; i < n; i++) runs while condition holds.' },
          { title: 'Enhanced for-each', detail: 'for (String topic : topics) iterates every element cleanly.' },
        ],
        syntax: 'for (int i = 1; i <= 5; i++) {\n    System.out.println(i);\n}',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        int sum = 0;\n        for (int i = 1; i <= 5; i++) {\n            sum += i;\n        }\n        System.out.println("Sum 1..5: " + sum);\n\n        String[] tracks = {"Basics", "OOP", "Collections"};\n        for (String t : tracks) {\n            System.out.println("Module: " + t);\n        }\n    }\n}`,
        expectedOutput: `Sum 1..5: 15\nModule: Basics\nModule: OOP\nModule: Collections`,
        realWorldApps: [
          'Aggregating financial transactions and scanning arrays',
        ],
        commonMistakes: [
          { mistake: 'Writing i <= arr.length instead of i < arr.length', fix: 'Valid array indices run from 0 to arr.length - 1.' },
        ],
        practiceExercise: {
          prompt: 'Use a for loop to print the first 5 multiples of 3 (3, 6, 9, 12, 15).',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 5; i++) {\n            System.out.println(i * 3);\n        }\n    }\n}`,
          solutionHint: 'Loop i from 1 to 5 inclusive and print i * 3.',
        },
        quiz: [
          {
            id: 'java_5_1_q1',
            question: 'How many iterations does for (int i = 0; i < 4; i++) perform?',
            options: ['3', '4', '5', '0'],
            correctIndex: 1,
            explanation: 'i takes values 0, 1, 2, 3 — four iterations.',
          },
          {
            id: 'java_5_1_q2',
            question: 'Which loop syntax iterates directly over every element of int[] nums?',
            options: ['for (int n in nums)', 'for (int n : nums)', 'foreach (nums as n)', 'for (nums -> n)'],
            correctIndex: 1,
            explanation: 'Java’s enhanced for-each uses a colon (:).',
          },
          {
            id: 'java_5_1_q3',
            question: 'What happens if you access arr[arr.length]?',
            options: ['Returns last element', 'Returns 0', 'Throws ArrayIndexOutOfBoundsException', 'Wraps to index 0'],
            correctIndex: 2,
            explanation: 'The last valid index is arr.length - 1.',
          },
        ],
      },
      {
        id: 'java_5_2_while_dowhile',
        title: 'while, do-while, break & continue',
        level: 'Beginner',
        durationMinutes: 13,
        objectives: [
          'Differentiate pre-test while from post-test do-while loops.',
          'Control iteration cleanly with break and continue.',
        ],
        explanation: [
          'A while loop evaluates its condition before entering the body. A do-while loop runs the body at least once before checking the condition at the bottom—useful for menu prompts or retry-at-least-once logic.',
        ],
        concepts: [
          { title: 'while', detail: '0 or more executions depending on initial condition.' },
          { title: 'do-while', detail: 'Always executes at least 1 time; ends with a semicolon ;.' },
        ],
        syntax: 'do {\n    attempts++;\n} while (attempts < 3);',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        int n = 1;\n        while (n <= 8) {\n            if (n == 4) {\n                n *= 2;\n                continue;\n            }\n            System.out.println("Step: " + n);\n            n *= 2;\n        }\n    }\n}`,
        expectedOutput: `Step: 1\nStep: 2\nStep: 8`,
        realWorldApps: [
          'Polling retry queues and interactive console menus',
        ],
        commonMistakes: [
          { mistake: 'Using continue in a while loop before updating the loop counter', fix: 'Always update the counter before continue to avoid an infinite loop.' },
        ],
        practiceExercise: {
          prompt: 'Use a while loop starting at count = 3 down to 1, printing each value.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        int count = 3;\n        while (count >= 1) {\n            System.out.println(count);\n            count--;\n        }\n    }\n}`,
          solutionHint: 'Decrement count-- inside the while body.',
        },
        quiz: [
          {
            id: 'java_5_2_q1',
            question: 'What guarantees at least one execution of the loop body?',
            options: ['for loop', 'while loop', 'do-while loop', 'continue'],
            correctIndex: 2,
            explanation: 'do-while checks its condition after executing the body.',
          },
          {
            id: 'java_5_2_q2',
            question: 'What punctuation must follow the condition of a do-while loop?',
            options: ['Colon :', 'Semicolon ;', 'Comma ,', 'Nothing'],
            correctIndex: 1,
            explanation: 'do { ... } while (cond); ends with a semicolon.',
          },
          {
            id: 'java_5_2_q3',
            question: 'What does break do inside a loop?',
            options: ['Skips one iteration', 'Exits the loop immediately', 'Restarts main()', 'Pauses for 1 second'],
            correctIndex: 1,
            explanation: 'break terminates the innermost loop immediately.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_6',
    number: 6,
    title: 'Arrays and Strings',
    summary: 'Work with fixed-length arrays, multidimensional grids, String methods, and StringBuilder.',
    lessons: [
      {
        id: 'java_6_1_arrays',
        title: 'Fixed Arrays & Arrays Utilities',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Initialize single- and two-dimensional arrays.',
          'Sort and format arrays using java.util.Arrays.',
        ],
        explanation: [
          'A Java array is a fixed-size, contiguous container holding elements of a single type. Unlike Python lists, an array’s length cannot grow after creation (use ArrayList when dynamic resizing is needed).',
        ],
        concepts: [
          { title: 'Zero-Indexed Length', detail: 'scores.length is a field (no parentheses), unlike String.length().' },
          { title: 'Arrays.toString()', detail: 'Formats array contents readably instead of printing a memory hash.' },
        ],
        syntax: 'int[] scores = {85, 92, 78};\nArrays.sort(scores);',
        codeExample: `import java.util.Arrays;\n\npublic class Main {\n    public static void main(String[] args) {\n        int[] scores = {88, 72, 95, 81};\n        Arrays.sort(scores);\n        System.out.println("Sorted: " + Arrays.toString(scores));\n        System.out.println("Highest: " + scores[scores.length - 1]);\n    }\n}`,
        expectedOutput: `Sorted: [72, 81, 88, 95]\nHighest: 95`,
        realWorldApps: [
          'High-performance numeric buffers, matrices, and lookup tables',
        ],
        commonMistakes: [
          { mistake: 'Calling scores.length() with parentheses', fix: 'Arrays use .length (property); Strings use .length() (method).' },
        ],
        practiceExercise: {
          prompt: 'Create an int[] array of 4 numbers, compute their sum with a loop, and print the average.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        int[] nums = {10, 20, 30, 40};\n        int sum = 0;\n        for (int n : nums) sum += n;\n        System.out.println("Avg: " + ((double) sum / nums.length));\n    }\n}`,
          solutionHint: 'Cast sum to (double) before dividing by nums.length.',
        },
        quiz: [
          {
            id: 'java_6_1_q1',
            question: 'Can a standard Java int[] array change its length after creation?',
            options: ['Yes, with .append()', 'No, Java arrays have fixed length', 'Only if declared final', 'Yes, with +='],
            correctIndex: 1,
            explanation: 'Standard Java arrays are fixed-size; use ArrayList for dynamic sizing.',
          },
          {
            id: 'java_6_1_q2',
            question: 'How do you read the size of an array arr?',
            options: ['arr.size()', 'arr.length()', 'arr.length', 'len(arr)'],
            correctIndex: 2,
            explanation: 'Arrays expose a .length field without parentheses.',
          },
          {
            id: 'java_6_1_q3',
            question: 'What happens if you print an array directly with System.out.println(scores)?',
            options: [
              'Prints all elements comma-separated',
              'Prints type and hash code (e.g. [I@1b6d3586)',
              'Throws an error',
              'Prints nothing',
            ],
            correctIndex: 1,
            explanation: 'Use Arrays.toString(scores) to display array contents clearly.',
          },
        ],
      },
      {
        id: 'java_6_2_strings_builder',
        title: 'String Immutability & StringBuilder',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Use essential String methods: substring, indexOf, trim, split, and replace.',
          'Assemble strings efficiently inside loops using StringBuilder.',
        ],
        explanation: [
          'Java Strings are immutable: every concatenation (+) creates a brand-new String object in memory. Inside loops, repeatedly concatenating with + wastes memory, whereas StringBuilder mutates an internal buffer in linear time.',
        ],
        concepts: [
          { title: 'Immutability', detail: 'text.toUpperCase() returns a new String without modifying text.' },
          { title: 'StringBuilder', detail: 'sb.append(...) builds dynamic strings efficiently.' },
        ],
        syntax: 'StringBuilder sb = new StringBuilder();\nsb.append("Skill").append("Quest");',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        String raw = "  python,java,sql  ";\n        String[] items = raw.trim().toUpperCase().split(",");\n\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < items.length; i++) {\n            if (i > 0) sb.append(" | ");\n            sb.append(items[i]);\n        }\n        System.out.println(sb.toString());\n    }\n}`,
        expectedOutput: `PYTHON | JAVA | SQL`,
        realWorldApps: [
          'CSV/SQL query builders and log formatters',
          'Normalizing user search input and delimited exports',
        ],
        commonMistakes: [
          { mistake: 'Concatenating Strings with += inside a 10,000-iteration loop', fix: 'Use StringBuilder for O(n) string assembly.' },
        ],
        practiceExercise: {
          prompt: 'Reverse the string "Java" using new StringBuilder("Java").reverse().toString().',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        String reversed = new StringBuilder("Java").reverse().toString();\n        System.out.println(reversed);\n    }\n}`,
          solutionHint: 'StringBuilder has a built-in .reverse() method.',
        },
        quiz: [
          {
            id: 'java_6_2_q1',
            question: 'Why are Java Strings described as immutable?',
            options: [
              'They cannot contain numbers',
              'Once created, their character sequence cannot be modified in-place',
              'They cannot be passed to methods',
              'They vanish after one print',
            ],
            correctIndex: 1,
            explanation: 'Every String transformation creates and returns a new String object.',
          },
          {
            id: 'java_6_2_q2',
            question: 'Which class should be used to build strings inside a large loop?',
            options: ['StringPool', 'StringBuilder', 'CharArrayList', 'TextWriter'],
            correctIndex: 1,
            explanation: 'StringBuilder provides a mutable buffer avoiding repeated object allocations.',
          },
          {
            id: 'java_6_2_q3',
            question: 'What does "  hi  ".trim() return?',
            options: ['"hi"', '"  hi"', '"hi  "', '"h i"'],
            correctIndex: 0,
            explanation: 'trim() strips leading and trailing whitespace.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_7',
    number: 7,
    title: 'Methods',
    summary: 'Structure reusable behavior with typed method signatures, overloading, and recursion.',
    lessons: [
      {
        id: 'java_7_1_methods_overloading',
        title: 'Method Signatures, Return Types & Overloading',
        level: 'Intermediate',
        durationMinutes: 15,
        objectives: [
          'Declare typed parameters and return values (or void) on methods.',
          'Overload methods by varying parameter count or parameter types.',
        ],
        explanation: [
          'Every Java method explicitly states its return type (such as int, String, or void when returning nothing) and the exact type of every parameter.',
          'Method overloading lets two methods share the same name as long as their parameter lists differ—allowing clean APIs like calculateXp(int lessons) and calculateXp(int lessons, int bonus).',
        ],
        concepts: [
          { title: 'Method Signature', detail: 'Method name + parameter type list uniquely identifies a method.' },
          { title: 'Overloading', detail: 'Compile-time polymorphism based on different parameter types or counts.' },
        ],
        syntax: 'static int addXp(int base, int bonus) {\n    return base + bonus;\n}',
        codeExample: `public class Main {\n    static int earnXp(int lessons) {\n        return lessons * 25;\n    }\n\n    static int earnXp(int lessons, int quizzes) {\n        return lessons * 25 + quizzes * 15;\n    }\n\n    public static void main(String[] args) {\n        System.out.println("Lessons only: " + earnXp(3));\n        System.out.println("Lessons + Quizzes: " + earnXp(3, 2));\n    }\n}`,
        expectedOutput: `Lessons only: 75\nLessons + Quizzes: 105`,
        realWorldApps: [
          'Clean overloaded service constructors and utility APIs (like Math.max)',
        ],
        commonMistakes: [
          { mistake: 'Trying to overload two methods that differ ONLY by return type', fix: 'Overloaded methods must differ in their parameter lists.' },
        ],
        practiceExercise: {
          prompt: 'Write an overloaded greet method: greet(String name) and greet(String name, String course).',
          starterCode: `public class Main {\n    static void greet(String name) {\n        System.out.println("Hello, " + name);\n    }\n    static void greet(String name, String course) {\n        System.out.println("Hello, " + name + " - Welcome to " + course);\n    }\n    public static void main(String[] args) {\n        greet("Liam");\n        greet("Liam", "Java");\n    }\n}`,
          solutionHint: 'Give both methods void return type and different parameter counts.',
        },
        quiz: [
          {
            id: 'java_7_1_q1',
            question: 'What makes two overloaded methods valid in the same Java class?',
            options: [
              'Different return types only',
              'Different parameter types or number of parameters',
              'Different variable names inside the body',
              'One must be private',
            ],
            correctIndex: 1,
            explanation: 'Java resolves overloaded methods by their parameter list signature.',
          },
          {
            id: 'java_7_1_q2',
            question: 'Which return type indicates a method returns no value?',
            options: ['null', 'None', 'void', 'empty'],
            correctIndex: 2,
            explanation: 'void specifies that a method performs an action without returning a value.',
          },
          {
            id: 'java_7_1_q3',
            question: 'How does Java pass primitive arguments into a method?',
            options: ['Pass-by-value (copies the value)', 'Pass-by-pointer', 'Global mutation', 'Lazy reference'],
            correctIndex: 0,
            explanation: 'Java always passes arguments by value (copying primitives or copying object references).',
          },
        ],
      },
      {
        id: 'java_7_2_recursion',
        title: 'Recursion & Base Cases',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Decompose problems into a base case and a smaller recursive step.',
          'Prevent StackOverflowError by guaranteeing progress toward the base case.',
        ],
        explanation: [
          'Recursion occurs when a method calls itself on a smaller subproblem until reaching a base case that returns directly without further calls. Tree traversals, binary search, and factorial/Fibonacci calculations express naturally with recursion.',
        ],
        concepts: [
          { title: 'Base Case', detail: 'Stopping condition that terminates recursive calls.' },
          { title: 'Call Stack', detail: 'Each recursive call adds a stack frame until the base case unwinds.' },
        ],
        syntax: 'static int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}',
        codeExample: `public class Main {\n    static int factorial(int n) {\n        if (n <= 1) return 1;\n        return n * factorial(n - 1);\n    }\n\n    public static void main(String[] args) {\n        System.out.println("5! = " + factorial(5));\n    }\n}`,
        expectedOutput: `5! = 120`,
        realWorldApps: [
          'Directory tree scanning, JSON/XML AST traversal, and divide-and-conquer algorithms',
        ],
        commonMistakes: [
          { mistake: 'Omitting or never reaching the base case', fix: 'Always verify the base case triggers on every valid input, otherwise StackOverflowError occurs.' },
        ],
        practiceExercise: {
          prompt: 'Write a recursive sumTo(int n) method returning 1 + 2 + ... + n.',
          starterCode: `public class Main {\n    static int sumTo(int n) {\n        if (n <= 0) return 0;\n        return n + sumTo(n - 1);\n    }\n    public static void main(String[] args) {\n        System.out.println(sumTo(6));\n    }\n}`,
          solutionHint: 'Base case: if (n <= 0) return 0; recursive step: return n + sumTo(n - 1);.',
        },
        quiz: [
          {
            id: 'java_7_2_q1',
            question: 'What exception occurs if a recursive method lacks a reachable base case?',
            options: ['NullPointerException', 'StackOverflowError', 'IndexOutOfBoundsException', 'ArithmeticException'],
            correctIndex: 1,
            explanation: 'Infinite recursion exhausts the JVM call stack and throws StackOverflowError.',
          },
          {
            id: 'java_7_2_q2',
            question: 'What is the role of the base case in recursion?',
            options: [
              'To speed up printing',
              'To stop further recursive calls and return a direct answer',
              'To allocate arrays',
              'To overload the method',
            ],
            correctIndex: 1,
            explanation: 'The base case terminates recursion so the call stack can unwind.',
          },
          {
            id: 'java_7_2_q3',
            question: 'What does factorial(4) return?',
            options: ['12', '16', '24', '10'],
            correctIndex: 2,
            explanation: '4 * 3 * 2 * 1 = 24.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_8',
    number: 8,
    title: 'Object-Oriented Programming',
    summary: 'Design encapsulated Java classes with private fields, constructors, getters/setters, and static members.',
    lessons: [
      {
        id: 'java_8_1_classes_encapsulation',
        title: 'Classes, Constructors & Encapsulation',
        level: 'Intermediate',
        durationMinutes: 16,
        objectives: [
          'Protect internal state using private fields and controlled public methods.',
          'Initialize objects cleanly with constructors and the this keyword.',
        ],
        explanation: [
          'Encapsulation hides internal implementation details behind private fields and exposes safe, validated public methods. Using the this keyword distinguishes instance fields from constructor parameters of the same name.',
        ],
        concepts: [
          { title: 'Access Modifiers', detail: 'private restricts access to the declaring class; public exposes the API.' },
          { title: 'this Keyword', detail: 'this.name = name; assigns the parameter to the instance field.' },
        ],
        syntax: 'public class Student {\n    private int xp;\n    public void addXp(int delta) { if (delta > 0) this.xp += delta; }\n}',
        codeExample: `class Student {\n    private final String name;\n    private int xp;\n\n    public Student(String name) {\n        this.name = name;\n        this.xp = 0;\n    }\n\n    public void addXp(int delta) {\n        if (delta > 0) this.xp += delta;\n    }\n\n    public int getXp() { return xp; }\n    public String getName() { return name; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Student s = new Student("Nia");\n        s.addXp(25);\n        s.addXp(-50); // Ignored safely\n        System.out.println(s.getName() + ": " + s.getXp() + " XP");\n    }\n}`,
        expectedOutput: `Nia: 25 XP`,
        realWorldApps: [
          'Domain-driven entities protecting invariants in enterprise systems',
        ],
        commonMistakes: [
          { mistake: 'Making all fields public so external code can corrupt invariants', fix: 'Keep fields private and validate mutations inside methods.' },
        ],
        practiceExercise: {
          prompt: 'Create a BankAccount class with private balance and a deposit(double amount) method ignoring negative amounts.',
          starterCode: `class BankAccount {\n    private double balance;\n    public void deposit(double amount) {\n        if (amount > 0) balance += amount;\n    }\n    public double getBalance() { return balance; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        BankAccount acc = new BankAccount();\n        acc.deposit(100);\n        System.out.println(acc.getBalance());\n    }\n}`,
          solutionHint: 'Guard balance += amount with if (amount > 0).',
        },
        quiz: [
          {
            id: 'java_8_1_q1',
            question: 'Which access modifier restricts a field so only methods inside the same class can access it?',
            options: ['public', 'protected', 'private', 'static'],
            correctIndex: 2,
            explanation: 'private encapsulates data strictly within the defining class.',
          },
          {
            id: 'java_8_1_q2',
            question: 'What is the purpose of a constructor in Java?',
            options: [
              'To destroy unused objects',
              'To initialize a newly created object instance',
              'To import packages',
              'To override static methods',
            ],
            correctIndex: 1,
            explanation: 'Constructors run when new ClassName(...) creates an object.',
          },
          {
            id: 'java_8_1_q3',
            question: 'When is the this keyword commonly needed inside a constructor?',
            options: [
              'When a parameter has the same name as an instance field',
              'Only inside static methods',
              'To exit a loop',
              'To cast integers',
            ],
            correctIndex: 0,
            explanation: 'this.field disambiguates the instance field from a shadowing local parameter.',
          },
        ],
      },
      {
        id: 'java_8_2_static_tostring',
        title: 'static Members & Object.toString()',
        level: 'Intermediate',
        durationMinutes: 14,
        objectives: [
          'Distinguish class-level static fields/methods from instance members.',
          'Override toString() for clean debug and print output.',
        ],
        explanation: [
          'A static field or method belongs to the class itself rather than any individual object instance—ideal for shared counters or stateless helpers like Math.abs().',
        ],
        concepts: [
          { title: 'static Field', detail: 'Shared across every instance of the class.' },
          { title: '@Override toString()', detail: 'Called automatically when passing an object to println().' },
        ],
        syntax: '@Override\npublic String toString() {\n    return "Course(" + title + ")";\n}',
        codeExample: `class Badge {\n    private static int totalIssued = 0;\n    private final String title;\n\n    public Badge(String title) {\n        this.title = title;\n        totalIssued++;\n    }\n\n    public static int getTotalIssued() { return totalIssued; }\n\n    @Override\n    public String toString() {\n        return "Badge[" + title + "]";\n    }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Badge b1 = new Badge("First Step");\n        Badge b2 = new Badge("Java Explorer");\n        System.out.println(b1 + " & " + b2);\n        System.out.println("Total issued: " + Badge.getTotalIssued());\n    }\n}`,
        expectedOutput: `Badge[First Step] & Badge[Java Explorer]\nTotal issued: 2`,
        realWorldApps: [
          'Factory methods, shared configuration constants, and clean entity logging',
        ],
        commonMistakes: [
          { mistake: 'Referencing an instance field directly from a static method', fix: 'static methods have no this reference; pass an instance or access only static fields.' },
        ],
        practiceExercise: {
          prompt: 'Override toString() on a Point(int x, int y) class to return "(x, y)".',
          starterCode: `class Point {\n    int x, y;\n    Point(int x, int y) { this.x = x; this.y = y; }\n    @Override public String toString() { return "(" + x + ", " + y + ")"; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(new Point(3, 4));\n    }\n}`,
          solutionHint: 'Return "(" + x + ", " + y + ")" from public String toString().',
        },
        quiz: [
          {
            id: 'java_8_2_q1',
            question: 'How many copies of a static field exist if 100 instances of a class are created?',
            options: ['100', '1 shared across the class', '0', '2'],
            correctIndex: 1,
            explanation: 'static fields belong to the class and are shared by all instances.',
          },
          {
            id: 'java_8_2_q2',
            question: 'Which annotation signals that you intend to override an inherited method like toString()?',
            options: ['@Replace', '@Inherit', '@Override', '@Virtual'],
            correctIndex: 2,
            explanation: '@Override asks the compiler to verify you matched a superclass method signature.',
          },
          {
            id: 'java_8_2_q3',
            question: 'Can a static method use the this keyword?',
            options: ['Yes always', 'No, static methods are not tied to an instance', 'Only in constructors', 'Only for ints'],
            correctIndex: 1,
            explanation: 'Because static methods belong to the class rather than an object, this does not exist.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_9',
    number: 9,
    title: 'Inheritance and Polymorphism',
    summary: 'Build extensible hierarchies using extends, super, abstract classes, and interfaces.',
    lessons: [
      {
        id: 'java_9_1_extends_polymorphism',
        title: 'extends, super & Runtime Polymorphism',
        level: 'Intermediate',
        durationMinutes: 16,
        objectives: [
          'Extend a superclass using extends and initialize parent state via super(...).',
          'Observe dynamic dispatch when calling overridden methods through a parent reference.',
        ],
        explanation: [
          'Java supports single class inheritance via extends. When a parent reference holds a subclass object, calling an overridden method executes the subclass version at runtime—known as runtime polymorphism.',
        ],
        concepts: [
          { title: 'extends', detail: 'Creates an is-a relationship between subclass and superclass.' },
          { title: 'super(...)', detail: 'Must be the first statement in a subclass constructor when calling a parent constructor.' },
          { title: 'Dynamic Dispatch', detail: 'The JVM invokes the actual runtime object’s overridden method.' },
        ],
        syntax: 'class VideoLesson extends Lesson {\n    public VideoLesson(String t) { super(t); }\n    @Override public int xp() { return 30; }\n}',
        codeExample: `class Reward {\n    public int points() { return 10; }\n}\n\nclass LessonReward extends Reward {\n    @Override public int points() { return 25; }\n}\n\nclass QuizReward extends Reward {\n    @Override public int points() { return 15; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Reward[] rewards = { new LessonReward(), new QuizReward() };\n        int total = 0;\n        for (Reward r : rewards) {\n            total += r.points();\n        }\n        System.out.println("Total XP: " + total);\n    }\n}`,
        expectedOutput: `Total XP: 40`,
        realWorldApps: [
          'Plugin architectures, payment gateways, and polymorphic service strategies',
        ],
        commonMistakes: [
          { mistake: 'Trying to extend two classes at once: class C extends A, B', fix: 'Java allows extending one class, while implementing multiple interfaces.' },
        ],
        practiceExercise: {
          prompt: 'Create a BonusReward subclass of Reward overriding points() to return 100.',
          starterCode: `class Reward { public int points() { return 10; } }\nclass BonusReward extends Reward {\n    @Override public int points() { return 100; }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Reward r = new BonusReward();\n        System.out.println(r.points());\n    }\n}`,
          solutionHint: 'Use extends Reward and @Override public int points().',
        },
        quiz: [
          {
            id: 'java_9_1_q1',
            question: 'How many superclasses can a Java class directly extend?',
            options: ['Unlimited', 'At most 1', 'At most 2', 'None'],
            correctIndex: 1,
            explanation: 'Java enforces single implementation inheritance for classes.',
          },
          {
            id: 'java_9_1_q2',
            question: 'If Reward r = new LessonReward(); what does r.points() call?',
            options: [
              'Reward.points()',
              'LessonReward.points() via dynamic dispatch',
              'Compilation error',
              'NullPointerException',
            ],
            correctIndex: 1,
            explanation: 'Overridden instance methods dispatch dynamically based on the runtime object type.',
          },
          {
            id: 'java_9_1_q3',
            question: 'Where must super(...) appear inside a subclass constructor?',
            options: ['Anywhere', 'As the very first statement', 'At the end', 'Inside a loop'],
            correctIndex: 1,
            explanation: 'Java requires the superclass constructor call super(...) to be the first statement.',
          },
        ],
      },
      {
        id: 'java_9_2_interfaces_abstract',
        title: 'Interfaces & Abstract Classes',
        level: 'Advanced',
        durationMinutes: 16,
        objectives: [
          'Define contracts using interfaces and implement multiple capabilities.',
          'Know when to choose an interface vs an abstract base class.',
        ],
        explanation: [
          'An interface defines a behavioral contract ("what an object can do") without dictating inheritance hierarchy. A class can implement multiple interfaces at once (e.g. Comparable, Serializable, Gradable).',
        ],
        concepts: [
          { title: 'interface', detail: 'Defines abstract method signatures that implementing classes fulfill.' },
          { title: 'abstract class', detail: 'Provides shared fields and partial implementation plus abstract methods.' },
        ],
        syntax: 'interface Gradable {\n    int score();\n}\nclass Quiz implements Gradable {\n    public int score() { return 90; }\n}',
        codeExample: `interface Gradable {\n    boolean isPassing();\n}\n\nclass Assessment implements Gradable {\n    private final int percentage;\n    public Assessment(int percentage) { this.percentage = percentage; }\n    @Override public boolean isPassing() { return percentage >= 70; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        Gradable g = new Assessment(85);\n        System.out.println("Passed: " + g.isPassing());\n    }\n}`,
        expectedOutput: `Passed: true`,
        realWorldApps: [
          'Dependency injection, Spring repositories, and mockable unit tests',
        ],
        commonMistakes: [
          { mistake: 'Trying to instantiate an interface directly with new Gradable()', fix: 'Instantiate a concrete class that implements the interface.' },
        ],
        practiceExercise: {
          prompt: 'Implement an interface Printable with void printInfo() in a CourseCard class.',
          starterCode: `interface Printable { void printInfo(); }\nclass CourseCard implements Printable {\n    public void printInfo() { System.out.println("Java Track"); }\n}\npublic class Main {\n    public static void main(String[] args) {\n        Printable p = new CourseCard();\n        p.printInfo();\n    }\n}`,
          solutionHint: 'Interface methods implemented in a class must be marked public.',
        },
        quiz: [
          {
            id: 'java_9_2_q1',
            question: 'Which keyword connects a class to an interface?',
            options: ['extends', 'implements', 'inherits', 'uses'],
            correctIndex: 1,
            explanation: 'Classes use implements to fulfill one or more interfaces.',
          },
          {
            id: 'java_9_2_q2',
            question: 'Can a single Java class implement multiple interfaces?',
            options: ['No, only one', 'Yes, separated by commas', 'Only abstract classes can', 'Only static classes can'],
            correctIndex: 1,
            explanation: 'Java allows implementing multiple interfaces: class Foo implements A, B.',
          },
          {
            id: 'java_9_2_q3',
            question: 'Can you call new MyAbstractClass() directly?',
            options: ['Yes', 'No, abstract classes cannot be instantiated directly', 'Only in main()', 'Only with final'],
            correctIndex: 1,
            explanation: 'Abstract classes require a concrete subclass before instantiation.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_10',
    number: 10,
    title: 'Exception Handling',
    summary: 'Handle checked and unchecked exceptions cleanly with try-catch-finally, throw, and custom exceptions.',
    lessons: [
      {
        id: 'java_10_1_try_catch',
        title: 'Checked vs Unchecked Exceptions & try-catch-finally',
        level: 'Intermediate',
        durationMinutes: 15,
        objectives: [
          'Catch runtime exceptions like NumberFormatException and ArithmeticException.',
          'Differentiate checked exceptions (compile-time enforced) from unchecked RuntimeExceptions.',
        ],
        explanation: [
          'Java categorizes exceptions into checked exceptions (which must be caught or declared with throws) and unchecked RuntimeExceptions (programming/input errors like NullPointerException or IllegalArgumentException).',
        ],
        concepts: [
          { title: 'try / catch / finally', detail: 'finally runs regardless of whether an exception was thrown.' },
          { title: 'Multi-Catch', detail: 'catch (NumberFormatException | IllegalArgumentException e) handles both cleanly.' },
        ],
        syntax: 'try {\n    int n = Integer.parseInt(input);\n} catch (NumberFormatException e) {\n    System.out.println("Invalid integer");\n}',
        codeExample: `public class Main {\n    public static void main(String[] args) {\n        String[] inputs = {"42", "abc"};\n        for (String raw : inputs) {\n            try {\n                int val = Integer.parseInt(raw);\n                System.out.println("Parsed: " + val);\n            } catch (NumberFormatException e) {\n                System.out.println("Skipping invalid input: " + raw);\n            }\n        }\n    }\n}`,
        expectedOutput: `Parsed: 42\nSkipping invalid input: abc`,
        realWorldApps: [
          'Resilient file I/O, network parsing, and input validation layers',
        ],
        commonMistakes: [
          { mistake: 'Catching generic Exception before a specific subclass catch block', fix: 'Order catch blocks from most specific to most general.' },
        ],
        practiceExercise: {
          prompt: 'Safely divide 10 by 0 inside try-catch(ArithmeticException e) and print a friendly error.',
          starterCode: `public class Main {\n    public static void main(String[] args) {\n        try {\n            System.out.println(10 / 0);\n        } catch (ArithmeticException e) {\n            System.out.println("Cannot divide by zero");\n        }\n    }\n}`,
          solutionHint: 'Integer division by zero throws ArithmeticException.',
        },
        quiz: [
          {
            id: 'java_10_1_q1',
            question: 'Which block always runs after try/catch regardless of outcome?',
            options: ['else', 'finally', 'ensure', 'always'],
            correctIndex: 1,
            explanation: 'finally executes whether an exception occurred or not.',
          },
          {
            id: 'java_10_1_q2',
            question: 'What is true about checked exceptions in Java?',
            options: [
              'They are ignored by the compiler',
              'They must be caught or declared in the method signature with throws',
              'They only happen during division by zero',
              'They cannot have messages',
            ],
            correctIndex: 1,
            explanation: 'The compiler enforces handling or declaring checked exceptions.',
          },
          {
            id: 'java_10_1_q3',
            question: 'Which exception is thrown by Integer.parseInt("xyz")?',
            options: ['IOException', 'NumberFormatException', 'ArithmeticException', 'ClassCastException'],
            correctIndex: 1,
            explanation: 'Invalid numeric strings trigger NumberFormatException.',
          },
        ],
      },
      {
        id: 'java_10_2_throw_custom',
        title: 'Throwing Exceptions & Custom Exception Classes',
        level: 'Advanced',
        durationMinutes: 14,
        objectives: [
          'Validate arguments early using throw new IllegalArgumentException(...).',
          'Create domain-specific custom exception classes.',
        ],
        explanation: [
          'Validating method parameters at the top of a method and throwing IllegalArgumentException prevents corrupted object states and produces clear stack traces.',
        ],
        concepts: [
          { title: 'throw vs throws', detail: 'throw triggers an exception instance; throws declares it in a method header.' },
          { title: 'Custom Exception', detail: 'Extend Exception (checked) or RuntimeException (unchecked).' },
        ],
        syntax: 'class InvalidXpException extends RuntimeException {\n    public InvalidXpException(String msg) { super(msg); }\n}',
        codeExample: `class InvalidXpException extends RuntimeException {\n    public InvalidXpException(String message) { super(message); }\n}\n\npublic class Main {\n    static int awardXp(int current, int delta) {\n        if (delta < 0) throw new InvalidXpException("XP cannot be negative");\n        return current + delta;\n    }\n\n    public static void main(String[] args) {\n        try {\n            System.out.println(awardXp(50, 25));\n            awardXp(50, -10);\n        } catch (InvalidXpException e) {\n            System.out.println("Caught: " + e.getMessage());\n        }\n    }\n}`,
        expectedOutput: `75\nCaught: XP cannot be negative`,
        realWorldApps: [
          'Domain validation in REST controllers and business services',
        ],
        commonMistakes: [
          { mistake: 'Confusing throw (inside method body) with throws (in method signature)', fix: 'Use throw new ... to raise, and throws ... in the signature.' },
        ],
        practiceExercise: {
          prompt: 'Throw IllegalArgumentException if setScore(int s) receives s < 0 or s > 100.',
          starterCode: `public class Main {\n    static void setScore(int s) {\n        if (s < 0 || s > 100) throw new IllegalArgumentException("Out of range");\n        System.out.println("Score: " + s);\n    }\n    public static void main(String[] args) {\n        setScore(92);\n    }\n}`,
          solutionHint: 'Check s < 0 || s > 100 and throw new IllegalArgumentException(...).',
        },
        quiz: [
          {
            id: 'java_10_2_q1',
            question: 'What is the difference between throw and throws?',
            options: [
              'They are identical synonyms',
              'throw raises an exception object; throws declares exception types a method may propagate',
              'throws is only for Python',
              'throw only works in finally',
            ],
            correctIndex: 1,
            explanation: 'throw executes an exception throw; throws appears in the method declaration.',
          },
          {
            id: 'java_10_2_q2',
            question: 'Which parent class creates an unchecked custom exception?',
            options: ['RuntimeException', 'IOException', 'ThrowableOnly', 'Object'],
            correctIndex: 0,
            explanation: 'Subclasses of RuntimeException are unchecked.',
          },
          {
            id: 'java_10_2_q3',
            question: 'Which method retrieves the human-readable description from an exception e?',
            options: ['e.text()', 'e.getMessage()', 'e.reason()', 'e.info()'],
            correctIndex: 1,
            explanation: 'Throwable.getMessage() returns the error message passed to the constructor.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_11',
    number: 11,
    title: 'Collections',
    summary: 'Store dynamic lists, unique sets, and key-value maps using the Java Collections Framework.',
    lessons: [
      {
        id: 'java_11_1_arraylist_hashset',
        title: 'List (ArrayList) & Set (HashSet)',
        level: 'Intermediate',
        durationMinutes: 15,
        objectives: [
          'Manage dynamic sequences with List<T> and ArrayList<T>.',
          'Deduplicate elements and test membership in O(1) using Set<T> and HashSet<T>.',
        ],
        explanation: [
          'The Java Collections Framework provides generic, type-safe containers. Always program to the interface (List<String> items = new ArrayList<>();) and use wrapper classes (Integer, Double) since generics do not accept primitives.',
        ],
        concepts: [
          { title: 'Generics (<T>)', detail: 'Compile-time type safety prevents mixing incompatible types in a list.' },
          { title: 'Wrapper Classes', detail: 'Use Integer instead of int inside ArrayList<Integer>.' },
        ],
        syntax: 'List<String> courses = new ArrayList<>();\nSet<String> unique = new HashSet<>(courses);',
        codeExample: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        List<String> enrolled = new ArrayList<>(List.of("Python", "Java", "Python"));\n        enrolled.add("SQL");\n        Set<String> unique = new LinkedHashSet<>(enrolled);\n        System.out.println("All entries: " + enrolled.size());\n        System.out.println("Unique tracks: " + unique);\n    }\n}`,
        expectedOutput: `All entries: 4\nUnique tracks: [Python, Java, SQL]`,
        realWorldApps: [
          'Managing dynamic search results, tags, and deduplicated user selections',
        ],
        commonMistakes: [
          { mistake: 'Writing ArrayList<int> instead of ArrayList<Integer>', fix: 'Generics require reference types like Integer, Double, or Boolean.' },
        ],
        practiceExercise: {
          prompt: 'Create an ArrayList<Integer>, add 25, 15, 100, and compute their sum.',
          starterCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        List<Integer> xp = List.of(25, 15, 100);\n        int total = 0;\n        for (int x : xp) total += x;\n        System.out.println("Total: " + total);\n    }\n}`,
          solutionHint: 'Enhanced for-each unboxes Integer to int automatically.',
        },
        quiz: [
          {
            id: 'java_11_1_q1',
            question: 'Which declaration is valid in Java?',
            options: ['List<int> nums', 'List<Integer> nums', 'List[int] nums', 'ArrayList<int> nums'],
            correctIndex: 1,
            explanation: 'Java generics require reference wrapper types such as Integer.',
          },
          {
            id: 'java_11_1_q2',
            question: 'Which Collection guarantees no duplicate elements?',
            options: ['ArrayList', 'LinkedList', 'HashSet', 'Vector'],
            correctIndex: 2,
            explanation: 'Set implementations like HashSet store only unique elements.',
          },
          {
            id: 'java_11_1_q3',
            question: 'Which method returns the number of items in a List?',
            options: ['.length', '.length()', '.size()', '.count()'],
            correctIndex: 2,
            explanation: 'All Java Collections expose .size().',
          },
        ],
      },
      {
        id: 'java_11_2_hashmap_streams',
        title: 'Map (HashMap) & Intro to Streams',
        level: 'Advanced',
        durationMinutes: 16,
        objectives: [
          'Store key-value pairs in Map<K, V> using HashMap and getOrDefault().',
          'Filter and transform collections cleanly with Java Streams.',
        ],
        explanation: [
          'HashMap<K, V> provides fast key-value lookups. Using getOrDefault(key, 0) simplifies frequency counting, and Java Streams let you write declarative filter/map/reduce pipelines.',
        ],
        concepts: [
          { title: 'getOrDefault()', detail: 'Returns a fallback value if the key is not present yet.' },
          { title: 'Stream Pipeline', detail: '.stream().filter(...).mapToInt(...).sum().' },
        ],
        syntax: 'Map<String, Integer> xpMap = new HashMap<>();\nxpMap.put("Ada", xpMap.getOrDefault("Ada", 0) + 25);',
        codeExample: `import java.util.*;\n\npublic class Main {\n    public static void main(String[] args) {\n        Map<String, Integer> xpByUser = new HashMap<>();\n        xpByUser.put("Ada", 150);\n        xpByUser.put("Grace", 275);\n        xpByUser.put("Ada", xpByUser.getOrDefault("Ada", 0) + 25);\n\n        int highAchievers = (int) xpByUser.values().stream().filter(x -> x >= 175).count();\n        System.out.println("Ada XP: " + xpByUser.get("Ada"));\n        System.out.println("Users >= 175 XP: " + highAchievers);\n    }\n}`,
        expectedOutput: `Ada XP: 175\nUsers >= 175 XP: 2`,
        realWorldApps: [
          'In-memory caches, leaderboard lookups, and functional data processing',
        ],
        commonMistakes: [
          { mistake: 'Doing map.get(key) + 1 when the key might not exist (NullPointerException)', fix: 'Use map.getOrDefault(key, 0) + 1.' },
        ],
        practiceExercise: {
          prompt: 'Use a Stream on List.of(10, 25, 40, 15) to sum only values >= 20.',
          starterCode: `import java.util.*;\npublic class Main {\n    public static void main(String[] args) {\n        int sum = List.of(10, 25, 40, 15).stream()\n            .filter(n -> n >= 20)\n            .mapToInt(Integer::intValue)\n            .sum();\n        System.out.println(sum);\n    }\n}`,
          solutionHint: 'Filter with n -> n >= 20, convert with mapToInt, and call .sum().',
        },
        quiz: [
          {
            id: 'java_11_2_q1',
            question: 'What does map.getOrDefault("Java", 0) return if "Java" is not in the map?',
            options: ['null', '0', 'Throws KeyNotFoundException', '-1'],
            correctIndex: 1,
            explanation: 'getOrDefault returns the supplied fallback value instead of null.',
          },
          {
            id: 'java_11_2_q2',
            question: 'Does a Java Stream mutate its underlying List?',
            options: [
              'Yes, always',
              'No, Streams produce new results without modifying the source collection',
              'Only when using filter()',
              'Only on HashMap',
            ],
            correctIndex: 1,
            explanation: 'Streams are non-mutating functional pipelines.',
          },
          {
            id: 'java_11_2_q3',
            question: 'Which method inserts or updates a key-value pair in a HashMap?',
            options: ['.add()', '.insert()', '.put()', '.set()'],
            correctIndex: 2,
            explanation: 'Map.put(key, value) inserts or overwrites the mapping.',
          },
        ],
      },
    ],
  },
  {
    id: 'java_mod_12',
    number: 12,
    title: 'Mini Projects',
    summary: 'Apply Java OOP, Collections, and Exception Handling in complete real-world mini projects.',
    lessons: [
      {
        id: 'java_12_1_course_roster',
        title: 'Project 1: Student Enrollment & Leaderboard System',
        level: 'Advanced',
        durationMinutes: 18,
        objectives: [
          'Combine classes, Collections, Comparator sorting, and exception validation.',
          'Rank students cleanly by XP descending.',
        ],
        explanation: [
          'In this project, you model a Student entity, store a roster in an ArrayList, validate XP updates, and sort the leaderboard using Comparator.comparingInt.',
        ],
        concepts: [
          { title: 'Comparator Sorting', detail: 'Comparator.comparingInt(Student::getXp).reversed()' },
          { title: 'Clean Validation', detail: 'Reject duplicate registrations or negative XP awards.' },
        ],
        syntax: 'roster.sort(Comparator.comparingInt(Student::getXp).reversed());',
        codeExample: `import java.util.*;\n\nclass Learner {\n    private final String name;\n    private int xp;\n    public Learner(String name, int xp) { this.name = name; this.xp = xp; }\n    public String getName() { return name; }\n    public int getXp() { return xp; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        List<Learner> roster = new ArrayList<>(List.of(\n            new Learner("Maya", 320),\n            new Learner("Liam", 540),\n            new Learner("Zara", 410)\n        ));\n        roster.sort(Comparator.comparingInt(Learner::getXp).reversed());\n        for (int i = 0; i < roster.size(); i++) {\n            Learner l = roster.get(i);\n            System.out.println((i + 1) + ". " + l.getName() + " - " + l.getXp() + " XP");\n        }\n    }\n}`,
        expectedOutput: `1. Liam - 540 XP\n2. Zara - 410 XP\n3. Maya - 320 XP`,
        realWorldApps: [
          'Gamified learning leaderboards and customer ranking services',
        ],
        commonMistakes: [
          { mistake: 'Trying to call roster.sort(...) on an immutable List.of(...)', fix: 'Wrap List.of(...) in new ArrayList<>(...) before sorting in-place.' },
        ],
        practiceExercise: {
          prompt: 'Filter the roster using a Stream to count learners with >= 400 XP.',
          starterCode: `import java.util.*;\npublic class Main {\n    record Learner(String name, int xp) {}\n    public static void main(String[] args) {\n        List<Learner> roster = List.of(new Learner("Maya", 320), new Learner("Liam", 540));\n        long count = roster.stream().filter(l -> l.xp() >= 400).count();\n        System.out.println("Count >= 400 XP: " + count);\n    }\n}`,
          solutionHint: 'Use .stream().filter(...).count().',
        },
        quiz: [
          {
            id: 'java_12_1_q1',
            question: 'Why wrap List.of(...) in new ArrayList<>(...) before calling .sort()?',
            options: [
              'List.of creates an unmodifiable list that throws UnsupportedOperationException on sort',
              'ArrayList does not allow sorting',
              'List.of only accepts Strings',
              'Comparator requires LinkedList',
            ],
            correctIndex: 0,
            explanation: 'List.of returns an immutable list; copying into ArrayList enables in-place sorting.',
          },
          {
            id: 'java_12_1_q2',
            question: 'What does .reversed() do on Comparator.comparingInt(...)?',
            options: [
              'Reverses strings alphabetically',
              'Flips sorting from ascending to descending',
              'Deletes duplicates',
              'Converts ints to doubles',
            ],
            correctIndex: 1,
            explanation: '.reversed() orders highest values first.',
          },
          {
            id: 'java_12_1_q3',
            question: 'Which Java 16+ feature creates concise immutable data classes like record Learner(String name, int xp)?',
            options: ['enum', 'record', 'interface', 'struct'],
            correctIndex: 1,
            explanation: 'Java records automatically generate constructor, getters, equals, hashCode, and toString.',
          },
        ],
      },
      {
        id: 'java_12_2_xp_ledger_project',
        title: 'Project 2: Idempotent XP Reward Ledger',
        level: 'Advanced',
        durationMinutes: 20,
        objectives: [
          'Build an idempotent XP service using HashSet and HashMap.',
          'Guarantee duplicate completion requests never award duplicate XP.',
        ],
        explanation: [
          'Real learning platforms must prevent duplicate XP claims when a user submits the same lesson twice. By tracking completed action IDs in a Set<String>, our Java service guarantees idempotent reward accounting.',
        ],
        concepts: [
          { title: 'Idempotency Key', detail: 'Set.add(key) returns false if the key was already present.' },
          { title: 'Domain Integrity', detail: 'Separate reward calculation from storage state.' },
        ],
        syntax: 'if (!completedLessons.add(lessonId)) return 0;',
        codeExample: `import java.util.*;\n\nclass XpLedger {\n    private final Set<String> completedIds = new HashSet<>();\n    private int totalXp = 0;\n\n    public int completeLesson(String lessonId) {\n        if (lessonId == null || lessonId.isBlank()) {\n            throw new IllegalArgumentException("Invalid lessonId");\n        }\n        if (!completedIds.add(lessonId)) {\n            return 0; // Already awarded\n        }\n        totalXp += 25;\n        return 25;\n    }\n\n    public int getTotalXp() { return totalXp; }\n}\n\npublic class Main {\n    public static void main(String[] args) {\n        XpLedger ledger = new XpLedger();\n        System.out.println("First attempt: +" + ledger.completeLesson("java_1_1"));\n        System.out.println("Duplicate attempt: +" + ledger.completeLesson("java_1_1"));\n        System.out.println("Total XP: " + ledger.getTotalXp());\n    }\n}`,
        expectedOutput: `First attempt: +25\nDuplicate attempt: +0\nTotal XP: 25`,
        realWorldApps: [
          'Payment idempotency keys, webhook deduplication, and LMS reward systems',
        ],
        commonMistakes: [
          { mistake: 'Checking contains() and add() separately in concurrent code without guarding state', fix: 'Set.add() atomically checks and inserts, returning true only if new.' },
        ],
        practiceExercise: {
          prompt: 'Extend XpLedger logic to compute the student level using (totalXp / 500) + 1.',
          starterCode: `public class Main {\n    static int levelForXp(int xp) { return (xp / 500) + 1; }\n    public static void main(String[] args) {\n        System.out.println("Level at 625 XP: " + levelForXp(625));\n    }\n}`,
          solutionHint: 'Integer division (625 / 500) yields 1, plus 1 equals Level 2.',
        },
        quiz: [
          {
            id: 'java_12_2_q1',
            question: 'What does completedIds.add("lesson_1") return the SECOND time it is called?',
            options: ['true', 'false', 'throws DuplicateException', 'null'],
            correctIndex: 1,
            explanation: 'Set.add() returns false when the element is already present in the Set.',
          },
          {
            id: 'java_12_2_q2',
            question: 'What does "idempotent" mean in software engineering?',
            options: [
              'Running faster on multiple cores',
              'Repeating an identical operation produces the same final state without duplicate side effects',
              'Encrypting passwords',
              'Allocating extra memory',
            ],
            correctIndex: 1,
            explanation: 'Idempotency guarantees repeated requests do not double-charge or double-award XP.',
          },
          {
            id: 'java_12_2_q3',
            question: 'What level does (1200 / 500) + 1 return in Java integer arithmetic?',
            options: ['2', '3', '4', '2.4'],
            correctIndex: 1,
            explanation: '1200 / 500 evaluates to 2 via integer division, and 2 + 1 = 3.',
          },
        ],
      },
    ],
  },
];

let javaOrderCounter = 0;
export const javaModules: CourseModule[] = javaModulesRaw.map((mod) => ({
  id: mod.id,
  courseId: 'java',
  number: mod.number,
  title: mod.title,
  summary: mod.summary,
  lessons: mod.lessons.map((lesson) =>
    makeJavaLesson({
      ...lesson,
      moduleId: mod.id,
      moduleNumber: mod.number,
      moduleTitle: mod.title,
      orderIndex: javaOrderCounter++,
    })
  ),
}));

export const javaLessons: Lesson[] = javaModules.flatMap((m) => m.lessons);

export const javaCourse: CourseCatalog = {
  id: 'java',
  title: 'Java Programming',
  subtitle: 'Core Syntax to Object-Oriented Architecture',
  description:
    'Build rock-solid Java engineering skills from JVM fundamentals, strong typing, and OOP to Collections, Exception Handling, and Mini Projects.',
  imageUrl: '/src/assets/images/course_java_track_1794906135133.jpg',
  modules: javaModules,
  totalLessons: javaLessons.length,
};
