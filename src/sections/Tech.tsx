import { useState } from 'react';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { techRails } from '../data/tech';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './Tech.module.css';

/**
 * A colophon, not a logo wall.
 *
 * The previous two attempts both failed the same way: small chips said nothing,
 * and rails sliding on scroll turned a credits list into a fairground. Tooling
 * is the least interesting thing a studio can talk about, so the job here is to
 * state it once, at a size you can actually read, and get out of the way.
 *
 * The only motion is hover: pick up a tool and its use appears in the fixed
 * slot under the heading. Nothing moves with scroll, because nothing here is
 * worth a camera move.
 */
export function Tech() {
  const [hovered, setHovered] = useState<{ name: string; use: string } | null>(null);

  return (
    <section id="tech" className={styles.section}>
      <Container>
        <Reveal className={styles.head}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowRule} />
            Built With
          </div>
          <h2 className={styles.title}>The tools behind the craft</h2>
          {/* Reserved slot: it holds its height whether or not anything is
              hovered, so the list below never jumps. */}
          <p className={styles.readout}>
            {hovered ? (
              <>
                <strong>{hovered.name}</strong>
                <span className={styles.readoutSep}>—</span>
                {hovered.use}
              </>
            ) : (
              <span className={styles.readoutIdle}>
                We pick per project, and we&apos;ll work inside whatever stack your team already
                runs.
              </span>
            )}
          </p>
        </Reveal>

        <div className={styles.rows}>
          {techRails.map((rail, i) => (
            <Reveal key={rail.label} delay={cycleDelay(i, 3)}>
              <div className={styles.row}>
                <div className={styles.rowLabel}>{rail.label}</div>
                <ul className={styles.tools}>
                  {rail.tools.map((tool) => (
                    <li key={tool.name}>
                      <button
                        type="button"
                        className={styles.tool}
                        data-cursor="explore"
                        onPointerEnter={() => setHovered(tool)}
                        onPointerLeave={() => setHovered(null)}
                        onFocus={() => setHovered(tool)}
                        onBlur={() => setHovered(null)}
                      >
                        {tool.name}
                      </button>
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
