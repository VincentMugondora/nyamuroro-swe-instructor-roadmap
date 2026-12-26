import type { Track } from './types';

export const aiEngineeringTrack: Track = {
  slug: 'ai-and-llm-engineering',
  phaseCode: '03',
  title: 'Machine Learning & Applied AI',
  shortTitle: '03 AI & LLMs',
  tagline: 'Move from Python engineering into real Machine Learning, Deep Learning, and production LLM applications using DeepLearning.AI on Coursera.',
  accent: '#C84B31',
  badge: 'AI & LLM Stack',
  image: '/images/phase-ai.jpg',
  imageCaption: 'Phase 03 / Machine Learning, transformers, RAG, and production AI evals',
  totalDuration: 'Weeks 15 to 22',
  focusOutcomes: [
    'Explain how ML, neural networks, and LLMs actually work (no hand-waving)',
    'Build and evaluate RAG, tool-calling, and structured-output AI apps in Python',
    'Teach responsible, cost-aware AI engineering for African realities',
  ],
  overview:
    'Because Nyamuroro is an AI and Innovation Hub, students will ask sharp questions about how AI works under the hood. This phase gives you rigorous foundations in ML, Deep Learning, and LLMs straight from DeepLearning.AI and AWS on Coursera.',
  stages: [
    {
      id: 'ai-1',
      stageNumber: 6,
      level: 'Stage 6: Machine Learning Foundations',
      title: 'Supervised/unsupervised ML, Python data stack, and model evaluation',
      duration: 'Weeks 15 to 17',
      goal: 'Understand the real mechanics behind Machine Learning so you can explain predictions, overfitting, and data quality accurately.',
      topics: [
        'Python ML stack: NumPy vectorization, pandas basics, scikit-learn pipelines, and train/val/test splits',
        'Supervised learning: linear regression, logistic regression, decision trees, and gradient descent intuition',
        'Unsupervised learning: clustering, anomaly detection, and recommender systems',
        'Debugging ML systems: bias vs variance, overfitting, data leakage, and choosing evaluation metrics',
      ],
      courseraCourses: [
        {
          title: 'Machine Learning Specialization',
          provider: 'Stanford Online & DeepLearning.AI',
          url: 'https://www.coursera.org/specializations/machine-learning-introduction',
          level: 'Beginner to Intermediate',
          whyTakeIt: 'Andrew Ng is the gold standard for explaining ML intuition clearly in Python without drowning you in unnecessary proofs.',
        },
      ],
      readinessCheck:
        'Before teaching AI concepts: explain overfitting, train/test split, and why 99% accuracy can still be terrible on imbalanced data.',
      instructorNotes:
        'Focus on intuition over raw calculus. Draw loss curves and decision boundaries on the board so students see why bad data breaks good models.',
      commonQuestions: [
        {
          question: 'What is the difference between traditional programming, Machine Learning, and Generative AI?',
          answer:
            'In traditional code you write explicit rules. In Machine Learning the system learns patterns from labeled examples. Generative AI uses massive neural networks trained to predict and generate text, code, or images.',
        },
      ],
    },
    {
      id: 'ai-2',
      stageNumber: 7,
      level: 'Stage 7: Deep Learning & LLMs in Production',
      title: 'Neural networks, transformers, RAG, fine-tuning, and AI evals',
      duration: 'Weeks 18 to 22',
      goal: 'Understand transformer architecture and production LLM lifecycles so you can teach students to build reliable AI software.',
      topics: [
        'Neural network building blocks: layers, activations, backpropagation intuition, and embeddings',
        'Transformer architecture, attention, tokenization, context windows, and why models hallucinate',
        'Production LLM lifecycle: prompt engineering, RAG (retrieval + grounding), structured JSON outputs, and tool calling',
        'Fine-tuning vs RAG, quantization, latency/token cost budgeting, and automated eval test suites',
      ],
      courseraCourses: [
        {
          title: 'Generative AI with Large Language Models',
          provider: 'DeepLearning.AI & AWS',
          url: 'https://www.coursera.org/learn/generative-ai-with-large-language-models',
          level: 'Intermediate',
          whyTakeIt: 'Directly covers transformers, fine-tuning, RLHF, deployment trade-offs, and production LLM architecture.',
        },
        {
          title: 'Deep Learning Specialization',
          provider: 'DeepLearning.AI',
          url: 'https://www.coursera.org/specializations/deep-learning',
          level: 'Intermediate (Optional deep dive)',
          whyTakeIt: 'Take Course 1 and Course 5 if you want deeper mastery of neural networks and sequence/attention models.',
        },
      ],
      readinessCheck:
        'Before teaching LLM engineering: explain when to use prompting vs RAG vs fine-tuning, and demo a Python script that validates structured JSON output from an LLM.',
      instructorNotes:
        'Ground every AI lesson in real African use cases (like ChiShona/IsiNdebele support, low-bandwidth WhatsApp bots, or local agri/SME tools) so students build real products, not toy demos.',
      commonQuestions: [
        {
          question: 'Why do LLMs sometimes make up confident wrong answers?',
          answer:
            'LLMs predict the most statistically plausible next token rather than checking a live truth database. Grounding them with retrieved documents (RAG) and strict evals is how engineers reduce hallucinations.',
        },
      ],
    },
  ],
};

