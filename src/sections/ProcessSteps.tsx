import type { CSSProperties } from 'react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { processSteps } from '../data/process';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './ProcessSteps.module.css';

export function ProcessSteps() {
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
        <div className={styles.steps}>
          {processSteps.map((step, i) => (
            <Reveal key={step.num} delay={cycleDelay(i)} className={styles.step}>
              <div className={styles.num}>{step.num}</div>
              <span className={styles.icon}>{step.icon}</span>
              <div className={styles.name}>{step.name}</div>
              <div className={styles.desc}>{step.desc}</div>
              <div className={styles.line} style={{ '--line-color': step.color } as CSSProperties} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
