import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { buildPracticePool, subjectName } from './practicePool';

const LETTERS = 'ABCDEFG';

/* "Try a practice question": React port of the Navigation v1.1 demo card (pages.js home init + core.js renderQuestion).
   Choosing an answer marks it, shows the explanation and disables the options; "Next question" moves through the pool. */
export default function PracticeQuestionCard() {
  const pool = useMemo(buildPracticePool, []);
  const [index, setIndex] = useState(0);
  const [chosen, setChosen] = useState<number | null>(null);
  const firstOption = useRef<HTMLButtonElement>(null);
  const focusAfterNext = useRef(false);

  useEffect(() => {
    if (focusAfterNext.current) { focusAfterNext.current = false; firstOption.current?.focus(); }
  }, [index]);

  if (!pool.length) return null;
  const item = pool[index % pool.length];
  const right = item.q.correctIndex;
  const answered = chosen !== null;
  const correct = chosen === right;

  return (
    <aside className="qcard" aria-labelledby="qc-title">
      <div className="qcard-head">
        <span className="tag" id="qc-title">Try a practice question</span>
        <span className="count">Question {(index % pool.length) + 1} of {pool.length}</span>
      </div>
      <p className="qc-meta">{subjectName(item.subject)} · Grade {item.grade} · {item.topicName}</p>
      <p className="q" id="qc-q">{item.q.question}</p>
      <ul className="options">
        {item.q.options.map((o, i) => {
          const state = answered ? (i === right ? ' correct' : i === chosen ? ' wrong' : '') : '';
          return (
            <li key={`${index}-${i}`}>
              <button
                type="button"
                ref={i === 0 ? firstOption : undefined}
                className={`opt${state}`}
                disabled={answered}
                aria-describedby="qc-q"
                onClick={() => setChosen(i)}
              >
                <b>{LETTERS[i]}</b><span>{o}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="fb-slot" aria-live="polite">
        {answered && (
          <div className={`feedback ${correct ? 'ok' : 'no'}`}>
            <strong>{correct ? 'Correct.' : `Not quite. The answer is ${LETTERS[right]}.`}</strong>
            {item.q.explanation}
          </div>
        )}
      </div>
      <div className="qcard-foot">
        <Link className="link-arrow" to={`/students/topic/${item.subject}/${item.grade}/${item.topicId}`}>Open this topic</Link>
        <button
          type="button"
          className="btn btn-small btn-secondary"
          onClick={() => { focusAfterNext.current = true; setChosen(null); setIndex((n) => n + 1); }}
        >
          Next question
        </button>
      </div>
    </aside>
  );
}
