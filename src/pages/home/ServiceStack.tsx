import { useEffect, useRef, type CSSProperties } from 'react';
import { Button } from '../../components/Button';
import { SplitText } from '../../components/SplitText';
import { ServiceVisual, serviceShape } from '../../components/ServiceVisual';
import { services } from '../../data/services';
import { prefersReducedMotion } from '../../motion/prefs';
import { gsap } from '../../motion/scroll';
import styles from './ServiceStack.module.css';

/**
 * The six services as cards that stack as you scroll: each one pins under
 * the header and the next slides over it, while the one beneath sinks back.
 * Each card is one step of the site's palette, dark to light, so the section
 * walks from night to ice and hands over to the ice section after it.
 */
export function ServiceStack() {
  const stack = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stack.current;
    if (!root || prefersReducedMotion()) return;
    const cards = Array.from(root.querySelectorAll<HTMLElement>('[data-card]'));
    const tweens = cards.slice(0, -1).map((card, i) =>
      gsap.to(card.querySelector('[data-sink]'), {
        scale: 0.93,
        '--shade': 0.6,
        ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 20%', scrub: true },
      }),
    );
    return () =>
      tweens.forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
  }, []);

  return (
    <section className={styles.services} data-theme="dark" data-light="right" aria-labelledby="services-title">
      <div className={styles.head}>
        <SplitText as="h2" id="services-title" className={styles.title} text="What we do" />
        <p className={styles.lede}>
          Six disciplines in one studio, so the brand, the website and the film are made by the same hands and read as
          one.
        </p>
      </div>

      <div ref={stack} className={styles.stack}>
        {services.map((s, i) => (
          <article key={s.key} className={styles.slot} data-card="" style={{ '--i': i } as CSSProperties}>
            <div className={styles.card} data-sink="" data-step={i + 1} data-shape={serviceShape(s.key)}>
              <div className={styles.text}>
                <h3 className={styles.name}>{s.name}</h3>
                <p className={styles.line}>{s.line}</p>
                <p className={styles.desc}>{s.desc}</p>
                <ul className={styles.tags}>
                  {s.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <Button to="/services" variant="secondary" className={styles.more}>
                  Explore services
                </Button>
              </div>
              <div className={styles.visual} data-shape={serviceShape(s.key)}>
                <ServiceVisual service={s.key} />
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