export const teachingCraftTrack: Track = {
  slug: 'teaching-and-remote-coaching',
  phaseCode: '04',
  title: 'Teaching Craft & Remote Coaching',
  shortTitle: '04 Teaching',
  tagline: 'Master how beginners actually learn tough technical subjects, plus how to coach Gokwe developers into remote international roles.',
  accent: '#9A6B26',
  badge: 'Instructor Edge',
  image: '/images/phase-teaching.jpg',
  imageCaption: 'Phase 04 / Learning science, PR code reviews, and remote career coaching',
  totalDuration: 'Weeks 1 to 22 (Ongoing)',
  focusOutcomes: [
    'Teach tough coding concepts using neuroscience-backed learning habits',
    'Run code reviews and live debugging sessions without spoon-feeding',
    'Prepare graduates for global remote interviews and USD contracts',
  ],
  overview:
    'Technical skill alone does not make a great instructor. This ongoing phase pairs proven learning science on Coursera with practical coaching systems for turning rural beginners into hired remote engineers.',
  stages: [
    {
      id: 'teach-1',
      stageNumber: 8,
      level: 'Stage 8: Science of Learning & Technical Pedagogy',
      title: 'Chunking, active recall, scaffolding, and live code instruction',
      duration: 'Start in Week 1 (4 to 6 hours total)',
      goal: 'Design classes where concepts actually stick instead of evaporating 24 hours after the lecture.',
      topics: [
        'Focused vs diffuse thinking, chunking complex coding concepts, and spaced retrieval practice',
        'Gradual release ("I code -> We code -> You code") and keeping lectures under 20 minutes before hands-on coding',
        'Spotting silent struggle early and teaching students how to ask high-quality debugging questions',
        'Designing weekly micro-projects that force recall of prior weeks',
      ],
      courseraCourses: [
        {
          title: 'Learning How to Learn: Powerful mental tools to help you master tough subjects',
          provider: 'UC San Diego / ASU',
          url: 'https://www.coursera.org/learn/learning-how-to-learn',
          level: 'All levels (Must-take)',
          whyTakeIt: 'Short, practical, and directly transforms how you explain hard coding concepts and help beginners push through frustration.',
        },
      ],
      readinessCheck:
        'Before your first cohort class: design one 60-minute Python lesson split into 5 min recall quiz, 15 min live demo, 30 min guided coding, and 10 min debrief.',
      instructorNotes:
        'Take Learning How to Learn during your first week alongside Python for Everybody. It takes just a few evenings and improves every single class you teach all year.',
      commonQuestions: [
        {
          question: 'Students nod during my lecture, then freeze the moment they open VS Code. Why?',
          answer:
            'Watching someone code creates the illusion of competence. Switch to short 10-minute demos followed immediately by having students type and break small code snippets themselves.',
        },
      ],
    },
    {
      id: 'teach-2',
      stageNumber: 9,
      level: 'Stage 9: Remote Career & Interview Coaching',
      title: 'PR code reviews, AI discipline, mock interviews, and Zimbabwe remote ops',
      duration: 'Ongoing across cohorts',
      goal: 'Build the non-curriculum systems that bridge Gokwe North to international remote software engineering roles.',
      topics: [
        'Running real GitHub PR reviews and enforcing the "Explain Your Line" rule against blind AI copy-paste',
        'Coaching live pair-programming interviews: narrating plans out loud, testing edge cases, and handling hints gracefully',
        'Helping graduates build recruiter-ready GitHub READMEs, live deployed demos, and 90-second Loom walkthroughs',
        'Cross-border remote logistics from Zimbabwe: UTC+2 overlap with Europe/UK, spotting job scams, simple contracts, and verified USD payment rails',
      ],
      courseraCourses: [
        {
          title: 'IBM Full Stack Software Developer Professional Certificate (Cloud & DevOps modules)',
          provider: 'IBM',
          url: 'https://www.coursera.org/professional-certificates/ibm-full-stack-cloud-developer',
          level: 'Intermediate (Reference modules)',
          whyTakeIt: 'Use the Docker, Kubernetes, CI/CD, and cloud-native modules selectively to sharpen your production deployment mentoring.',
        },
      ],
      readinessCheck:
        'Before graduation month: run one 30-minute mock remote technical interview and write a 5-point rubric covering code clarity, debugging, communication, and Git hygiene.',
      instructorNotes:
        'Invite remote Zimbabwean software engineers in the diaspora for 45-minute guest Q&As on Google Meet. Hearing from someone who made the jump builds massive belief.',
      commonQuestions: [
        {
          question: 'How do I stop students from letting ChatGPT do all their homework?',
          answer:
            'Grade understanding, not just working files. Do 3-minute random oral code checks where students must modify one requirement live without AI.',
        },
      ],
    },
  ],
};
