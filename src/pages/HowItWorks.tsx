import { meta } from '../lib/content';
import { Inline } from '../components/Inline';

export function HowItWorks() {
  return (
    <>
      <h1>How it works</h1>

      <section>
        <h2>Setup</h2>
        <ul>{meta.setup.map((s) => <li key={s}><Inline text={s} /></li>)}</ul>
        <p className="muted small">{meta.chapterNote}</p>
      </section>

      <section>
        <h2>Each week</h2>
        <div className="routine">
          {meta.weeklyRoutine.map((r) => (
            <div key={r.activity} className="routine-row">
              <div className="routine-bar" style={{ width: `${r.share}%` }}>{r.activity} · {r.share}%</div>
              <p><Inline text={r.description} /></p>
            </div>
          ))}
        </div>
        <p className="callout"><strong>Rule:</strong> <Inline text={meta.rule} /></p>
      </section>

      <section>
        <h2>Weekly problem targets</h2>
        <div className="table-wrap">
          <table>
            <thead><tr><th>Phase</th><th>Easy</th><th>Medium</th><th>Hard</th><th>Platform</th></tr></thead>
            <tbody>
              {meta.problemTargets.map((t) => (
                <tr key={t.phases}>
                  <td>{t.phases}</td><td>{t.easy}</td><td>{t.medium}</td><td>{t.hard}</td><td>{t.platform}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{meta.problemGoal}</p>
      </section>

      <section>
        <h2>How the tutoring works</h2>
        <ol className="tutoring">
          {meta.tutoring.map((t) => (
            <li key={t.title}><strong>{t.title}:</strong> <Inline text={t.description} /></li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Skip unless you need them</h2>
        <p>{meta.skip}</p>
      </section>
    </>
  );
}
