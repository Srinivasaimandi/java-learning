import { useEffect, useState, useSyncExternalStore } from 'react';
import { exportProgress, useProgress } from './progress';
import { useNotes } from './notes';

const LAST_EXPORT = 'java-learning:last-export';
const SNOOZE_UNTIL = 'java-learning:backup-snooze';
const DAY = 24 * 60 * 60 * 1000;

/** Remind once there's this much to lose… */
export const REMIND_AFTER_ITEMS = 10;
/** …and the last export is older than this. */
export const REMIND_EVERY_DAYS = 14;
/** "Later" hides the reminder for this long. */
export const SNOOZE_DAYS = 7;

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const readTime = (key: string) => Number(localStorage.getItem(key)) || 0;

/** Downloads progress + notes as JSON and records when it happened. */
export function downloadBackup(now = Date.now()) {
  const blob = new Blob([exportProgress()], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `java-learning-progress-${new Date(now).toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
  localStorage.setItem(LAST_EXPORT, String(now));
  notify();
}

export function snoozeReminder(now = Date.now()) {
  localStorage.setItem(SNOOZE_UNTIL, String(now + SNOOZE_DAYS * DAY));
  notify();
}

/** Pure rule, exported for tests. */
export function shouldRemind(opts: { items: number; lastExport: number; snoozeUntil: number; now: number }) {
  const { items, lastExport, snoozeUntil, now } = opts;
  if (items < REMIND_AFTER_ITEMS || now < snoozeUntil) return false;
  return now - lastExport > REMIND_EVERY_DAYS * DAY;
}

export function useBackupStatus() {
  const lastExport = useSyncExternalStore(subscribe, () => readTime(LAST_EXPORT));
  const snoozeUntil = useSyncExternalStore(subscribe, () => readTime(SNOOZE_UNTIL));
  const { total } = useProgress();
  const notes = useNotes();
  const items = total + notes.count;
  return { lastExport, items, remind: shouldRemind({ items, lastExport, snoozeUntil, now: Date.now() }) };
}

export type Persistence = 'persistent' | 'best-effort' | 'unsupported';

/**
 * Asks the browser not to evict this site's storage under disk pressure. Chrome and Edge decide
 * silently from engagement; Firefox may show a prompt, so only ask once there's progress worth keeping.
 */
export function usePersistentStorage(shouldAsk: boolean): Persistence {
  const [state, setState] = useState<Persistence>('best-effort');
  useEffect(() => {
    const storage = navigator.storage;
    if (!storage?.persisted) {
      setState('unsupported');
      return;
    }
    let live = true;
    storage.persisted().then(async (already) => {
      const ok = already || (shouldAsk && storage.persist ? await storage.persist() : false);
      if (live) setState(ok ? 'persistent' : 'best-effort');
    });
    return () => {
      live = false;
    };
  }, [shouldAsk]);
  return state;
}
