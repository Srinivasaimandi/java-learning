import { Link, useParams } from 'react-router-dom';
import { getPhase, getWeek, weeks } from '../lib/content';
import { Inline } from '../components/Inline';
import { CheckItem } from '../components/CheckItem';
import { ProgressBar } from '../components/ProgressBar';
import { useStats, weekKey } from '../lib/useStats';
import { NotFound } from './NotFound';

export function WeekPage() {
  const n = Number(useParams().n);
  const week = getWeek(n);
  const { isDone, toggle, weekItems } = useStats();
  if (!week) return <NotFound />;
  const phase = getPhase(week.phase)!;
  const done = isDone(weekKey(week));
  const items = weekItems(week);
  const implement = (week.exercises ?? []).filter((e) => e.kind === 'implement');
  const drills = (week.exercises ?? []).filter((e) => e.kind !== 'implement');

  return (
    <>
      <p className="crumbs">
        <Link to="/">Roadmap</Link> / <Link to={`/phase/${phase.id}`}>Phase {phase.id}: {phase.title}</Link> / Week {n}
      </p>
      <h1>Week {n}: <Inline text={week.title} /></h1>
      {items.total > 0 && <ProgressBar {...items} label="Exercises and problems done" />}

      {week.notes && <p className="note"><Inline text={week.notes} /></p>}

      {week.chapters.length > 0 && (
        <section>
          <h2>Read</h2>
          <ul className="chapters">{week.chapters.map((c) => <li key={c}><Inline text={c} /></li>)}</ul>
        </section>
      )}

      <section>
        <h2>Concepts</h2>
        <ul className="concepts">
          {week.concepts.map((c) => <li key={c.id} id={c.id}><Inline text={c.title} /></li>)}
        </ul>
        <p className="muted small">Lessons and learning resources for each concept are coming in the next stages.</p>
      </section>

      {implement.length > 0 && (
        <section>
          <h2>Implement</h2>
          <ul className="checks">{implement.map((e) => <CheckItem key={e.id} id={`ex:${e.id}`} title={e.title} />)}</ul>
        </section>
      )}

      {drills.length > 0 && (
        <section>
          <h2>Exercises</h2>
          <ul className="checks">{drills.map((e) => <CheckItem key={e.id} id={`ex:${e.id}`} title={e.title} />)}</ul>
        </section>
      )}

      {week.problems && week.problems.length > 0 && (
        <section>
          <h2>Problems</h2>
          <ul className="checks">
            {week.problems.map((p) => (
              <CheckItem key={p.id} id={`prob:${p.id}`} title={p.title} tag={p.stretch ? 'stretch' : undefined} />
            ))}
          </ul>
        </section>
      )}

      <section className="week-complete">
        <button className={`button ${done ? 'secondary' : ''}`} onClick={() => toggle(weekKey(week))}>
          {done ? '✓ Week complete (undo)' : 'Mark week complete'}
        </button>
        <p className="muted small">Before you mark it: re-solve one old problem from memory and write a 5-line summary of the week.</p>
      </section>

      <nav className="pager">
        {n > 1 ? <Link to={`/week/${n - 1}`}>← Week {n - 1}</Link> : <span />}
        {n < weeks.length ? <Link to={`/week/${n + 1}`}>Week {n + 1} →</Link> : <span />}
      </nav>
    </>
  );
}
