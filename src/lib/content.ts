import type { Meta, Phase, Week } from './types';

// YAML is converted to data at build time (see build/yaml-plugin.ts), so these are parsed objects.
const inOrder = <T,>(files: Record<string, T>) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, data]) => data);

const metaFile = import.meta.glob<Meta>('../../content/meta.yaml', { import: 'default', eager: true });
const phaseFiles = import.meta.glob<Phase>('../../content/phases/*.yaml', { import: 'default', eager: true });
const weekFiles = import.meta.glob<Week>('../../content/weeks/*.yaml', { import: 'default', eager: true });

export const meta = inOrder(metaFile)[0];
export const phases = inOrder(phaseFiles).sort((a, b) => a.id - b.id);
export const weeks = inOrder(weekFiles)
  .map((w) => ({
    ...w,
    chapters: w.chapters ?? [],
    concepts: (w.concepts ?? []).map((c) => ({ ...c, resources: c.resources ?? [] })),
  }))
  .sort((a, b) => a.week - b.week);

export const getWeek = (n: number) => weeks.find((w) => w.week === n);
export const getPhase = (id: number) => phases.find((p) => p.id === id);
export const weeksOf = (phase: Phase) => weeks.filter((w) => w.phase === phase.id);

/** Progress keys for a week's exercises and problems. */
export const weekItemKeys = (w: Week) => [
  ...(w.exercises ?? []).map((e) => `ex:${e.id}`),
  ...(w.problems ?? []).map((p) => `prob:${p.id}`),
];

/** Progress keys for "I've read this concept". */
export const conceptKeys = (w: Week) => w.concepts.map((c) => `read:${c.id}`);

/** Progress keys for quiz questions answered correctly. */
export const quizKeys = (w: Week) => (w.quiz ?? []).map((q) => `quiz:${q.id}`);

