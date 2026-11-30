import { describe, expect, it } from 'vitest';
import { REMIND_AFTER_ITEMS, REMIND_EVERY_DAYS, shouldRemind } from './backup';

const DAY = 24 * 60 * 60 * 1000;
const now = Date.UTC(2026, 10, 30);

describe('shouldRemind', () => {
  it('stays quiet until there is enough progress to lose', () => {
    expect(shouldRemind({ items: REMIND_AFTER_ITEMS - 1, lastExport: 0, snoozeUntil: 0, now })).toBe(false);
    expect(shouldRemind({ items: REMIND_AFTER_ITEMS, lastExport: 0, snoozeUntil: 0, now })).toBe(true);
  });

  it('reminds again only when the last export is old', () => {
    const recent = now - (REMIND_EVERY_DAYS - 1) * DAY;
    const old = now - (REMIND_EVERY_DAYS + 1) * DAY;
    expect(shouldRemind({ items: 50, lastExport: recent, snoozeUntil: 0, now })).toBe(false);
    expect(shouldRemind({ items: 50, lastExport: old, snoozeUntil: 0, now })).toBe(true);
  });

  it('respects "remind me later"', () => {
    expect(shouldRemind({ items: 50, lastExport: 0, snoozeUntil: now + DAY, now })).toBe(false);
    expect(shouldRemind({ items: 50, lastExport: 0, snoozeUntil: now - 1, now })).toBe(true);
  });
});
