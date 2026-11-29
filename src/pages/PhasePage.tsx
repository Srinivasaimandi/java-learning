import { Link, useParams } from 'react-router-dom';
import { getPhase, weeksOf } from '../lib/content';
import { Inline } from '../components/Inline';
import { ProgressBar } from '../components/ProgressBar';
import { checkpointKey, useStats, weekKey } from '../lib/useStats';
import { NotFound } from './NotFound';

export function PhasePage() {
  const id = Number(useParams().id);
  const phase = getPhase(id);
  const { isDone, toggle, weekItems, phaseWeeks } = useStats();
  if (!phase) return <NotFound />;
  const prev = getPhase(id - 1);
  const next = getPhase(id + 1);
  const cpDone = isDone(checkpointKey(phase));

  return (
    <div className="page">
      <div className="eyebrow">Phase {phase.id}<span className="count">weeks {phase.weeks[0]}–{phase.weeks[1]}</span></div>
      <h1>{phase.title}</h1>
      <p className="lead"><Inline text={phase.goal} /></p>
      <div className="meta"><span>Weeks completed</span><div style={{ flex: 1 }}><ProgressBar {...phaseWeeks(phase)} /></div></div>

      <h2>Weeks</h2>
      <div className="cards">
        {weeksOf(phase).map((w) => {
          const s = weekItems(w);
          return (
            <Link key={w.week} to={`/week/${w.week}`} className={`card${isDone(weekKey(w)) ? ' done' : ''}`}>
              <strong>Week {w.week}: {w.title}</strong>
              <span className="card-sum">{w.summary}</span>
              <ProgressBar {...s} label={`Week ${w.week} items`} />
            </Link>
          );
        })}
      </div>

      {phase.checkpoint && (
        <>
          <h2>Checkpoint</h2>
          <div className={`task${cpDone ? ' done' : ''}`}>
            <div className="task-head">
              <input type="checkbox" className="check" checked={cpDone} onChange={() => toggle(checkpointKey(phase))}
                aria-label={`Mark checkpoint ${phase.checkpoint.title} done`} />
              <div className="task-title">
                <strong>{phase.checkpoint.title}</strong>
                <div className="prose"><p><Inline text={phase.checkpoint.description} /></p>
                  {phase.checkpoint.options && (
                    <ol>{phase.checkpoint.options.map((o, i) => <li key={i}><Inline text={o} /></li>)}</ol>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      <nav className="pager">
        {prev && <Link to={`/phase/${prev.id}`}><small>← Previous phase</small>{prev.title}</Link>}
        {next && <Link className="next" to={`/phase/${next.id}`}><small>Next phase →</small>{next.title}</Link>}
      </nav>
    </div>
  );
}
