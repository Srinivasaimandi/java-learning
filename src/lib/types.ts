export type Level = 'easy' | 'medium' | 'hard';

export interface Resource {
  title: string;
  url: string;
}

export interface Concept {
  id: string;
  title: string;
  /** One or two sentences: what it is and why it matters. */
  summary: string;
  /** GeeksforGeeks first, then official docs or anything better. */
  resources: Resource[];
}

export interface Exercise {
  id: string;
  title: string;
  kind?: 'implement';
  level?: Level;
  /** Markdown: the full task statement. */
  prompt: string;
  /** Example input/output, shown as a code block. */
  example?: string;
  hints?: string[];
  resources?: Resource[];
}

export interface Problem {
  id: string;
  title: string;
  level: Level;
  stretch?: boolean;
  gfg?: string;
  leetcode?: string;
}

export type QuizKind = 'output' | 'mcq' | 'bug';

export interface QuizQuestion {
  id: string;
  /** output: predict what it prints; mcq: a concept question; bug: spot what's wrong. */
  kind: QuizKind;
  /** Inline Markdown. */
  prompt: string;
  /** Optional Java snippet shown under the prompt. */
  code?: string;
  /** Inline Markdown, 2–5 choices. */
  options: string[];
  /** Index into `options`. */
  answer: number;
  /** Inline Markdown shown after answering. */
  explain: string;
}

export interface Week {
  week: number;
  phase: number;
  title: string;
  summary: string;
  chapters: string[];
  notes?: string;
  concepts: Concept[];
  exercises?: Exercise[];
  problems?: Problem[];
  /** Why this week has no judge problems. Required when `problems` is empty, and shown to learners. */
  noProblems?: string;
  quiz?: QuizQuestion[];
}

export interface Checkpoint {
  title: string;
  description: string;
  options?: string[];
}

export interface Phase {
  id: number;
  title: string;
  /** Inclusive [first, last] week numbers. */
  weeks: [number, number];
  goal: string;
  checkpoint?: Checkpoint;
}

export interface Meta {
  title: string;
  reference: string;
  pace: string;
  setup: string[];
  chapterNote: string;
  weeklyRoutine: { activity: string; share: number; description: string }[];
  rule: string;
  problemTargets: { phases: string; easy: string; medium: string; hard: string; platform: string }[];
  problemGoal: string;
  tutoring: { title: string; description: string }[];
  skip: string;
}
