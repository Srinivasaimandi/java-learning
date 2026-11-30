import { conceptKeys, phases, quizKeys, weekItemKeys, weeks, weeksOf } from './content';
import type { Phase, Week } from './types';
import { useProgress } from './progress';

export const weekKey = (w: Week) => `week:${w.week}`;
export const checkpointKey = (p: Phase) => `checkpoint:${p.id}`;

export function useStats() {
  const progress = useProgress();
  const weekItems = (w: Week) => {
    const keys = weekItemKeys(w);
    return { done: progress.count(keys), total: keys.length };
  };
  const weekRead = (w: Week) => {
    const keys = conceptKeys(w);
    return { done: progress.count(keys), total: keys.length };
  };
  const weekQuiz = (w: Week) => {
    const keys = quizKeys(w);
    return { done: progress.count(keys), total: keys.length };
  };
  const phaseWeeks = (p: Phase) => {
    const ws = weeksOf(p);
    return { done: progress.count(ws.map(weekKey)), total: ws.length };
  };
  const overall = {
    weeks: { done: progress.count(weeks.map(weekKey)), total: weeks.length },
    items: (() => {
      const keys = weeks.flatMap(weekItemKeys);
      return { done: progress.count(keys), total: keys.length };
    })(),
    read: (() => {
      const keys = weeks.flatMap(conceptKeys);
      return { done: progress.count(keys), total: keys.length };
    })(),
    quiz: (() => {
      const keys = weeks.flatMap(quizKeys);
      return { done: progress.count(keys), total: keys.length };
    })(),
    checkpoints: (() => {
      const keys = phases.filter((p) => p.checkpoint).map(checkpointKey);
      return { done: progress.count(keys), total: keys.length };
    })(),
  };
  return { ...progress, weekItems, weekRead, weekQuiz, phaseWeeks, overall };
}
