import { weeks } from './content';

export type HitKind = 'Concept' | 'Exercise' | 'Problem';
interface Item { week: number; id: string; kind: HitKind; title: string; head: string; body: string }

// Everything searchable below week level. `head` is the title, `body` the longer text.
const items: Item[] = weeks.flatMap((w) => [
  ...w.concepts.map((c) => ({ week: w.week, id: c.id, kind: 'Concept' as const, title: c.title, body: c.summary })),
  ...(w.exercises ?? []).map((e) => ({ week: w.week, id: e.id, kind: 'Exercise' as const, title: e.title, body: e.prompt })),
  ...(w.problems ?? []).map((p) => ({ week: w.week, id: p.id, kind: 'Problem' as const, title: p.title, body: '' })),
]).map((i) => ({ ...i, title: i.title.replace(/`/g, ''), head: i.title.toLowerCase(), body: i.body.toLowerCase() }));

export const MAX_HITS = 15;

/** Items where every term appears; title matches rank first. */
export function search(terms: string[]) {
  if (terms.length === 0) return [];
  return items
    .filter((i) => terms.every((t) => i.head.includes(t) || i.body.includes(t)))
    .map((i) => ({ i, score: terms.filter((t) => i.head.includes(t)).length }))
    .sort((a, b) => b.score - a.score || a.i.week - b.i.week)
    .slice(0, MAX_HITS)
    .map((x) => x.i);
}
