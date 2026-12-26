import type { Track } from './types';

export const pythonMasteryTrack: Track = {
  slug: 'python-mastery',
  phaseCode: '01',
  title: 'Python Mastery',
  shortTitle: '01 Python',
  tagline: 'Master Python from clean beginner mental models to OOP, OS automation, debugging, and reading docs so you can teach Python with total confidence.',
  accent: '#1B4332',
  badge: 'Priority First',
  image: '/images/phase-python.jpg',
  imageCaption: 'Phase 01 / Core Python, OOP, CLI automation, and live debugging',
  totalDuration: 'Weeks 1 to 6',
  focusOutcomes: [
    'Explain every Python fundamental from first principles',
    'Debug student Python errors live in seconds',
    'Automate files, OS tasks, and Git workflows with Python',
  ],
  overview:
    'Because you are teaching Python first at Nyamuroro Hub, this phase goes deep on how Python actually executes under the hood. Even if you already code in Python, working through these Coursera tracks sharpens your explanations, edge-case knowledge, and debugging speed.',
  stages: [
    {
      id: 'py-0',
      stageNumber: 1,
      level: 'Stage 1: Python Foundations & Mental Models',
      title: 'Core syntax, memory model, data structures, and files',
      duration: 'Weeks 1 to 2',
      goal: 'Explain variables, mutability, loops, functions, and data structures clearly enough that a first-time laptop user in Gokwe gets it.',
      topics: [
        'How Python runs code: interpreter, bytecode, indentation rules, and reading tracebacks from bottom to top',
        'Variables and mutability: why lists and dicts mutate in place while strings, ints, and tuples do not',
        'Core collections: lists, dicts, sets, tuples, slicing, and choosing the right structure for a problem',
        'Functions, scope (LEGB rule), default argument traps (never use mutable defaults like def f(x=[])), and file I/O',
      ],
      courseraCourses: [
        {
          title: 'Python for Everybody Specialization',
          provider: 'University of Michigan',
          url: 'https://www.coursera.org/specializations/python',
          level: 'Beginner (Instructor baseline)',
          whyTakeIt: 'Charles Severance models one of the clearest ways in the world to explain Python concepts to absolute beginners.',
        },
        {
          title: 'AI Python for Beginners',
          provider: 'DeepLearning.AI',
          url: 'https://www.coursera.org/learn/ai-python-for-beginners',
          level: 'Beginner',
          whyTakeIt: 'Shows how to pair early Python lessons with practical AI scripts without overwhelming learners.',
        },
      ],
      readinessCheck:
        'Before teaching Week 1: explain without notes why modifying a list inside a function changes the caller list, and trace a KeyError and IndentationError live.',
      instructorNotes:
        'Watch how Charles Severance paces explanations in Python for Everybody. Steal his analogies for variables, loops, and dictionaries when teaching beginners.',
      commonQuestions: [
        {
          question: 'Why did my list change outside the function when I only edited it inside?',
          answer:
            'In Python, variables hold references to objects. Lists are mutable, so passing a list passes a reference to the same object in memory unless you explicitly copy it with list.copy() or slicing.',
        },
        {
          question: 'Why does Python care about spaces and indentation when other languages use curly braces?',
          answer:
            'Python uses indentation to define code blocks so every Python file stays readable by default. Mixing tabs and spaces causes IndentationError, so configure VS Code to always insert 4 spaces.',
        },
      ],
    },
    {
      id: 'py-1',
      stageNumber: 2,
      level: 'Stage 2: Intermediate Python & OOP',
      title: 'Functions, comprehensions, classes, inheritance, and error handling',
      duration: 'Weeks 3 to 4',
      goal: 'Master idiomatic Python ("Pythonic" patterns), object-oriented design, testing, and reading unfamiliar library docs live.',
      topics: [
        'List/dict comprehensions, lambda expressions, map/filter, iterators, and generators',
        'Object-oriented Python: classes, __init__, dunder methods (__repr__, __str__), inheritance vs composition',
        'Exception handling discipline: try/except/else/finally, raising custom errors, and never swallowing bare except:',
        'Virtual environments (venv/uv), pip/requirements.txt, and writing unit tests with pytest',
      ],
      courseraCourses: [
        {
          title: 'Python 3 Programming Specialization',
          provider: 'University of Michigan',
          url: 'https://www.coursera.org/specializations/python-3-programming',
          level: 'Intermediate',
          whyTakeIt: 'Goes deeper than basic tutorials: forces you through nested data, REST APIs, classes, inheritance, and reading real library docs.',
        },
      ],
      readinessCheck:
        'Before teaching OOP and APIs: build a small Python package with a virtual environment, 2 classes, clean type hints, and 5 passing pytest unit tests.',
      instructorNotes:
        'Students get confused by "self" in Python classes. Explain it plainly: self is just the specific object calling the method, passed in automatically as the first argument.',
      commonQuestions: [
        {
          question: 'When should I use a class instead of plain functions and dictionaries?',
          answer:
            'Start with functions and dicts for simple scripts. Reach for a class (or dataclass) when you have state and behavior that belong together and repeat across many instances.',
        },
        {
          question: 'Why do we need virtual environments instead of installing everything globally?',
          answer:
            'Different projects need different library versions. A virtual environment isolates each project so upgrading a package for Project B never breaks Project A.',
        },
      ],
    },
    {
      id: 'py-2',
      stageNumber: 3,
      level: 'Stage 3: Python in the Real World',
      title: 'OS automation, Git & GitHub, debugging, and troubleshooting',
      duration: 'Weeks 5 to 6',
      goal: 'Master the terminal, version control, and systematic troubleshooting so you can unblock any student machine in minutes.',
      topics: [
        'Interacting with the OS in Python: pathlib, subprocess, regex, CSV/JSON parsing, and CLI scripts',
        'Git internals for instructors: branches, merges, rebasing, fixing detached HEAD, and untangling student merge conflicts',
        'Systematic troubleshooting: binary-search debugging, profiling slow Python code, and isolating environment bugs',
        'Managing secrets safely with environment variables and .gitignore',
      ],
      courseraCourses: [
        {
          title: 'Google IT Automation with Python Professional Certificate',
          provider: 'Google',
          url: 'https://www.coursera.org/professional-certificates/google-it-automation',
          level: 'Intermediate',
          whyTakeIt: 'Covers the exact real-world glue instructors need: Python + OS, Git & GitHub, and a dedicated Troubleshooting & Debugging course.',
        },
        {
          title: 'Learn Git and GitHub',
          provider: 'Scrimba on Coursera',
          url: 'https://www.coursera.org/learn/scrimba-learn-github',
          level: 'Beginner to Intermediate',
          whyTakeIt: 'Fast interactive refresher on branching, pull requests, and resolving conflicts cleanly.',
        },
      ],
      readinessCheck:
        'Before teaching Git & debugging: intentionally create a merge conflict between two branches, resolve it live, and explain git status + git diff at each step.',
      instructorNotes:
        'The Troubleshooting & Debugging course inside Google IT Automation is pure gold for a Hub Lead running 52 lab laptops.',
      commonQuestions: [
        {
          question: 'My code works on my laptop but fails on another computer. Why?',
          answer:
            'Almost always one of four causes: different Python version, missing dependency in requirements.txt, hardcoded file path (Windows backslash vs Linux slash), or missing .env variable.',
        },
      ],
    },
  ],
};

