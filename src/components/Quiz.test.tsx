// @vitest-environment jsdom
import '../test/dom';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Quiz } from './Quiz';
import type { Week } from '../lib/types';

const score = () => document.querySelector('.quiz-score')?.textContent ?? '';

const week = {
  week: 99, phase: 0, title: 't', summary: 's', chapters: [], concepts: [],
  quiz: [
    { id: 'tq-one', kind: 'mcq', prompt: 'Pick B', options: ['Alpha', 'Bravo'], answer: 1, explain: 'B is right.' },
    { id: 'tq-two', kind: 'output', prompt: 'Pick A', code: 'print(1)', options: ['One', 'Two', 'Three'], answer: 0, explain: 'It prints 1.' },
  ],
} as Week;

describe('Quiz', () => {
  it('grades the first answer, locks the question and explains', async () => {
    render(<Quiz week={week} />);
    expect(score()).toMatch(/^0 \/ 2 correct/);

    await userEvent.click(screen.getByRole('button', { name: /Bravo/ }));
    expect(screen.getByText('Correct.')).toBeTruthy();
    expect(screen.getByText('B is right.')).toBeTruthy();
    expect((screen.getByRole('button', { name: /Alpha/ }) as HTMLButtonElement).disabled).toBe(true);

    await userEvent.click(screen.getByRole('button', { name: /Three/ }));
    expect(screen.getByText('Not quite.')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Three/ }).className).toContain('is-wrong');
    expect(screen.getByRole('button', { name: /One/ }).className).toContain('is-answer');
    expect(score()).toMatch(/^1 \/ 2 correct/);
    expect(screen.getByText('print(1)')).toBeTruthy();
  });

  it('remembers answers across renders and resets on retake', async () => {
    const first = render(<Quiz week={week} />);
    await userEvent.click(screen.getByRole('button', { name: /Bravo/ }));
    first.unmount();

    render(<Quiz week={week} />);
    expect(score()).toMatch(/^1 \/ 2 correct/);
    expect(screen.getByText('Correct.')).toBeTruthy();

    await userEvent.click(screen.getByRole('button', { name: 'Retake quiz' }));
    expect(score()).toMatch(/^0 \/ 2 correct/);
    expect(screen.queryByText('Correct.')).toBeNull();
    expect((screen.getByRole('button', { name: /Bravo/ }) as HTMLButtonElement).disabled).toBe(false);
  });
});
