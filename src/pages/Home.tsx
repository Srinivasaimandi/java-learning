import { Link } from 'react-router-dom';
import { meta, phases, weeks, weeksOf } from '../lib/content';
import { useStats, weekKey } from '../lib/useStats';
import { ProgressBar } from '../components/ProgressBar';

const count = (f: (w: (typeof weeks)[number]) => number) => weeks.reduce((n, w) => n + f(w), 0);

export function Home() {
  const { isDone, weekItems, overall } = useStats();
  const next = weeks.find((w) => !isDone(weekKey(w)));
  const started = overall.weeks.done > 0 || overall.items.done > 0;

  return (
    <div className="page">
      <section className="hero">
        <span className="pill"><span className="dots"><i className="dot dot-rust" /><i className="dot dot-green" /></span>A 26-week field guide, from <code>main</code> to dynamic programming</span>
        <h1>Learn <em className="t-rust">Java</em> from the basics all the way to <em className="t-green">DSA</em>.</h1>
        <p className="lead">
          Each week pairs chapters of <em>{meta.reference.split(' (')[0]}</em> with short explanations,
          hand-picked articles (<strong>GeeksforGeeks first</strong>), exercises with hints, and practice problems.
        </p>
        <div className="cta">
          {next ? (
            <Link className="btn btn-primary" to={`/week/${next.week}`}>
              {started ? 'Continue with' : 'Start with'} Week {next.week}: {next.title} <span className="arrow">→</span>
            </Link>
          ) : (
            <span className="btn btn-done">All 26 weeks complete 🎉</span>
          )}
          <Link className="btn" to="/how-it-works">How each week works</Link>
          <Link className="btn" to="/progress">Your progress</Link>
        </div>
        <div className="stats">
          <div className="stat"><b>{weeks.length}</b><span>weeks</span></div>
          <div className="stat"><b>{count((w) => w.concepts.length)}</b><span>concepts, with articles</span></div>
          <div className="stat"><b>{count((w) => w.exercises?.length ?? 0)}</b><span>exercises with hints</span></div>
          <div className="stat"><b>{count((w) => w.problems?.length ?? 0)}</b><span>practice problems</span></div>
        </div>
      </section>

      <div className="block-head">
        <div><div className="kicker">// how a week runs</div><h2>Read, drill, build, review</h2></div>
        <p>{meta.pace}</p>
      </div>
      <ol className="shifts">
        {meta.weeklyRoutine.map((r) => (
          <li key={r.activity}><strong>{r.activity} · {r.share}%</strong>{r.description.replace(/`/g, '')}</li>
        ))}
      </ol>

      <div className="block-head">
        <div><div className="kicker">// the curriculum</div><h2>Every week</h2></div>
        <p>Read in order, or jump to what you need today.</p>
      </div>
      <div className="curriculum">
        {phases.map((p) => (
          <div className="cur-group" key={p.id}>
            <div className="cur-head">
              <div className="kicker">Phase {p.id} · weeks {p.weeks[0]}–{p.weeks[1]}</div>
              <h3><Link to={`/phase/${p.id}`}>{p.title}</Link></h3>
              <p>{p.goal}</p>
            </div>
            <div className="cards">
              {weeksOf(p).map((w) => {
                const s = weekItems(w);
                return (
                  <Link key={w.week} to={`/week/${w.week}`} className={`card${isDone(weekKey(w)) ? ' done' : ''}`}>
                    <strong>{w.title}</strong>
                    <span className="card-sum">{w.summary}</span>
                    {s.done > 0 && <ProgressBar {...s} label={`Week ${w.week} items`} />}
                    <span className="card-foot">
                      <span>W{String(w.week).padStart(2, '0')} · {w.concepts.length} concepts · {s.total} tasks</span>
                      <span className="go">Open →</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
