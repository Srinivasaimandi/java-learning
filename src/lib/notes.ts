import { useSyncExternalStore } from 'react';

// Free-text notes per concept, kept in this browser next to progress.
const KEY = 'java-learning:notes:v1';
export type Notes = Record<string, string>;

let state: Notes = read();
const listeners = new Set<() => void>();

function read(): Notes {
  try {
    return clean(JSON.parse(localStorage.getItem(KEY) ?? '{}'));
  } catch {
    return {};
  }
}

/** Keeps only non-empty string values. */
export function clean(raw: unknown): Notes {
  const out: Notes = {};
  if (raw && typeof raw === 'object' && !Array.isArray(raw))
    for (const [k, v] of Object.entries(raw)) if (typeof v === 'string' && v.trim()) out[k] = v;
  return out;
}

function commit(next: Notes) {
  state = next;
  localStorage.setItem(KEY, JSON.stringify(state));
  listeners.forEach((l) => l());
}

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

export function useNotes() {
  const s = useSyncExternalStore(subscribe, () => state);
  return {
    get: (id: string) => s[id] ?? '',
    set: (id: string, text: string) => {
      const next = { ...s };
      // Keep whatever is being typed (even spaces); only an empty box removes the note.
      if (text) next[id] = text;
      else delete next[id];
      commit(next);
    },
    count: Object.keys(s).length,
  };
}

export const allNotes = () => state;
export const replaceNotes = (n: Notes) => commit(clean(n));
