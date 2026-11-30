import { meta } from '../lib/content';
import { Inline } from '../components/Inline';
import { ProgressBar } from '../components/ProgressBar';

export function HowItWorks() {
  return (
    <div className="page">
      <div className="eyebrow">Guide</div>
      <h1>How it works</h1>
      <p className="lead">{meta.pace}</p>

      <h2>Setup</h2>
      <ul className="read-list">{meta.setup.map((s) => <li key={s}><Inline text={s} /></li>)}</ul>
      <p className="section-sub" style={{ marginTop: 12 }}>{meta.chapterNote}</p>

      <h2>Each week</h2>
      <div className="routine">
        {meta.weeklyRoutine.map((r) => (
          <div key={r.activity} className="routine-row">
            <div><b>{r.activity}</b><ProgressBar done={r.share} total={100} label={`${r.activity} share`} /></div>
            <p><Inline text={r.description} /></p>
          </div>
        ))}
      </div>
      <div className="callout accent"><span className="callout-icon">!</span><span className="callout-title">The rule</span>
        <div className="callout-body"><p><Inline text={meta.rule} /></p></div></div>

      <h2>Using this site</h2>
      <div className="prose">
        <ul>
          <li><strong>Concepts</strong> come with a short explanation and articles. GeeksforGeeks is listed first; official docs (dev.java, Oracle) follow where they're better.</li>
          <li><strong>Exercises</strong> open into a full task with an example and hints you can reveal one at a time.</li>
          <li><strong>Problems</strong> link to GeeksforGeeks and LeetCode, where your Java solution runs against hidden tests.</li>
          <li>Tick things off as you go. Progress stays in this browser; export it from the Progress page to back it up.</li>
        </ul>
      </div>

      <h2>Weekly problem targets</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Phase</th><th>Easy</th><th>Medium</th><th>Hard</th><th>Platform</th></tr></thead>
          <tbody>
            {meta.problemTargets.map((t) => (
              <tr key={t.phases}><td>{t.phases}</td><td>{t.easy}</td><td>{t.medium}</td><td>{t.hard}</td><td>{t.platform}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="section-sub" style={{ marginTop: 12 }}>{meta.problemGoal}</p>

      <h2>How the tutoring works</h2>
      <ol className="shifts">
        {meta.tutoring.map((t) => <li key={t.title}><strong>{t.title}</strong><Inline text={t.description} /></li>)}
      </ol>

      <h2>Skip unless you need them</h2>
      <p className="prose">{meta.skip}</p>
    </div>
  );
}
