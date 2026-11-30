import { useState } from 'react';
import type { Concept } from '../lib/types';
import { useProgress } from '../lib/progress';
import { useNotes } from '../lib/notes';
import { Inline } from './Inline';
import { ResourceLink, byPriority } from './ResourceLink';

export const readKey = (c: Concept) => `read:${c.id}`;

export function ConceptCard({ c }: { c: Concept }) {
  const { isDone, toggle } = useProgress();
  const notes = useNotes();
  const note = notes.get(c.id);
  const [open, setOpen] = useState(note.trim() !== '');
  const read = isDone(readKey(c));
  const plain = c.title.replace(/`/g, '');

  return (
    <article className={`concept${read ? ' read' : ''}`} id={c.id}>
      <h3><Inline text={c.title} /></h3>
      <p><Inline text={c.summary} /></p>
      <ul className="res-list">
        {byPriority(c.resources).map((r) => <li key={r.url}><ResourceLink r={r} /></li>)}
      </ul>
      <div className="concept-foot">
        <label className="read-toggle">
          <input type="checkbox" className="check" checked={read} onChange={() => toggle(readKey(c))}
            aria-label={`Mark "${plain}" as read`} />
          <span>{read ? 'Read' : 'Mark as read'}</span>
        </label>
        <details className="notes" open={open} onToggle={(e) => setOpen(e.currentTarget.open)}>
          <summary>{note.trim() ? 'Your notes' : 'Add notes'}</summary>
          <textarea value={note} rows={4} aria-label={`Your notes on ${plain}`}
            placeholder="What clicked, what's still fuzzy, a snippet worth keeping…"
            onChange={(e) => notes.set(c.id, e.target.value)} />
          <small>Saved in this browser as you type. Included in the Progress page export.</small>
        </details>
      </div>
    </article>
  );
}
