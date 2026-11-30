// @vitest-environment jsdom
import '../test/dom';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { WeekPage } from './WeekPage';
import { Sidebar } from '../components/Sidebar';
import { getWeek } from '../lib/content';

const at = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/week/:n" element={<><Sidebar /><WeekPage /></>} />
      </Routes>
    </MemoryRouter>,
  );

describe('WeekPage', () => {
  it('shows concepts, the quiz and why a week has no problems', () => {
    const w = getWeek(1)!;
    at('/week/1');
    expect(screen.getByRole('heading', { level: 1, name: w.title })).toBeTruthy();
    expect(document.querySelector('.meta')?.textContent).toContain(`0/${w.concepts.length} concepts read`);
    expect(screen.getByText('No judge problems this week')).toBeTruthy();
    expect(screen.getByRole('heading', { level: 2, name: 'Quiz' })).toBeTruthy();
    expect(document.querySelectorAll('.quiz-q')).toHaveLength(w.quiz!.length);
  });

  it('shows a not-found page for a week that does not exist', () => {
    at('/week/99');
    expect(screen.queryByRole('heading', { level: 2, name: 'Quiz' })).toBeNull();
    expect(screen.getByText(/not found|doesn.t exist|no such/i)).toBeTruthy();
  });

  it('sidebar search links straight to the matching item', async () => {
    at('/week/1');
    await userEvent.type(screen.getByRole('searchbox', { name: 'Search weeks and topics' }), 'jdbc');
    const link = screen.getAllByRole('link').find((a) => a.getAttribute('href') === '/week/26?focus=jdbc');
    expect(link).toBeTruthy();
  });
});
