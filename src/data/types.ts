export interface QuestionAnswer {
  question: string;
  answer: string;
}

export interface CourseraCourse {
  title: string;
  provider: string;
  url: string;
  level: string;
  whyTakeIt: string;
}

export interface RoadmapStage {
  id: string;
  stageNumber: number;
  level: string;
  title: string;
  duration: string;
  goal: string;
  topics: string[];
  courseraCourses: CourseraCourse[];
  readinessCheck: string;
  instructorNotes: string;
  commonQuestions: QuestionAnswer[];
}

export interface Track {
  slug: string;
  phaseCode: string;
  title: string;
  shortTitle: string;
  tagline: string;
  accent: string;
  badge: string;
  image: string;
  imageCaption: string;
  totalDuration: string;
  focusOutcomes: string[];
  overview: string;
  stages: RoadmapStage[];
}

export interface PlaybookPillar {
  id: string;
  title: string;
  summary: string;
  whyItMatters: string;
  whatToLearn: string[];
  classroomHabits: string[];
  quickScript: string;
}
