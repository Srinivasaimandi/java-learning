import { useState } from 'react';
import type { QuizKind, QuizQuestion, Week } from '../lib/types';
import { useProgress } from '../lib/progress';
import { Inline } from './Inline';

const KIND_LABEL: Record<QuizKind, string> = {
  output: 'Predict the output',
  mcq: 'Concept check',
  bug: 'Spot the bug',
};

// Progress keys are flat booleans. A question is locked after the first answer, so the score reflects first tries.
// `quiz:<id>` = answered correctly, `quiz-miss:<id>` = answered wrongly. Retake clears both.
const hitKey = (q: QuizQuestion) => `quiz:${q.id}`;
const missKey = (q: QuizQuestion) => `quiz-miss:${q.id}`;

function Question({ q, n }: { q: QuizQuestion; n: number }) {
  const { isDone, mark } = useProgress();
  const [picked, setPicked] = useState<number | null>(null);
  const hit = isDone(hitKey(q));
  const miss = isDone(missKey(q));
  const answered = hit || miss;

  const choose = (i: number) => {
    if (answered) return;
    setPicked(i);
    mark(i === q.answer ? hitKey(q) : missKey(q));
  };

  const state = (i: number) => {
    if (!answered) return '';
    if (i === q.answer) return ' is-answer';
    if (i === picked) return ' is-wrong';
    return ' is-dim';
  };

  return (
    <li className={`quiz-q${answered ? (hit ? ' got-it' : ' missed') : ''}`} id={q.id}>
      <div className="quiz-head">
        <span className="quiz-n">Q{n}</span>
        <span className={`quiz-kind kind-${q.kind}`}>{KIND_LABEL[q.kind]}</span>
      </div>
      <p className="quiz-prompt"><Inline text={q.prompt} /></p>
      {q.code && <pre><code>{q.code.trimEnd()}</code></pre>}
      <div className="quiz-options" role="group" aria-label={`Answers for question ${n}`}>
        {q.options.map((o, i) => (
          <button key={i} type="button" className={`quiz-opt${state(i)}`} disabled={answered}
            aria-pressed={picked === i} onClick={() => choose(i)}>
            <span className="quiz-letter">{String.fromCharCode(65 + i)}</span>
            <span><Inline text={o} /></span>
          </button>
        ))}
      </div>
      {answered && (
        <div className={`quiz-explain ${hit ? 'ok' : 'warn'}`} role="status">
          <strong>{hit ? 'Correct.' : 'Not quite.'}</strong> <Inline text={q.explain} />
        </div>
      )}
    </li>
  );
}

export function Quiz({ week }: { week: Week }) {
  const qs = week.quiz ?? [];
  const { isDone, clear } = useProgress();
  const [round, setRound] = useState(0);
  const right = qs.filter((q) => isDone(hitKey(q))).length;
  const answered = qs.filter((q) => isDone(hitKey(q)) || isDone(missKey(q))).length;

  return (
    <>
      <div className="quiz-score">
        <span><b>{right}</b> / {qs.length} correct{answered < qs.length && ` · ${qs.length - answered} to go`}</span>
        {answered > 0 && (
          <button type="button" className="btn" onClick={() => {
            clear(qs.flatMap((q) => [hitKey(q), missKey(q)]));
            setRound((r) => r + 1);
          }}>Retake quiz</button>
        )}
      </div>
      <ol className="quiz" key={round}>
        {qs.map((q, i) => <Question key={q.id} q={q} n={i + 1} />)}
      </ol>
    </>
  );
}
