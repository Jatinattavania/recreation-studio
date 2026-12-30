import { useEffect, useLayoutEffect, useRef } from 'react';
import { BeforeAfter } from '../components/BeforeAfter';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { TLink, usePageReady } from '../layout/transition';
import { prefersReducedMotion, useMedia } from '../motion/prefs';
import { gsap } from '../motion/scroll';
import type { CaseStudyProject, Project } from '../types/project';
import { inkOn, keepDots } from './ink';
import { ProjectHeroWire } from './HeroWireMedia';
import { kindLabel, ProjectHeroMedia } from './media';
import styles from './ProjectHero.module.css';

function Words({ p, ready }: { p: Project; ready: boolean }) {
  return (
    <>
      <Reveal start={ready} y={12} className={styles.crumbs}>
        <nav aria-label="Breadcrumb">
          <TLink to="/projects">Work</TLink>
          <span aria-hidden="true">/</span>
          <span>{kindLabel[p.kind]}</span>
        </nav>
      </Reveal>
      <div className={styles.row}>
        <SplitText as="h1" id="project-title" className={styles.title} text={p.title} start={ready} delay={60} />
        <Reveal start={ready} delay={280} y={16} className={styles.sub}>
          <p>{keepDots(p.cat)}</p>
        </Reveal>
      </div>
    </>
  );
}

/**
 * A case study opens on two heroes with a divider to drag between them: the
 * finished site on the client's colour, and, underneath, what it had to fix
 * and the same homepage as a wireframe on drafting paper. It starts on the
 * finished side alone, which is what the card-to-page cut leaves on screen,
 * and the divider glides in once the page is the visitor's.
 */
function CaseHero({ p, ready }: { p: CaseStudyProject; ready: boolean }) {
  const phone = useMedia('(max-width: 767px)');
  return (
    <BeforeAfter
      className={styles.compare}
      start={ready}
      from={1}
      rest={phone ? 0.64 : 0.655}
      after={{
        tag: 'Finished',
        name: `the finished ${p.title} site`,
        tone: inkOn(p.ground) === 'dark' ? 'light' : 'dark',
        groundStyle: { background: p.ground },
        children: (
          <>
            <div className={styles.media} data-drift="media">
              <ProjectHeroMedia slug={p.slug} />
            </div>
            <div className={styles.text} data-drift="text">
              <Words p={p} ready={ready} />
            </div>
          </>
        ),
      }}
      before={{
        tag: 'Wireframe',
        name: 'its wireframe',
        tone: 'light',
        groundClass: styles.paper,
        children: (
          <>
            <div className={styles.media} data-drift="media">
              <ProjectHeroWire p={p} />
            </div>
            <div className={`${styles.text} ${styles.brief}`} data-drift="text">
              <p className={styles.briefTitle}>{p.before}</p>
              <p className={styles.briefNote}>The same homepage, reduced to a wireframe.</p>
            </div>
          </>
        ),
      }}
    />
  );
}

/**
 * The top of every project page: the same picture the card showed, now filling
 * the screen, with the name over it. As the page scrolls the picture drifts
 * down behind the next section, which slides up over it.
 */
export function ProjectHero({ p }: { p: Project }) {
  const ready = usePageReady();
  const section = useRef<HTMLElement>(null);
  const text = useRef<HTMLDivElement>(null);
  const tone = inkOn(p.kind === 'case-study' ? p.ground : undefined);

  /* The board image starts under the title block, however many lines the
     title takes: the block's height goes to --hero-text for the media. */
  useLayoutEffect(() => {
    const el = text.current;
    const host = section.current;
    if (!el || !host) return;
    const set = () => host.style.setProperty('--hero-text', `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = section.current;
    if (prefersReducedMotion() || !el) return;
    const st = { trigger: el, start: 'top top', end: 'bottom top', scrub: true };
    const a = gsap.to(el.querySelectorAll('[data-drift="media"]'), { yPercent: 22, ease: 'none', scrollTrigger: st });
    const b = gsap.to(el.querySelectorAll('[data-drift="text"]'), {
      yPercent: -36,
      opacity: 0,
      ease: 'none',
      scrollTrigger: { ...st, end: '70% top' },
    });
    return () => {
      [a, b].forEach((t) => {
        t.scrollTrigger?.kill();
        t.kill();
      });
    };
  }, [p.slug]);

  return (
    <section
      ref={section}
      className={styles.hero}
      data-theme={tone === 'dark' ? 'light' : 'dark'}
      data-kind={p.kind}
      aria-labelledby="project-title"
    >
      {p.kind === 'case-study' ? (
        <CaseHero key={p.slug} p={p} ready={ready} />
      ) : (
        <>
          <div className={styles.media} data-drift="media">
            <ProjectHeroMedia slug={p.slug} />
          </div>
          <div ref={text} className={styles.text} data-drift="text">
            <Words p={p} ready={ready} />
          </div>
        </>
      )}
    </section>
  );
}
