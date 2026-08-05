import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { testimonials } from '../data/testimonials';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './Testimonials.module.css';

export function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow="Client Stories"
          title={
            <>
              What clients say after
              <br />
              working with us
            </>
          }
        />
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <Reveal key={t.author} delay={cycleDelay(i)} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <div className={styles.quoteMark}>&quot;</div>
              <div className={styles.text}>{t.quote}</div>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: t.avatarGradient }}>
                  {t.avatarInitial}
                </div>
                <div>
                  <div className={styles.name}>{t.author}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
