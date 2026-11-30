import { useEffect } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { getPhase, getWeek } from '../lib/content';
import type { Exercise, Problem } from '../lib/types';
import { Inline } from '../components/Inline';
import { Markdown } from '../components/Markdown';
import { ProgressBar } from '../components/ProgressBar';
import { ResourceLink, byPriority } from '../components/ResourceLink';
import { ConceptCard } from '../components/ConceptCard';
import { Quiz } from '../components/Quiz';
import { useStats, weekKey } from '../lib/useStats';
import { NotFound } from './NotFound';

const plural = (n: number, word: string) => (n === 1 ? word : `${word}s`);

function ExerciseCard({ e }: { e: Exercise }) {
  const { isDone, toggle } = useStats();
  const key = `ex:${e.id}`;
  const done = isDone(key);
  return (
    <div className={`task${done ? ' done' : ''}`} id={e.id}>
      <div className="task-head">
        <input type="checkbox" className="check" checked={done} onChange={() => toggle(key)}
          aria-label={`Mark "${e.title.replace(/`/g, '')}" done`} />
        <div className="task-title">
          <strong><Inline text={e.title} /></strong>
          <div className="task-tags">
            {e.kind === 'implement' && <span className="lvl lvl-implement">implement</span>}
            {e.level && <span className={`lvl lvl-${e.level}`}>{e.level}</span>}
          </div>
        </div>
      </div>
      <details>
        <summary>Task, example and hints</summary>
        <div className="task-body">
          <Markdown text={e.prompt} />
          {e.example && (<><h4>Example</h4><pre><code>{e.example.trimEnd()}</code></pre></>)}
          {e.hints && e.hints.length > 0 && (
            <>
              <h4>Hints</h4>
              {e.hints.map((h, i) => (
                <details className="hint" key={i}>
                  <summary>Hint {i + 1}</summary>
                  <p><Inline text={h} /></p>
                </details>
              ))}
            </>
          )}
          {e.resources && e.resources.length > 0 && (
            <>
              <h4>Read</h4>
              <div className="task-links">{byPriority(e.resources).map((r) => <ResourceLink key={r.url} r={r} />)}</div>
            </>
          )}
        </div>
      </details>
    </div>
  );
}

function ProblemRow({ p }: { p: Problem }) {
  const { isDone, toggle } = useStats();
  const key = `prob:${p.id}`;
  const done = isDone(key);
  return (
    <div className={`prob${done ? ' done' : ''}`} id={p.id}>
      <input type="checkbox" className="check" checked={done} onChange={() => toggle(key)}
        aria-label={`Mark "${p.title}" solved`} />
      <span className="prob-title"><Inline text={p.title} /></span>
      {p.stretch && <span className="lvl lvl-stretch">stretch</span>}
      <span className={`lvl lvl-${p.level}`}>{p.level}</span>
      <span className="prob-links">
        {p.gfg && <a href={p.gfg} target="_blank" rel="noopener noreferrer" title="Solve on GeeksforGeeks"><span className="src src-gfg">GfG ↗</span></a>}
        {p.leetcode && <a href={p.leetcode} target="_blank" rel="noopener noreferrer" title="Solve on LeetCode"><span className="src src-lc">LeetCode ↗</span></a>}
      </span>
    </div>
  );
}

