import { useState } from 'react';
import k from './unicornKit.module.css';

/**
 * Three pieces of the Unicorn Medi Spa interface, rebuilt from the shipped
 * pages in the clinic's own type and colour: the primary action, the four
 * promises every treatment page makes, and the three financing steps (which
 * can be pressed, as they can on the live financing page).
 *
 * Copy is the clinic's own, as it appears on unicornmedispa.com, or the step
 * wording from the studio's original Unicorn case study.
 */

const PROMISES = ['Holistic Approach', 'Continuous Support', 'Expert Guidance', 'Personalized Plans'];

const STEPS = [
  { title: 'Apply & Get Approved', body: 'Within seconds, from your phone.' },
  { title: 'Use Your Funds', body: 'Same day, on any treatment.' },
  { title: 'Pay Monthly', body: 'Simple, manageable amounts.' },
];

export function UnicornKit() {
  const [step, setStep] = useState(0);
  return (
    <div className={k.kit}>
      <div className={k.cell}>
        <p className={k.cap}>Primary action</p>
        <span className={k.button}>Book Online</span>
      </div>

      <div className={k.cell}>
        <p className={k.cap}>Treatment promises</p>
        <ul className={k.checks}>
          {PROMISES.map((t) => (
            <li key={t}>
              <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                <circle cx="10" cy="10" r="8.25" />
                <path d="m6.5 10.2 2.4 2.4 4.6-4.9" />
              </svg>
              {t}
            </li>
          ))}
        </ul>
      </div>

      <div className={[k.cell, k.wide].join(' ')}>
        <p className={k.cap}>Financing, in three steps</p>
        <div className={k.steps} role="group" aria-label="Financing steps">
          {STEPS.map((s, i) => (
            <button key={s.title} type="button" aria-pressed={i === step} onClick={() => setStep(i)}>
              <span className={k.stepNo}>{i + 1}</span>
              {s.title}
            </button>
          ))}
        </div>
        <p className={k.stepBody} aria-live="polite">
          {STEPS[step].body}
        </p>
      </div>
    </div>
  );
}
