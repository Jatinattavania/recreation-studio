import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { services } from '../data/services';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './ServicesGrid.module.css';

/**
 * Services as an index that opens.
 *
 * At rest each row is just its number, name and claim — six lines you can take
 * in at a glance. Pointing at one opens the detail beneath it (`0fr → 1fr` on a
 * grid row, so the height animates without a hardcoded max-height) and draws
 * the accent rule down the left edge.
 *
 * That's the balance the previous passes missed in both directions: bordered
 * boxes and glowing cards were too loud, the flat list that replaced them was
 * inert. The information is in the same order either way — hovering just
 * decides how much of it you're shown.
 */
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

        <div className={styles.list}>
          {services.map((service, i) => (
            <Reveal
              key={service.name}
              delay={cycleDelay(i, 3)}
              className={styles.row}
              data-cursor="explore"
              style={{ '--accent': service.accent } as React.CSSProperties}
            >
              <span className={styles.rule} aria-hidden="true" />

              <div className={styles.num}>{String(i + 1).padStart(2, '0')}</div>

              <div className={styles.body}>
                <h3 className={styles.name}>{service.name}</h3>
                <p className={styles.line}>{service.line}</p>

                {/* The part that opens on hover. */}
                <div className={styles.detail}>
                  <div className={styles.detailInner}>
                    <p className={styles.desc}>{service.desc}</p>
                    <ul className={styles.tags}>
                      {service.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <span className={styles.arrow} aria-hidden="true">
                →
              </span>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
