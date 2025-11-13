
export type Lesson = {
  id: string;
  title: string;
  description: string;
  icon: string; // lucide-react icon name
};

export const lessons: Lesson[] = [
  {
    id: "sequences",
    title: "Sequences",
    description: "Learn how to execute commands in order.",
    icon: "ArrowDownUp",
  },
  {
    id: "variables",
    title: "Variables",
    description: "Learn to store and manage data.",
    icon: "Archive",
  },
  {
    id: "if-else",
    title: "If-Else",
    description: "Understand conditional logic and make decisions.",
    icon: "GitFork",
  },
  {
    id: "loops",
    title: "Loops",
    description: "Master repetitive tasks with 'for' and 'while' loops.",
    icon: "RefreshCw",
  },
  {
    id: "lists",
    title: "Lists",
    description: "Work with ordered collections of items.",
    icon: "List",
  },
  {
    id: "functions",
    title: "Functions",
    description: "Create reusable blocks of code.",
    icon: "FunctionSquare",
  },
];

export type Puzzle = {
  id: string;
  title: string;
  goal: string;
  blocks: string[];
  solutionCode: string;
  runOutput: string;
  workspaceCode: string;
};

export const puzzleData: Record<string, Puzzle> = {
  sequences: {
    id: "sequences",
    title: "Your First Sequence",
    goal: "Print 'Hello' and then 'World' to the console.",
    blocks: ['print("World")', 'print("Hello")'],
    solutionCode: `print("Hello")\nprint("World")`,
    runOutput: "Hello\nWorld",
    workspaceCode: ``,
  },
  variables: {
    id: "variables",
    title: "Storing Data",
    goal: "Create a variable named 'message' and print its value.",
    blocks: ['print(message)', 'message = "I am a variable"'],
    solutionCode: `message = "I am a variable"\nprint(message)`,
    runOutput: "I am a variable",
    workspaceCode: ``,
  },
  "if-else": {
    id: "if-else",
    title: "Conditional Logic",
    goal: "Check if a number is positive and print the result.",
    blocks: ['else:', '  print("Not Positive")', 'if x > 0:', '  print("Positive")', 'x = 5'],
    solutionCode: `x = 5\nif x > 0:\n  print("Positive")\nelse:\n  print("Not Positive")`,
    runOutput: "Positive",
    workspaceCode: ``,
  },
  loops: {
    id: "loops",
    title: "Repetitive Tasks",
    goal: "Print the numbers from 0 to 2.",
    blocks: ['  print(i)', 'for i in range(3):'],
    solutionCode: `for i in range(3):\n  print(i)`,
    runOutput: "0\n1\n2",
    workspaceCode: ``,
  },
  lists: {
    id: "lists",
    title: "Working with Lists",
    goal: "Access and print the second item from the list (remember, lists are 0-indexed).",
    blocks: ['numbers = [10, 20, 30]', 'print(numbers[1])'],
    solutionCode: `numbers = [10, 20, 30]\nprint(numbers[1])`,
    runOutput: "20",
    workspaceCode: ``,
  },
  functions: {
    id: "functions",
    title: "Reusable Code",
    goal: "Create a function that greets a user and call it.",
    blocks: ['greet()', 'def greet():', '  print("Hello from a function!")'],
    solutionCode: `def greet():\n  print("Hello from a function!")\ngreet()`,
    runOutput: "Hello from a function!",
    workspaceCode: ``,
  },
};

export type Challenge = {
  id: string;
  question: string;
  code: string;
  options: string[];
  correctAnswer: string;
  xp: number;
};

export const challenges: Challenge[] = [
  {
    id: "challenge-1",
    question: "What will be the output of this code?",
    code: `x = 5\nif x > 3:\n  print("A")\nelse:\n  print("B")\nprint("C")`,
    options: ["A", "B", "AC", "BC"],
    correctAnswer: "AC",
    xp: 50,
  },
  {
    id: "challenge-2",
    question: "What will be the output of this code?",
    code: `for i in range(3):\n  print(i)`,
    options: ["0 1 2", "1 2 3", "0\n1\n2", "1\n2\n3"],
    correctAnswer: "0\n1\n2",
    xp: 50,
  },
  {
    id: "challenge-3",
    question: "What is the value of 'c'?",
    code: `a = 10\nb = 5\nc = a + b`,
    options: ["10", "5", "15", "Error"],
    correctAnswer: "15",
    xp: 50,
  },
  {
    id: "challenge-4",
    question: "How many times will 'Loop' be printed?",
    code: `i = 0\nwhile i < 5:\n  print("Loop")\n  i += 1`,
    options: ["4", "5", "6", "Infinite"],
    correctAnswer: "5",
    xp: 50,
  },
  {
    id: "challenge-5",
    question: "What will this code output?",
    code: `my_list = [1, 2, 3]\nprint(my_list[1])`,
    options: ["1", "2", "3", "[1, 2, 3]"],
    correctAnswer: "2",
    xp: 50,
  },
  {
    id: "challenge-6",
    question: "What is the result of this boolean expression?",
    code: `a = True\nb = False\nprint(a and b)`,
    options: ["True", "False", "Error", "None"],
    correctAnswer: "False",
    xp: 50,
  },
  {
    id: "challenge-7",
    question: "Which value will be printed?",
    code: `def my_func(x):\n  return x * 2\n\nprint(my_func(4))`,
    options: ["4", "2", "8", "my_func(4)"],
    correctAnswer: "8",
    xp: 50,
  },
  {
    id: "challenge-8",
    question: "What is the output?",
    code: `x = 10\nif x > 10:\n  print("A")\nelif x == 10:\n  print("B")\nelse:\n  print("C")`,
    options: ["A", "B", "C", "Error"],
    correctAnswer: "B",
    xp: 50,
  },
  {
    id: "challenge-9",
    question: "What does this code print?",
    code: `for i in range(1, 4):\n  print(i, end=' ')`,
    options: ["1 2 3", "1 2 3 4", "0 1 2 3", "1 2"],
    correctAnswer: "1 2 3",
    xp: 50,
  },
  {
    id: "challenge-10",
    question: "What is the final value of x?",
    code: `x = 0\nfor i in range(5):\n  x += 1`,
    options: ["0", "4", "5", "6"],
    correctAnswer: "5",
    xp: 50,
  },
];

export const userProfile = {
  name: "Student 1",
  email: "student1@example.com",
  xp: 1250,
  level: 8,
  dailyStreak: 5,
  badges: ["Beta Tester", "Loop Master", "Quick Thinker", "Sequencer"],
  completedLessons: ["Sequences", "If-Else"],
};
