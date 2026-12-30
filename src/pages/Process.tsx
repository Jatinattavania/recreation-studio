import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { PageIntro } from '../components/PageIntro';
import { processSteps } from '../data/process';
import { useReducedMotion } from '../motion/prefs';
import { ScrollTrigger, scrollToY } from '../motion/scroll';
import styles from './Process.module.css';

/* Weeks each stage covers on a typical seven-week project. */
const SPANS: [number, number][] = [
  [1, 1],
  [2, 2],
  [3, 6],
  [7, 7],
];
const WEEKS = 7;

/* the line on screen that decides which stage is being read */
const READ_LINE = 0.55;

/**
 * Four stages on a seven-week timeline. The timeline stays under the header
 * while the stages scroll past: its playhead walks the weeks as each stage is
 * read, the stage being read lights up, and each bar jumps to its stage. What
 * the client receives at the end of a stage is ticked off as the reader goes.
 */
export function Process() {
  const reduced = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);
  const [week, setWeek] = useState(1);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const stages = Array.from(ol.querySelectorAll<HTMLElement>('[data-stage]'));
    let tops: number[] = [];
    let heights: number[] = [];

    const measure = () => {
      tops = stages.map((el) => el.getBoundingClientRect().top + window.scrollY);
      heights = stages.map((el) => el.offsetHeight);
    };

    /* worked out from where the page is, not from the last change, so a jump
       to the end or a link into the middle still lands on the right stage */
    const update = () => {
      if (!tops.length) return;
      const y = window.scrollY + window.innerHeight * READ_LINE;
      let i = 0;
      tops.forEach((t, k) => {
        if (y >= t) i = k;
      });
      const local = Math.min(1, Math.max(0, (y - tops[i]) / Math.max(1, heights[i])));
      const [from, to] = SPANS[i];
      const w = from + local * (to + 1 - from);
      head.current?.style.setProperty('--p', ((w - 1) / WEEKS).toFixed(4));
      // pinned once it has left its place at the top of the section
      const r = rail.current;
      if (r?.parentElement) {
        r.toggleAttribute('data-stuck', r.getBoundingClientRect().top - r.parentElement.getBoundingClientRect().top > 0.5);
      }
      setActive(i);
      setWeek(Math.min(WEEKS, Math.floor(w)));
      stages.forEach((el, k) => {
        const items = el.querySelectorAll<HTMLElement>('[data-item]');
        items.forEach((li, j) => {
          li.toggleAttribute('data-done', k < i || (k === i && local >= (j + 1) / (items.length + 1)));
        });
      });
    };

    const st = ScrollTrigger.create({
      trigger: ol,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: update,
      onRefresh: () => {
        measure();
        update();
      },
    });
    measure();
    update();
    return () => st.kill();
  }, []);

  const go = (i: number) => {
    const el = list.current?.querySelectorAll<HTMLElement>('[data-stage]')[i];
    if (!el) return;
    const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 0;
    const railH = rail.current?.offsetHeight ?? 0;
    scrollToY(el.getBoundingClientRect().top + window.scrollY - header - railH + 2);
  };

  return (
    <>
      <PageIntro
        title="Process"
        lede="From the first call to launch in about seven weeks. Four stages, and each one ends in something you can hold."
      />

      <section className={styles.stages} data-theme="dark" data-light="left" aria-label="The four stages">
        <div ref={rail} className={styles.rail}>
          <div className={styles.scale} aria-hidden="true">
            {Array.from({ length: WEEKS }, (_, i) => (
              <span key={i} data-on={i + 1 === week || undefined}>
                Week {i + 1}
              </span>
            ))}
          </div>
          <div className={styles.bars}>
            {processSteps.map((s, i) => {
              const narrow = SPANS[i][0] === SPANS[i][1];
              return (
                <button
                  type="button"
                  key={s.name}
                  className={styles.bar}
                  data-on={i === active || undefined}
                  data-done={i < active || undefined}
                  data-narrow={narrow || undefined}
                  style={{ '--from': SPANS[i][0], '--to': SPANS[i][1] + 1 } as CSSProperties}
                  aria-current={i === active ? 'step' : undefined}
                  aria-label={`${s.name}, ${s.duration}`}
                  onClick={() => go(i)}
                >
                  <span className={styles.barName} aria-hidden="true">
                    {s.name}
                  </span>
                  <span className={styles.barNum} aria-hidden="true">
                    {s.num}
                  </span>
                  {!narrow && (
                    <span className={styles.barWhen} aria-hidden="true">
                      {s.duration}
                    </span>
                  )}
                </button>
              );
            })}
            {!reduced && <span ref={head} className={styles.playhead} aria-hidden="true" />}
          </div>
        </div>

        <div className={styles.sticky} aria-hidden="true">
          <div className={styles.bigNum}>
            {processSteps.map((s, i) => (
              <span key={s.num} data-on={i === active || undefined}>
                {s.num}
              </span>
            ))}
          </div>
          <div className={styles.bigName}>
            {processSteps.map((s, i) => (
              <span key={s.name} data-on={i === active || undefined}>
                {s.name}
              </span>
            ))}
          </div>
        </div>

        <ol ref={list} className={styles.list}>
          {processSteps.map((s, i) => (
            <li key={s.name} data-stage="" className={styles.stage} data-on={i === active || undefined}>
              <h2 className={styles.stageName}>
                <span className={styles.stageNum}>{s.num}</span>
                {s.name}
              </h2>
              <p className={styles.stageWhen}>{s.duration}</p>
              <p className={styles.stageDesc}>{s.desc}</p>
              <div className={styles.deliver}>
                <p className={styles.deliverLabel}>You receive</p>
                <ul>
                  {s.deliverables.map((d) => (
                    <li key={d} data-item="">
                      <span className={styles.tick} aria-hidden="true">
                        <Icon name="check" size={14} />
                      </span>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.after} data-theme="light" data-light="right" aria-labelledby="after-title">
        <h2 id="after-title" className={styles.afterTitle}>
          After launch, we stay.
        </h2>
        <p className={styles.afterText}>
          Source files, brand guidelines and a handover for your team come with every project, and we remain available
          as the brand grows.
        </p>
        <div className={styles.afterActions}>
          <Button to="/contact">Start a project</Button>
          <Button to="/projects" variant="secondary">
            See the work
          </Button>
        </div>
      </section>
    </>
  );
}