/** Returns a list of problems with the content; empty means valid. */
export function validateContent(): string[] {
  const errors: string[] = [];
  const ids = new Map<string, string>();
  const claim = (id: string, where: string) => {
    if (!/^[a-z0-9-]+$/.test(id)) errors.push(`${where}: id "${id}" must be kebab-case`);
    if (ids.has(id)) errors.push(`${where}: id "${id}" already used in ${ids.get(id)}`);
    ids.set(id, where);
  };

  const checkUrl = (url: string, where: string, host?: string) => {
    try {
      const u = new URL(url);
      if (u.protocol !== 'https:') errors.push(`${where}: ${url} must be https`);
      if (host && !u.hostname.endsWith(host)) errors.push(`${where}: ${url} should be on ${host}`);
    } catch {
      errors.push(`${where}: "${url}" is not a valid URL`);
    }
  };

  // Catches YAML slips such as an unquoted comma inside `{ title: a, b, url: … }`,
  // which silently truncates the title and adds a stray key.
  const allowKeys = (obj: object, allowed: string[], where: string) => {
    for (const k of Object.keys(obj))
      if (!allowed.includes(k)) errors.push(`${where}: unexpected key "${k}" (quote values that contain commas)`);
  };

  if (!meta?.title) errors.push('meta.yaml: missing title');

  phases.forEach((p, i) => {
    if (p.id !== i) errors.push(`phase ids must be 0..n with no gaps (found ${p.id} at ${i})`);
    if (!p.title || !p.goal) errors.push(`phase ${p.id}: missing title or goal`);
  });

  weeks.forEach((w, i) => {
    const where = `week ${w.week}`;
    allowKeys(w, ['week', 'phase', 'title', 'summary', 'chapters', 'notes', 'concepts', 'exercises', 'problems', 'noProblems', 'quiz'], where);
    if (w.week !== i + 1) errors.push(`weeks must be numbered 1..n with no gaps (found ${w.week} at ${i + 1})`);
    const phase = getPhase(w.phase);
    if (!phase) errors.push(`${where}: unknown phase ${w.phase}`);
    else if (w.week < phase.weeks[0] || w.week > phase.weeks[1])
      errors.push(`${where}: outside phase ${phase.id}'s range ${phase.weeks.join('–')}`);
    if (!w.title) errors.push(`${where}: missing title`);
    if (!w.summary) errors.push(`${where}: missing summary`);
    w.concepts.forEach((c) => {
      claim(c.id, `${where} concept`);
      if (!c.summary) errors.push(`${where} concept ${c.id}: missing summary`);
      if (!c.resources?.length) errors.push(`${where} concept ${c.id}: needs at least one resource`);
      allowKeys(c, ['id', 'title', 'summary', 'resources'], `${where} concept ${c.id}`);
      c.resources?.forEach((r) => {
        allowKeys(r, ['title', 'url'], `${where} concept ${c.id} resource "${r.title}"`);
        checkUrl(r.url, `${where} concept ${c.id}`);
      });
    });
    (w.exercises ?? []).forEach((e) => {
      claim(e.id, `${where} exercise`);
      if (!e.prompt) errors.push(`${where} exercise ${e.id}: missing prompt`);
      allowKeys(e, ['id', 'title', 'kind', 'level', 'prompt', 'example', 'hints', 'resources'], `${where} exercise ${e.id}`);
      e.resources?.forEach((r) => {
        allowKeys(r, ['title', 'url'], `${where} exercise ${e.id} resource "${r.title}"`);
        checkUrl(r.url, `${where} exercise ${e.id}`);
      });
    });
    (w.problems ?? []).forEach((p) => {
      claim(p.id, `${where} problem`);
      allowKeys(p, ['id', 'title', 'level', 'stretch', 'gfg', 'leetcode'], `${where} problem ${p.id}`);
      if (!['easy', 'medium', 'hard'].includes(p.level)) errors.push(`${where} problem ${p.id}: level must be easy/medium/hard`);
      if (!p.gfg && !p.leetcode) errors.push(`${where} problem ${p.id}: needs a gfg or leetcode link`);
      if (p.gfg) checkUrl(p.gfg, `${where} problem ${p.id}`, 'geeksforgeeks.org');
      if (p.leetcode) checkUrl(p.leetcode, `${where} problem ${p.id}`, 'leetcode.com');
    });
    (w.quiz ?? []).forEach((q) => {
      const at = `${where} quiz ${q.id}`;
      claim(q.id, `${where} quiz`);
      allowKeys(q, ['id', 'kind', 'prompt', 'code', 'options', 'answer', 'explain'], at);
      if (!['output', 'mcq', 'bug'].includes(q.kind)) errors.push(`${at}: kind must be output/mcq/bug`);
      if (!q.prompt || !q.explain) errors.push(`${at}: needs a prompt and an explain`);
      if (!Array.isArray(q.options) || q.options.length < 2 || q.options.length > 5)
        errors.push(`${at}: needs 2–5 options`);
      else {
        if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length)
          errors.push(`${at}: answer must be an index into options`);
        if (q.options.some((o) => typeof o !== 'string' || !o.trim())) errors.push(`${at}: options must be non-empty text`);
        if (new Set(q.options).size !== q.options.length) errors.push(`${at}: duplicate options`);
      }
    });
  });

  phases.forEach((p) => {
    for (let n = p.weeks[0]; n <= p.weeks[1]; n++)
      if (!getWeek(n)) errors.push(`phase ${p.id}: week ${n} has no content file`);
  });

  return errors;
}

/** Limits that keep weeks roughly even in size. */
export const BALANCE = { minConcepts: 3, maxConcepts: 10, minExercises: 2, minQuiz: 4 } as const;

/** Flags weeks that are much lighter or heavier than the rest. Empty means balanced. */
export function balanceWarnings(): string[] {
  const out: string[] = [];
  for (const w of weeks) {
    const where = `week ${w.week}`;
    const c = w.concepts.length, e = (w.exercises ?? []).length, p = (w.problems ?? []).length, q = (w.quiz ?? []).length;
    if (c < BALANCE.minConcepts) out.push(`${where}: only ${c} concepts (min ${BALANCE.minConcepts})`);
    if (c > BALANCE.maxConcepts) out.push(`${where}: ${c} concepts (max ${BALANCE.maxConcepts}); split the week or move some`);
    if (e < BALANCE.minExercises) out.push(`${where}: only ${e} exercises (min ${BALANCE.minExercises})`);
    if (q < BALANCE.minQuiz) out.push(`${where}: only ${q} quiz questions (min ${BALANCE.minQuiz})`);
    if (p === 0 && !w.noProblems?.trim()) out.push(`${where}: no problems; add some or explain why in \`noProblems\``);
    if (p > 0 && w.noProblems) out.push(`${where}: has problems, so remove \`noProblems\``);
  }
  return out;
}
