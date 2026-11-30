import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

// The stores read localStorage when they load, so install an in-memory one first.
const mem = new Map<string, string>();
beforeAll(() => {
  globalThis.localStorage = {
    getItem: (k: string) => mem.get(k) ?? null,
    setItem: (k: string, v: string) => void mem.set(k, String(v)),
    removeItem: (k: string) => void mem.delete(k),
    clear: () => mem.clear(),
    key: (i: number) => [...mem.keys()][i] ?? null,
    get length() { return mem.size; },
  } as Storage;
});

const load = async () => ({ ...(await import('./progress')), ...(await import('./notes')) });

describe('backup', () => {
  beforeEach(async () => {
    const { importProgress } = await load();
    importProgress(JSON.stringify({ version: 2, progress: {}, notes: {} }));
  });

  it('round-trips progress and notes', async () => {
    const { exportProgress, importProgress, replaceNotes, allNotes } = await load();
    importProgress(JSON.stringify({ version: 2, progress: { 'ex:a': true, 'read:b': true }, notes: { b: 'remember this' } }));
    const file = exportProgress();
    replaceNotes({});
    importProgress(file);
    expect(JSON.parse(exportProgress()).progress).toEqual({ 'ex:a': true, 'read:b': true });
    expect(allNotes()).toEqual({ b: 'remember this' });
  });

  it('still imports a version 1 file (a bare progress map) and keeps existing notes', async () => {
    const { exportProgress, importProgress, replaceNotes, allNotes } = await load();
    replaceNotes({ x: 'keep me' });
    importProgress(JSON.stringify({ 'prob:two-sum': true, 'week:1': true, junk: 'nope' }));
    expect(JSON.parse(exportProgress()).progress).toEqual({ 'prob:two-sum': true, 'week:1': true });
    expect(allNotes()).toEqual({ x: 'keep me' });
  });

  it('drops empty and non-string notes', async () => {
    const { importProgress, allNotes } = await load();
    importProgress(JSON.stringify({ version: 2, progress: {}, notes: { a: 'ok', b: '   ', c: 3 } }));
    expect(allNotes()).toEqual({ a: 'ok' });
  });

  it('rejects files that are not progress backups', async () => {
    const { importProgress } = await load();
    expect(() => importProgress('[1, 2]')).toThrow();
    expect(() => importProgress(JSON.stringify({ version: 2, progress: [] }))).toThrow();
  });
});
