import type { PlaybookPillar } from './types';

export const instructorPlaybook: PlaybookPillar[] = [
  {
    id: 'beginner-pedagogy',
    title: 'Master beginner-first software pedagogy',
    summary:
      'Strong senior engineers often struggle to teach absolute beginners because they forget what it felt like not to understand file paths, variables, or HTTP. Teaching from zero is its own engineering craft.',
    whyItMatters:
      'In Gokwe North, some learners are touching a laptop for the first time while others already write basic scripts. Clean scaffolding prevents the Week-6 JavaScript drop-off.',
    whatToLearn: [
      'Gradual release ("I code -> We code -> You code"): live-code a tiny concept, build one together, then assign a small solo twist.',
      'Cognitive load hygiene: introduce at most 2 new programming concepts per class, followed immediately by 30 minutes of hands-on coding.',
      'Structured peer-pairing: pair stronger coders with beginners using clear review checklists so advanced students deepen mastery by explaining.',
    ],
    classroomHabits: [
      'Open every session with a 5-minute code-reading warmup ("Predict what this 6-line snippet prints before running it").',
      'Enforce the 15-minute rule: before asking for help, a student must write down what they expected, what actually happened, and two things they already tried.',
    ],
    quickScript:
      'Never grab the student keyboard right away: "Keep your hands on the keyboard. Read me the bottom three lines of the error, and tell me which file and line number it points to."',
  },
  {
    id: 'live-debugging-craft',
    title: 'Teach live debugging and answering "I do not know"',
    summary:
      'You do not need every library method memorized to answer any student question. Your real superpower is showing students how a senior engineer investigates an unfamiliar bug or doc page live.',
    whyItMatters:
      'Remote companies hire self-sufficient engineers who can unblock themselves at 2 PM when senior teammates are in another time zone.',
    whatToLearn: [
      'Live debugging narration: using browser DevTools Network/Sources tabs, FastAPI interactive docs (/docs), and minimal reproducible examples.',
      'Reading official documentation fast: MDN, TypeScript handbook, React docs, FastAPI docs, and PostgreSQL docs.',
      'Maintaining a living Engineering FAQ repo where every tricky cohort question becomes a short searchable reference note.',
    ],
    classroomHabits: [
      'Debug one real broken repo live on the projector every week so students see you form hypotheses, test them, and rule them out.',
      'Make students reproduce bugs in a minimal test case before escalating.',
    ],
    quickScript:
      'When asked a niche question you do not have memorized: "Good catch, I do not know that flag off the top of my head. Let us check the official docs and test it in a 5-line script right now."',
  },
  {
    id: 'code-review-and-ai-discipline',
    title: 'Run a strict PR code-review and AI-discipline culture',
    summary:
      'With AI coding tools everywhere, students can generate working code they do not understand. Your job is to enforce engineering standards so graduates can actually maintain production systems.',
    whyItMatters:
      'International hiring managers immediately spot candidates who copy-pasted AI code and freeze during a live follow-up question.',
    whatToLearn: [
      'Lightweight GitHub PR rubrics: readability, edge-case handling, security basics (no leaked keys, validated inputs), and small atomic commits.',
      'Teaching AI-assisted engineering responsibly: using AI to explain stack traces, generate test cases, and critique architecture instead of replacing core learning.',
      'Code review etiquette: critiquing the code, never the person, and explaining the "why" behind every requested change.',
    ],
    classroomHabits: [
      'Enforce the "Explain Your Line" rule: if a student cannot explain a function or SQL query they submitted, the PR does not get approved.',
      'Require every Stage 8 student to review at least 2 peer PRs per week.',
    ],
    quickScript:
      'During PR review: "This works on the happy path. Walk me through what happens if the user submits an empty form or the API times out."',
  },
  {
    id: 'technical-interview-coaching',
    title: 'Coach technical interviews and remote engineering hiring',
    summary:
      'Knowing how to build apps is half the battle; passing international remote engineering screens is the other half.',
    whyItMatters:
      'Local software roles in Gokwe are scarce. Preparing students for live pair-programming, system design conversations, and async communication opens up global USD roles.',
    whatToLearn: [
      'Running 30-minute mock technical screens: live debugging, building a small React component or FastAPI endpoint while narrating trade-offs.',
      'Pragmatic DSA coaching: teaching patterns (hash maps, two pointers, recursion, Big-O) without burning months on competitive programming.',
      'Junior system design drills: walking through how a real app handles auth, PostgreSQL schemas, caching, and deployment.',
      'Remote job-search hygiene: spotting scams, crafting 90-second Loom project demos, and verifying current Zimbabwe USD payment rails (Deel, Remote.com, Payoneer, FCA options).',
    ],
    classroomHabits: [
      'Run bi-weekly mock interviews (invite Zimbabwean engineers working remotely abroad as guest interviewers on Google Meet).',
      'Require a 2-minute Loom walkthrough and clean GitHub README for every single portfolio project.',
    ],
    quickScript:
      'After a quiet mock coding session: "Your code was right, but you went silent for four minutes. In a remote interview, say your plan out loud before you type a single line."',
  },
  {
    id: 'offline-first-lab',
    title: 'Operate an offline-first, low-bandwidth engineering lab',
    summary:
      'Even with solar power and Starlink at Nyamuroro, 52 laptops pulling npm packages or Docker images at once will choke any rural connection. Engineer the lab itself for resilience.',
    whyItMatters:
      'Zero wasted class hours means higher completion rates, and students naturally absorb offline-first, low-bandwidth engineering instincts.',
    whatToLearn: [
      'Local caching & mirrors: pre-caching npm/pnpm/uv packages, starter repos, and offline DevDocs/MDN bundles on a local lab server or shared USB.',
      'Lightweight stacks for lab machines: SQLite/local Postgres, Astro static builds, and small focused repos instead of bloated multi-gigabyte templates.',
      'Offline backup drills: code-tracing worksheets, SQL schema design on paper, and architecture whiteboarding when connectivity dips.',
    ],
    classroomHabits: [
      'Distribute starter repos and dependency caches locally before class starts.',
      'Keep one no-internet debugging or schema-design drill ready for every stage.',
    ],
    quickScript:
      'If Starlink drops mid-lab: "Good timing. Real engineers still work offline. Open your local DevDocs, finish your unit tests locally, and we will push when the link comes back."',
  },
];
