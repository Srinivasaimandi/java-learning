// @vitest-environment jsdom
import '../test/dom';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ConceptCard } from './ConceptCard';
import { allNotes } from '../lib/notes';
import { exportProgress } from '../lib/progress';

const concept = { id: 'tc-concept', title: 'The `final` keyword', summary: 'Makes things final.', resources: [{ title: 'Doc', url: 'https://dev.java/learn/' }] };

describe('ConceptCard', () => {
  it('marks a concept as read', async () => {
    render(<ConceptCard c={concept} />);
    await userEvent.click(screen.getByRole('checkbox', { name: 'Mark "The final keyword" as read' }));
    expect(JSON.parse(exportProgress()).progress).toEqual({ 'read:tc-concept': true });
    expect(screen.getByText('Read')).toBeTruthy();
  });

  it('saves notes as you type and keeps the box open when a note exists', async () => {
    const first = render(<ConceptCard c={concept} />);
    await userEvent.click(screen.getByText('Add notes'));
    await userEvent.type(screen.getByRole('textbox', { name: 'Your notes on The final keyword' }), 'final != immutable');
    expect(allNotes()).toEqual({ 'tc-concept': 'final != immutable' });
    first.unmount();

    const { container } = render(<ConceptCard c={concept} />);
    expect(screen.getByText('Your notes')).toBeTruthy();
    expect(container.querySelector('details.notes')?.hasAttribute('open')).toBe(true);
  });
});
