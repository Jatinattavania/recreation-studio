import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from '../../components/Button';
import { Reveal } from '../../components/Reveal';
import { SplitText } from '../../components/SplitText';
import { processSteps } from '../../data/process';
import { prefersReducedMotion } from '../../motion/prefs';
import { ScrollTrigger } from '../../motion/scroll';
import styles from './ProcessStrip.module.css';

/* Where each stage sits on a typical seven-week project (weeks 1 to 7). */
const SPANS: [number, number][] = [
  [1, 1],
  [2, 2],
  [3, 6],
  [7, 7],
];
const WEEKS = 7;

const stageAt = (week: number) => Math.max(0, SPANS.findIndex(([a, b]) => week >= a && week < b + 1));

/**
 * How a project runs: a seven-week bar with a playhead that crosses it as the
 * section scrolls by, and the four stages under it. The stage under the
 * playhead opens to show what the client receives at the end of it; pointing
 * at or choosing a stage opens that one instead.
 */
export function ProcessStrip() {
  const section = useRef<HTMLElement>(null);
  const head = useRef<HTMLSpanElement>(null);
  const [byScroll, setByScroll] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [week, setWeek] = useState(1);
  const active = picked ?? byScroll;

  useEffect(() => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 65%',
      end: 'bottom 75%',
      onUpdate: (self) => {
        const w = 1 + self.progress * (WEEKS - 0.001);
        head.current?.style.setProperty('--p', String(self.progress));
        setWeek(Math.floor(w));
        setByScroll(stageAt(w));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section ref={section} className={styles.process} data-theme="light" data-light="top" aria-labelledby="process-title">
      <div className={styles.head}>
        <SplitText as="h2" id="process-title" className={styles.title} text="How a project runs" />
        <Button to="/process" variant="secondary">
          The full process
        </Button>
      </div>

      <Reveal className={styles.weeks} y={16}>
        <div className={styles.scale} aria-hidden="true">
          {Array.from({ length: WEEKS }, (_, i) => (
            <span key={i} data-on={i + 1 === week || undefined}>
              Week {i + 1}
            </span>
          ))}
        </div>
        <div className={styles.bars} onPointerLeave={() => setPicked(null)}>
          {processSteps.map((s, i) => (
            <button
              type="button"
              key={s.name}
              className={styles.bar}
              style={{ '--from': SPANS[i][0], '--to': SPANS[i][1] + 1 } as CSSProperties}
              data-active={i === active || undefined}
              data-narrow={SPANS[i][0] === SPANS[i][1] || undefined}
              onPointerEnter={() => setPicked(i)}
              onFocus={() => setPicked(i)}
              onClick={() => setPicked(i)}
              aria-controls={`stage-${i}`}
              aria-label={`${s.name}, ${s.duration}`}
            >
              <span className={styles.barName} aria-hidden="true">
                {s.name}
              </span>
              <span className={styles.barNum} aria-hidden="true">
                {s.num}
              </span>
            </button>
          ))}
          <span ref={head} className={styles.playhead} aria-hidden="true">
            <span className={styles.playheadTag}>Week {week}</span>
          </span>
        </div>
      </Reveal>

      <ol className={styles.steps} onPointerLeave={() => setPicked(null)}>
        {processSteps.map((s, i) => {
          const on = i === active;
          return (
            <Reveal as="li" key={s.name} className={styles.step} delay={i * 90}>
              <button
                type="button"
                className={styles.card}
                data-active={on || undefined}
                aria-expanded={on}
                aria-controls={`stage-${i}`}
                onPointerEnter={() => setPicked(i)}
                onFocus={() => setPicked(i)}
                onClick={() => setPicked(i)}
              >
                <span className={styles.cardTop}>
                  <span className={styles.num}>{s.num}</span>
                  <span className={styles.when}>{s.duration}</span>
                </span>
                <span className={styles.name}>{s.name}</span>
                <span className={styles.desc}>{s.desc}</span>
                <span className={styles.fill} aria-hidden="true" />
              </button>
              <div id={`stage-${i}`} className={styles.more} data-active={on || undefined}>
                <div>
                  <p className={styles.moreLabel}>What you receive</p>
                  <ul className={styles.deliverables}>
                    {s.deliverables.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
