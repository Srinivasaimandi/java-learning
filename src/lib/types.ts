export interface Concept {
  id: string;
  title: string;
}

export interface Exercise {
  id: string;
  title: string;
  kind?: 'implement';
}

export interface Problem {
  id: string;
  title: string;
  stretch?: boolean;
}

export interface Week {
  week: number;
  phase: number;
  title: string;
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
