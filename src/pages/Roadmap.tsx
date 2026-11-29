import { Link } from 'react-router-dom';
import { meta, phases, weeks, weeksOf } from '../lib/content';
import { ProgressBar } from '../components/ProgressBar';
import { useStats, weekKey } from '../lib/useStats';

export function Roadmap() {
  const { isDone, phaseWeeks, overall } = useStats();
  const next = weeks.find((w) => !isDone(weekKey(w)));

  return (
    <>
      <section className="hero">
        <h1>{meta.title}</h1>
        <p className="muted">{meta.reference}</p>
        <p>{meta.pace}</p>
        <div className="hero-stats">
          <div><span className="label">Weeks completed</span><ProgressBar {...overall.weeks} /></div>
          <div><span className="label">Exercises and problems</span><ProgressBar {...overall.items} /></div>
        </div>
        {next ? (
          <Link className="button" to={`/week/${next.week}`}>
            {overall.weeks.done === 0 ? 'Start' : 'Continue'} with Week {next.week}: {next.title} →
          </Link>
        ) : (
          <p className="done-banner">All 26 weeks complete. 🎉</p>
        )}
      </section>

      <ol className="timeline">
        {phases.map((p) => {
          const s = phaseWeeks(p);
          return (
            <li key={p.id} className={`phase-card ${s.done === s.total ? 'is-done' : ''}`}>
              <div className="phase-head">
                <span className="phase-num">Phase {p.id}</span>
                <span className="muted">Weeks {p.weeks[0]}–{p.weeks[1]}</span>
              </div>
              <h2><Link to={`/phase/${p.id}`}>{p.title}</Link></h2>
              <p>{p.goal}</p>
              <ProgressBar {...s} label={`Phase ${p.id} progress`} />
              <ul className="week-chips">
                {weeksOf(p).map((w) => (
                  <li key={w.week}>
                    <Link to={`/week/${w.week}`} className={`chip ${isDone(weekKey(w)) ? 'is-done' : ''}`}
                      title={w.title}>
                      W{w.week} · {w.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ol>
    </>
  );
}
