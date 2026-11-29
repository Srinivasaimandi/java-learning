import type { Resource } from '../lib/types';
import { sourceOf } from '../lib/sources';

export function ResourceLink({ r }: { r: Resource }) {
  const s = sourceOf(r.url);
  return (
    <a className="res" href={r.url} target="_blank" rel="noopener noreferrer">
      <span className={`src ${s.cls}`}>{s.label}</span>
      <span className="res-title">{r.title}</span>
      <span className="res-ext" aria-hidden="true">↗</span>
    </a>
  );
}

export const byPriority = (rs: Resource[]) => [...rs].sort((a, b) => sourceOf(a.url).rank - sourceOf(b.url).rank);
