// @vitest-environment jsdom
import '../test/dom';
import { describe, expect, it } from 'vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BackupNudge, ago } from './BackupNudge';
import { importProgress } from '../lib/progress';
import { REMIND_AFTER_ITEMS } from '../lib/backup';

const progressWith = (n: number) =>
  JSON.stringify(Object.fromEntries(Array.from({ length: n }, (_, i) => [`ex:t${i}`, true])));

describe('BackupNudge', () => {
  it('stays hidden with little progress', () => {
    act(() => importProgress(progressWith(REMIND_AFTER_ITEMS - 1)));
    render(<BackupNudge />);
    expect(screen.queryByText('Back up your progress')).toBeNull();
  });

  it('appears with enough progress and hides when snoozed', async () => {
    act(() => importProgress(progressWith(REMIND_AFTER_ITEMS)));
    render(<BackupNudge />);
    expect(screen.getByText('Back up your progress')).toBeTruthy();
    expect(screen.getByText(/haven't exported a backup yet/)).toBeTruthy();
    await userEvent.click(screen.getByRole('button', { name: 'Remind me in a week' }));
    expect(screen.queryByText('Back up your progress')).toBeNull();
  });
});

describe('ago', () => {
  const now = Date.UTC(2026, 10, 30, 12);
  it('describes elapsed days', () => {
    expect(ago(now - 1000, now)).toBe('today');
    expect(ago(now - 26 * 3600 * 1000, now)).toBe('yesterday');
    expect(ago(now - 15 * 24 * 3600 * 1000, now)).toBe('15 days ago');
  });
});
