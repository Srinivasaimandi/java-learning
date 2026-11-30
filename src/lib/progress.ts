import { useSyncExternalStore } from 'react';
import { allNotes, replaceNotes } from './notes';

const KEY = 'java-learning:progress:v1';
type State = Record<string, true>;

let state: State = read();
const listeners = new Set<() => void>();

function read(): State {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function commit(next: State) {
  state = next;
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

// Keep tabs in sync.
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) {
      state = read();
      listeners.forEach((l) => l());
    }
  });
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

export function useProgress() {
  const s = useSyncExternalStore(subscribe, () => state);
  return {
    isDone: (key: string) => !!s[key],
    total: Object.keys(s).length,
    count: (keys: string[]) => keys.filter((k) => s[k]).length,
    mark: (key: string) => {
      if (!s[key]) commit({ ...s, [key]: true });
    },
    clear: (keys: string[]) => {
      const next = { ...s };
      keys.forEach((k) => delete next[k]);
      commit(next);
    },
    toggle: (key: string) => {
      const next = { ...s };
      if (next[key]) delete next[key];
      else next[key] = true;
      commit(next);
    },
  };
}

/** Backup file: progress plus notes. Version 1 files were a bare progress map. */
export function exportProgress(): string {
  return JSON.stringify({ version: 2, progress: state, notes: allNotes() }, null, 2);
}

export function importProgress(json: string) {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Not a progress file');
  const v2 = parsed.version === 2;
  const source = v2 ? parsed.progress : parsed;
  if (!source || typeof source !== 'object' || Array.isArray(source)) throw new Error('Not a progress file');
  const clean: State = {};
  for (const [k, v] of Object.entries(source)) if (v === true) clean[k] = true;
  commit(clean);
  if (v2) replaceNotes(parsed.notes ?? {});
}

export function resetProgress() {
  commit({});
}
