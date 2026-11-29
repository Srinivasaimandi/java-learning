import { Link, useParams } from 'react-router-dom';
import { getPhase, phases, weeksOf } from '../lib/content';
import { Inline } from '../components/Inline';
import { ProgressBar } from '../components/ProgressBar';
import { CheckItem } from '../components/CheckItem';
import { checkpointKey, useStats, weekKey } from '../lib/useStats';
import { NotFound } from './NotFound';

export function PhasePage() {
  const id = Number(useParams().id);
  const phase = getPhase(id);
  const { isDone, weekItems, phaseWeeks } = useStats();
  if (!phase) return <NotFound />;

  return (
    <>
      <p className="crumbs"><Link to="/">Roadmap</Link> / Phase {phase.id}</p>
      <h1>Phase {phase.id}: {phase.title}</h1>
      <p className="muted">Weeks {phase.weeks[0]}–{phase.weeks[1]}</p>
      <p className="lead"><strong>Goal:</strong> <Inline text={phase.goal} /></p>
      <ProgressBar {...phaseWeeks(phase)} label="Weeks completed" />

      <h2>Weeks</h2>
      <ul className="week-list">
        {weeksOf(phase).map((w) => {
          const s = weekItems(w);
          return (
            <li key={w.week} className={isDone(weekKey(w)) ? 'is-done' : ''}>
              <Link to={`/week/${w.week}`}>
                <span className="week-num">Week {w.week}</span>
                <span className="week-title"><Inline text={w.title} /></span>
                {s.total > 0 && <ProgressBar {...s} label={`Week ${w.week} items`} />}
              </Link>
            </li>
          );
        })}
      </ul>

      {phase.checkpoint && (
        <section className="callout">
          <h2>Checkpoint</h2>
          <ul className="checks">
            <CheckItem id={checkpointKey(phase)} title={`**${phase.checkpoint.title}**`} />
          </ul>
          <p><Inline text={phase.checkpoint.description} /></p>
          {phase.checkpoint.options && (
            <ol>{phase.checkpoint.options.map((o, i) => <li key={i}><Inline text={o} /></li>)}</ol>
          )}
        </section>
      )}

      <nav className="pager">
        {id > 0 ? <Link to={`/phase/${id - 1}`}>← Phase {id - 1}</Link> : <span />}
        {id < phases.length - 1 ? <Link to={`/phase/${id + 1}`}>Phase {id + 1} →</Link> : <span />}
      </nav>
    </>
  );
}
