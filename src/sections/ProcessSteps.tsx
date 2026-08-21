import type { CSSProperties } from 'react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { processSteps } from '../data/process';
import { useActiveStep } from '../hooks/useScrollVars';
import { pointerGlow } from '../lib/pointerGlow';
import styles from './ProcessSteps.module.css';

/**
 * Four columns of equal grey said nothing about sequence. This is a spine you
 * travel down: scrolling fills it, and each stage lights up as the fill
 * reaches it — so the section performs the process it's describing. Hovering a
 * stage lifts it and brings its deliverables forward early.
 */
export function ProcessSteps() {
  /* `--p` lands on the timeline node every frame for the spine fill; `step` is
     discrete, so React only hears about it four times in the whole section. */
  const { ref, step: reached } = useActiveStep<HTMLDivElement>(processSteps.length, 'cross');

  return (
    <section id="process" className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title={
            <>
              A process built for
              <br />
              exceptional outcomes
            </>
          }
          sub="Every project follows a clear, transparent process — so you always know where we are and what comes next."
        />

        <div className={styles.timeline} ref={ref}>
          <div className={styles.spine} aria-hidden="true">
            <span className={styles.spineFill} />
          </div>

          {processSteps.map((step, i) => (
            <Reveal
              key={step.num}
              className={`${styles.step} ${i <= reached ? styles.lit : ''}`}
              style={{ '--c': step.color } as CSSProperties}
              data-cursor="explore"
              onPointerMove={pointerGlow}
            >
              <span className={styles.node} aria-hidden="true" />
              <span className={styles.ghost} aria-hidden="true">
                {step.num}
              </span>

              <div className={styles.panel}>
                <span className={styles.stepGlow} aria-hidden="true" />
                <div className={styles.meta}>
                  <span className={styles.num}>{step.num}</span>
                  <span className={styles.duration}>{step.duration}</span>
                </div>
                <div className={styles.title}>
                  <span className={styles.icon}>{step.icon}</span>
                  <h3>{step.name}</h3>
                </div>
                <p className={styles.desc}>{step.desc}</p>
                <ul className={styles.deliverables}>
                  {step.deliverables.map((item) => (
                    <li key={item}>
                      <span className={styles.tick}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
