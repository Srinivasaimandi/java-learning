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
