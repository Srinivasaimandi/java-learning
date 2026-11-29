import { useSyncExternalStore } from 'react';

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
    count: (keys: string[]) => keys.filter((k) => s[k]).length,
    toggle: (key: string) => {
      const next = { ...s };
      if (next[key]) delete next[key];
      else next[key] = true;
      commit(next);
    },
  };
}

export function exportProgress(): string {
  return JSON.stringify(state, null, 2);
}

export function importProgress(json: string) {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Not a progress file');
  const clean: State = {};
  for (const [k, v] of Object.entries(parsed)) if (v === true) clean[k] = true;
  commit(clean);
}

export function resetProgress() {
  commit({});
}
