import { load } from 'js-yaml';
import type { Meta, Phase, Week } from './types';

const raw = (files: Record<string, string>) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, text]) => load(text));

const metaFile = import.meta.glob<string>('../../content/meta.yaml', {
  query: '?raw', import: 'default', eager: true,
});
const phaseFiles = import.meta.glob<string>('../../content/phases/*.yaml', {
  query: '?raw', import: 'default', eager: true,
});
const weekFiles = import.meta.glob<string>('../../content/weeks/*.yaml', {
  query: '?raw', import: 'default', eager: true,
});

export const meta = raw(metaFile)[0] as Meta;
export const phases = (raw(phaseFiles) as Phase[]).sort((a, b) => a.id - b.id);
export const weeks = (raw(weekFiles) as Week[])
  .map((w) => ({ ...w, chapters: w.chapters ?? [], concepts: w.concepts ?? [] }))
  .sort((a, b) => a.week - b.week);

export const getWeek = (n: number) => weeks.find((w) => w.week === n);
export const getPhase = (id: number) => phases.find((p) => p.id === id);
export const weeksOf = (phase: Phase) => weeks.filter((w) => w.phase === phase.id);

/** Progress keys for everything trackable in a week. */
export const weekItemKeys = (w: Week) => [
  ...(w.exercises ?? []).map((e) => `ex:${e.id}`),
  ...(w.problems ?? []).map((p) => `prob:${p.id}`),
];

/** Returns a list of problems with the content; empty means valid. */
export function validateContent(): string[] {
  const errors: string[] = [];
  const ids = new Map<string, string>();
  const claim = (id: string, where: string) => {
    if (!/^[a-z0-9-]+$/.test(id)) errors.push(`${where}: id "${id}" must be kebab-case`);
    if (ids.has(id)) errors.push(`${where}: id "${id}" already used in ${ids.get(id)}`);
    ids.set(id, where);
  };

  if (!meta?.title) errors.push('meta.yaml: missing title');

  phases.forEach((p, i) => {
    if (p.id !== i) errors.push(`phase ids must be 0..n with no gaps (found ${p.id} at ${i})`);
    if (!p.title || !p.goal) errors.push(`phase ${p.id}: missing title or goal`);
  });

  weeks.forEach((w, i) => {
    const where = `week ${w.week}`;
    if (w.week !== i + 1) errors.push(`weeks must be numbered 1..n with no gaps (found ${w.week} at ${i + 1})`);
    const phase = getPhase(w.phase);
    if (!phase) errors.push(`${where}: unknown phase ${w.phase}`);
    else if (w.week < phase.weeks[0] || w.week > phase.weeks[1])
      errors.push(`${where}: outside phase ${phase.id}'s range ${phase.weeks.join('–')}`);
    if (!w.title) errors.push(`${where}: missing title`);
    w.concepts.forEach((c) => claim(c.id, `${where} concept`));
    (w.exercises ?? []).forEach((e) => claim(e.id, `${where} exercise`));
    (w.problems ?? []).forEach((p) => claim(p.id, `${where} problem`));
  });

  phases.forEach((p) => {
    for (let n = p.weeks[0]; n <= p.weeks[1]; n++)
      if (!getWeek(n)) errors.push(`phase ${p.id}: week ${n} has no content file`);
  });

  return errors;
}