export function WeekPage() {
  const n = Number(useParams().n);
  const week = getWeek(n);
  const { isDone, toggle, weekItems, weekRead, weekQuiz } = useStats();
  const focus = useSearchParams()[0].get('focus');

  // Search results link to `?focus=<id>`: scroll to that item, open it and flash it.
  // Deferred so it runs after Layout's scroll-to-top on navigation.
  useEffect(() => {
    if (!focus) return;
    const t = window.setTimeout(() => {
      const el = document.getElementById(focus);
      if (!el) return;
      el.querySelector('details')?.setAttribute('open', '');
      el.scrollIntoView({ block: 'start' });
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
    }, 60);
    return () => window.clearTimeout(t);
  }, [n, focus]);

  if (!week) return <NotFound />;
  const phase = getPhase(week.phase)!;
  const done = isDone(weekKey(week));
  const items = weekItems(week);
  const exercises = week.exercises ?? [];
  const implement = exercises.filter((e) => e.kind === 'implement');
  const drills = exercises.filter((e) => e.kind !== 'implement');
  const problems = week.problems ?? [];
  const quiz = week.quiz ?? [];
  const read = weekRead(week);
  const quizScore = weekQuiz(week);
  const prev = getWeek(n - 1);
  const next = getWeek(n + 1);

  const toc = [
    week.chapters.length > 0 && ['read', 'Read'],
    ['concepts', 'Concepts'],
    implement.length > 0 && ['implement', 'Implement'],
    drills.length > 0 && ['exercises', 'Exercises'],
    (problems.length > 0 || week.noProblems) && ['problems', 'Problems'],
    quiz.length > 0 && ['quiz', 'Quiz'],
  ].filter(Boolean) as [string, string][];

  return (
    <div className="page">
      <div className="eyebrow">
        <Link to={`/phase/${phase.id}`}>Phase {phase.id} · {phase.title}</Link>
        <span className="count">week {n} of 26</span>
      </div>
      <h1><Inline text={week.title} /></h1>
      <p className="lead"><Inline text={week.summary} /></p>

      <div className="meta">
        <span><b>{read.done}</b>/{read.total} {plural(read.total, 'concept')} read</span>
        {exercises.length > 0 && <span><b>{exercises.length}</b> {plural(exercises.length, 'exercise')}</span>}
        {problems.length > 0 && <span><b>{problems.length}</b> {plural(problems.length, 'problem')}</span>}
        {quiz.length > 0 && <span>quiz <b>{quizScore.done}</b>/{quizScore.total}</span>}
        {items.total > 0 && <div style={{ flex: '1 1 200px' }}><ProgressBar {...items} label="Tasks done this week" /></div>}
      </div>

      <nav className="toc" aria-label="On this page">
        <span>On this page</span>
        {toc.map(([id, label]) => <a key={id} href={`#/week/${n}`} onClick={(ev) => { ev.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>{label}</a>)}
      </nav>

      {week.notes && (
        <div className="callout"><span className="callout-icon">i</span><span className="callout-title">Note</span>
          <div className="callout-body"><p><Inline text={week.notes} /></p></div></div>
      )}

      {week.chapters.length > 0 && (
        <section id="read">
          <h2>Read</h2>
          <p className="section-sub">From <em>Java: The Complete Reference</em>. Type out every example; don't copy-paste.</p>
          <ul className="read-list">{week.chapters.map((c) => <li key={c}><Inline text={c} /></li>)}</ul>
        </section>
      )}

      <section id="concepts">
        <h2>Concepts</h2>
        <p className="section-sub">What to understand this week, with the best articles to learn it from. GeeksforGeeks first, then official docs. Tick each one off once you've read it, and keep notes as you go.</p>
        <div className="concepts">
          {week.concepts.map((c) => <ConceptCard key={c.id} c={c} />)}
        </div>
      </section>

      {implement.length > 0 && (
        <section id="implement">
          <h2>Implement</h2>
          <p className="section-sub">Build it yourself before you use the <code>java.util</code> version.</p>
          <div className="tasks">{implement.map((e) => <ExerciseCard key={e.id} e={e} />)}</div>
        </section>
      )}

      {drills.length > 0 && (
        <section id="exercises">
          <h2>Exercises</h2>
          <p className="section-sub">Open a task for the full statement, an example and hints. Tick it off when your solution works.</p>
          <div className="tasks">{drills.map((e) => <ExerciseCard key={e.id} e={e} />)}</div>
        </section>
      )}

      {problems.length > 0 && (
        <section id="problems">
          <h2>Problems</h2>
          <p className="section-sub">Solve on GeeksforGeeks or LeetCode. Both run your Java code against hidden tests.</p>
          <div className="problems">{problems.map((p) => <ProblemRow key={p.id} p={p} />)}</div>
        </section>
      )}

      {problems.length === 0 && week.noProblems && (
        <section id="problems">
          <h2>Problems</h2>
          <div className="callout"><span className="callout-icon">i</span><span className="callout-title">No judge problems this week</span>
            <div className="callout-body"><p><Inline text={week.noProblems} /></p></div></div>
        </section>
      )}

      {quiz.length > 0 && (
        <section id="quiz">
          <h2>Quiz</h2>
          <p className="section-sub">Check yourself before moving on. Each question counts your first answer; retake the quiz any time.</p>
          <Quiz week={week} />
        </section>
      )}

      <div className="week-complete">
        <p><strong>Before you mark the week done:</strong> re-solve one old problem from memory and write a 5-line summary of the week.</p>
        <button className={`btn ${done ? 'btn-done' : 'btn-primary'}`} onClick={() => toggle(weekKey(week))}>
          {done ? '✓ Week complete' : 'Mark week complete'}
        </button>
      </div>

      <nav className="pager">
        {prev && <Link to={`/week/${prev.week}`}><small>← Week {prev.week}</small>{prev.title}</Link>}
        {next && <Link className="next" to={`/week/${next.week}`}><small>Week {next.week} →</small>{next.title}</Link>}
      </nav>
    </div>
  );
}
