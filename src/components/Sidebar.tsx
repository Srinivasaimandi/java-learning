import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { phases, weeks, weeksOf } from '../lib/content';
import { useStats, weekKey } from '../lib/useStats';
import type { Week } from '../lib/types';
import { search } from '../lib/search';

const haystack = (w: Week) =>
  [w.title, w.summary, ...w.chapters, ...w.concepts.map((c) => c.title),
    ...(w.exercises ?? []).map((e) => e.title), ...(w.problems ?? []).map((p) => p.title)]
    .join(' ')
    .toLowerCase();

export function Sidebar() {
  const { isDone, overall } = useStats();
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const index = useMemo(() => new Map(weeks.map((w) => [w.week, haystack(w)])), []);
  const q = query.trim().toLowerCase();
  const terms = q ? q.split(/\s+/) : [];
  const matches = (w: Week) => terms.every((t) => index.get(w.week)!.includes(t));
  const hits = search(terms);

  // "/" focuses the search, like most docs sites.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === '/' && !['INPUT', 'TEXTAREA'].includes(t.tagName)) {
        e.preventDefault();
        input.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const pct = Math.round((overall.weeks.done / overall.weeks.total) * 100);
  const groups = phases
    .map((p) => ({ p, ws: weeksOf(p).filter(matches) }))
    .filter((g) => g.ws.length > 0);

  return (
    <aside className="sidebar" id="sidebar">
      <label className="search">
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
        <input ref={input} type="search" placeholder="Search weeks & topics" autoComplete="off"
          aria-label="Search weeks and topics" value={query} onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Escape' && setQuery('')} />
        <kbd>/</kbd>
      </label>

      <div className="meter">
        <div className="meter-row"><span>Your progress</span><span><b>{overall.weeks.done}</b> / {overall.weeks.total} weeks</span></div>
        <div className="meter-bar" role="progressbar" aria-label="Weeks completed" aria-valuenow={pct}><i style={{ width: `${pct}%` }} /></div>
      </div>

      <nav>
        {!q && (
          <div className="nav-home">
            <NavLink to="/" end className="nav-item"><span className="nav-icon">◇</span><span className="nav-label">Overview</span></NavLink>
            <NavLink to="/how-it-works" className="nav-item"><span className="nav-icon">◷</span><span className="nav-label">How it works</span></NavLink>
            <NavLink to="/progress" className="nav-item">
              <span className="nav-icon">✓</span><span className="nav-label">Progress</span>
              <em>{overall.items.done}/{overall.items.total}</em>
            </NavLink>
          </div>
        )}
        {groups.map(({ p, ws }) => (
          <div className="nav-group" key={p.id}>
            <NavLink to={`/phase/${p.id}`} className="nav-title">
              {p.title}<span>P{p.id}</span>
            </NavLink>
            {ws.map((w) => (
              <NavLink key={w.week} to={`/week/${w.week}`}
                className={({ isActive }) => `nav-item${isActive ? ' active' : ''}${isDone(weekKey(w)) ? ' done' : ''}`}>
                <span className="nav-num">{String(w.week).padStart(2, '0')}</span>
                <span className="nav-label">{w.title}</span>
              </NavLink>
            ))}
          </div>
        ))}
        {hits.length > 0 && (
          <div className="nav-group">
            <div className="nav-title">Lessons, exercises &amp; problems</div>
            {hits.map((h) => (
              <Link key={h.id} to={`/week/${h.week}?focus=${h.id}`} className="nav-item nav-hit">
                <span className="nav-num">{String(h.week).padStart(2, '0')}</span>
                <span className="nav-label">{h.title}<small>{h.kind}</small></span>
              </Link>
            ))}
          </div>
        )}
        {groups.length === 0 && hits.length === 0 && <p className="nav-empty">Nothing matches “{query}”.</p>}
      </nav>
    </aside>
  );
}