export const sweBackendCsTrack: Track = {
  slug: 'backend-databases-cs',
  phaseCode: '02',
  title: 'Backend, Databases & CS Depth',
  shortTitle: '02 Backend & CS',
  tagline: 'Build senior-level depth in Python backends, relational databases, REST APIs, security, and data structures so you can answer tough architecture questions.',
  accent: '#274C77',
  badge: 'Engineering Depth',
  image: '/images/phase-backend.jpg',
  imageCaption: 'Phase 02 / REST APIs, PostgreSQL schema design, and algorithms in Python',
  totalDuration: 'Weeks 7 to 14',
  focusOutcomes: [
    'Design clean REST APIs and relational schemas',
    'Explain Big-O, data structures, and interview algorithms calmly',
    'Guide students from Python scripts to deployed full-stack apps',
  ],
  overview:
    'Once Python is rock-solid, this phase equips you to teach real software engineering: databases, backend APIs, authentication, and core computer science algorithms that international remote employers test.',
  stages: [
    {
      id: 'cs-1',
      stageNumber: 4,
      level: 'Stage 4: Backend APIs & SQL Databases',
      title: 'Python web backends, REST APIs, SQL modeling, and security',
      duration: 'Weeks 7 to 10',
      goal: 'Explain HTTP, REST design, relational databases, and web security with clarity and real examples.',
      topics: [
        'How web backends work: request/response lifecycle, routing, middleware, serialization, and status codes',
        'Relational database mastery: normalization, primary/foreign keys, JOINs, indexes, and transactions',
        'Authentication & authorization: password hashing, JWT vs sessions, CORS, SQL injection, and OWASP basics',
        'Connecting Python backends (Django / FastAPI) to PostgreSQL and documenting APIs',
      ],
      courseraCourses: [
        {
          title: 'Meta Back-End Developer Professional Certificate',
          provider: 'Meta',
          url: 'https://www.coursera.org/professional-certificates/meta-back-end-developer',
          level: 'Beginner to Intermediate',
          whyTakeIt: 'Industry-grade Python backend track covering SQL databases, APIs, web security, and full-stack integration from Meta engineers.',
        },
      ],
      readinessCheck:
        'Before teaching backends: draw a 4-table ERD on a whiteboard, write the SQL JOIN query by hand, and explain why raw string interpolation in SQL causes SQL injection.',
      instructorNotes:
        'Even if you teach FastAPI in class instead of Django, the Meta Back-End certificate gives you clean curriculum structure for HTTP, SQL, API design, and auth.',
      commonQuestions: [
        {
          question: 'What is the difference between a database, a backend API, and a frontend?',
          answer:
            'The database stores data permanently (like a warehouse), the backend API enforces rules and security (like the store counter), and the frontend is the screen the user touches.',
        },
        {
          question: 'Why should we never store plain-text passwords in a database?',
          answer:
            'If a database backup ever leaks, every user password is exposed. Hashing with a slow salted algorithm like Argon2 or bcrypt means even the developer cannot read user passwords.',
        },
      ],
    },
    {
      id: 'cs-2',
      stageNumber: 5,
      level: 'Stage 5: Algorithms & Interview Foundations',
      title: 'Data structures, Big-O complexity, and problem-solving patterns',
      duration: 'Weeks 11 to 14',
      goal: 'Answer any student question about code performance, Big-O, and how to pass international remote coding interviews.',
      topics: [
        'Big-O time and space complexity: O(1), O(log n), O(n), O(n log n), O(n^2) with concrete Python examples',
        'Core structures: arrays/lists, hash maps (Python dicts), stacks, queues, trees, heaps, and graphs',
        'Algorithmic patterns: two pointers, sliding window, binary search, recursion, BFS/DFS, and dynamic programming basics',
        'Teaching students how to narrate trade-offs during live remote technical interviews',
      ],
      courseraCourses: [
        {
          title: 'Data Structures and Algorithms Specialization',
          provider: 'UC San Diego',
          url: 'https://www.coursera.org/specializations/data-structures-algorithms',
          level: 'Intermediate',
          whyTakeIt: 'Lets you submit every assignment in Python and builds rock-solid algorithmic intuition for mentoring remote job seekers.',
        },
      ],
      readinessCheck:
        'Before coaching technical interviews: explain why looking up a key in a Python dict is O(1) on average while checking "x in my_list" is O(n).',
      instructorNotes:
        'Keep DSA practical for students. Tie every concept back to real apps: hash maps for fast lookups, queues for background jobs, trees for nested menus and file systems.',
      commonQuestions: [
        {
          question: 'Why does my nested loop slow down when the list grows to 10,000 items?',
          answer:
            'A loop inside a loop runs n * n times (O(n^2)), which is 100 million checks for 10,000 items. Indexing with a Python dict or set turns that into O(n) and runs in milliseconds.',
        },
      ],
    },
  ],
};
