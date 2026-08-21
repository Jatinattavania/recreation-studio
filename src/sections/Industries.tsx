import { useState, type CSSProperties } from 'react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { industries } from '../data/industries';
import { pointerGlow } from '../lib/pointerGlow';
import styles from './Industries.module.css';

/**
 * An index, not a wall of chips. Pointing at a sector brings it up in the
 * panel; the panel rests on the first one until you do.
 *
 * The spotlight used to be driven by scroll position as well, which meant the
 * panel changed under you while you were reading it. The home page carries no
 * scroll-linked motion any more — this responds to the pointer and nothing
 * else.
 */
export function Industries() {
  const [hovered, setHovered] = useState<number | null>(null);

  const active = hovered ?? 0;
  const current = industries[active];
  const total = String(industries.length).padStart(2, '0');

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

        <div className={styles.layout}>
          <Reveal className={styles.spotlight} onPointerMove={pointerGlow}>
            <span className={styles.spotGlow} aria-hidden="true" />
            <div className={styles.counter}>
              <span className={styles.counterNow}>{String(active + 1).padStart(2, '0')}</span>
              <span className={styles.counterAll}>/ {total}</span>
            </div>

            {/* Keyed so the panel replays its fade every time the sector changes. */}
            <div className={styles.spotBody} key={current.label}>
              <div className={styles.spotIcon}>{current.icon}</div>
              <h3 className={styles.spotLabel}>{current.label}</h3>
              <p className={styles.spotBlurb}>{current.blurb}</p>
              <div className={styles.spotWork}>
                {current.work.map((item) => (
                  <span key={item} className={styles.workChip}>
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className={styles.meter} aria-hidden="true">
              <span
                className={styles.meterFill}
                style={{ '--fill': `${((active + 1) / industries.length) * 100}%` } as CSSProperties}
              />
            </div>
          </Reveal>

          <Reveal delay={2} as="ul" className={styles.list}>
            {industries.map((industry, i) => (
              <li key={industry.label}>
                <button
                  type="button"
                  className={`${styles.row} ${i === active ? styles.rowActive : ''}`}
                  data-cursor="explore"
                  onPointerEnter={() => setHovered(i)}
                  onPointerLeave={() => setHovered(null)}
                  onFocus={() => setHovered(i)}
                  onBlur={() => setHovered(null)}
                >
                  <span className={styles.rowNum}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={styles.rowIcon}>{industry.icon}</span>
                  <span className={styles.rowLabel}>{industry.label}</span>
                  <span className={styles.rowArrow}>→</span>
                </button>
              </li>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
