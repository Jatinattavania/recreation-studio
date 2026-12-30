import { useLayoutEffect, useRef } from 'react';
import { Button } from '../../components/Button';
import { SplitText } from '../../components/SplitText';
import { projects } from '../../data/projects';
import { useInView, useVelocityTilt } from '../../motion/hooks';
import { prefersReducedMotion } from '../../motion/prefs';
import { gsap } from '../../motion/scroll';
import { ProjectCard } from '../../project/ProjectCard';
import styles from './FilmStrip.module.css';

/* the frames lean into the strip's own movement */
const lean = (t: number) => `perspective(1200px) rotateY(${(t * -14).toFixed(2)}deg) skewX(${(t * -2).toFixed(2)}deg)`;

const films = projects.filter((p) => p.kind === 'reel');

/**
 * The films on a strip. On wide screens the section holds still and the
 * strip runs sideways as you scroll down, its frames leaning into the speed;
 * on phones it is a swipeable row.
 */
export function FilmStrip() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  /* The strip moves sideways faster than lazy loading looks ahead, so the
     stills are fetched together once the section is a screen away. */
  const near = useInView(section, { margin: '100% 0px 100% 0px' });
  useVelocityTilt(track, lean);

  /*
   * Pinning wraps the pinned node in a spacer element. The pinned node is an
   * inner stage, never the section React owns, and the pin is undone in a
   * layout effect, so React never looks for a node that GSAP has moved.
   */
  useLayoutEffect(() => {
    const el = stage.current;
    const row = track.current;
    if (!el || !row || prefersReducedMotion() || window.innerWidth < 900) return;
    const distance = () => Math.max(0, row.scrollWidth - row.clientWidth);
    const tween = gsap.to(row, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        /* the strip travels a third faster than the page scrolls, so the
           pinned stretch stays short */
        end: () => `+=${distance() * 0.75}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section ref={section} className={styles.films} data-theme="dark" data-light="sides" aria-labelledby="films-title">
      <div ref={stage} className={styles.stage}>
        <div className={styles.head}>
          <SplitText as="h2" id="films-title" className={styles.title} text="Motion & film" />
          <div className={styles.side}>
            <p>Product intros, logo stings, ads and edits, cut for the screen they play on.</p>
            <Button to="/projects" variant="secondary">
              {`All ${films.length} films`}
            </Button>
          </div>
        </div>
        <div className={styles.viewport}>
          <div ref={track} className={styles.track}>
            {films.map((p) => (
              <ProjectCard key={p.slug} p={p} ratio="16 / 10" className={styles.card} eager={near} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
