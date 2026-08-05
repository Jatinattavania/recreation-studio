import type { CSSProperties } from 'react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { services } from '../data/services';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './ServicesGrid.module.css';

export function ServicesGrid() {
  return (
    <section id="services" className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow="What We Create"
          title={
            <>
              Services that move
              <br />
              businesses forward
            </>
          }
          sub="We don't offer packages. We study your business, your audience, and your goals — then build exactly what you need."
        />
        <div className={styles.grid}>
          {services.map((service, i) => (
            <Reveal
              key={service.name}
              delay={cycleDelay(i, 3)}
              className={styles.card}
              style={{ '--accent-from': service.accentFrom } as CSSProperties}
              data-cursor="explore"
            >
              <div className={styles.icon} style={{ background: service.iconBg }}>
                {service.icon}
              </div>
              <div className={styles.name}>{service.name}</div>
              <div className={styles.desc}>{service.desc}</div>
              <div className={styles.tags}>
                {service.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <div className={styles.arrow}>↗</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
