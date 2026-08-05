import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { industries } from '../data/industries';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './Industries.module.css';

export function Industries() {
  return (
    <section id="industries" className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow="Industries"
          title={
            <>
              We&apos;ve built brands across
              <br />
              every major sector
            </>
          }
        />
        <div className={styles.list}>
          {industries.map((industry, i) => (
            <Reveal
              key={industry.label}
              delay={cycleDelay(i)}
              className={styles.item}
              data-cursor="explore"
            >
              <span className={styles.icon}>{industry.icon}</span>
              {industry.label}
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
