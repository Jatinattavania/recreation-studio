import { useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type RefObject } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Marquee } from '../components/Marquee';
import { SplitText } from '../components/SplitText';
import { Stage } from '../components/Stage';
import { menuLinks, site } from '../data/site';
import { useCopy } from '../hooks/useCopy';
import { useStudioTime } from '../hooks/useStudioTime';
import { COVERED } from '../lib/events';
import { useInView } from '../motion/hooks';
import { prefersReducedMotion } from '../motion/prefs';
import { getLenis, gsap, scrollState, scrollToTop } from '../motion/scroll';
import type { StudioScene } from '../three/scene';
import { FooterWordmark } from './FooterWordmark';
import { TLink } from './transition';
import styles from './Footer.module.css';

const DISCIPLINES = ['Brand identity', 'Websites', 'UI/UX', 'Motion & film', 'Print', 'Social'];

const LOCAL = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit' });

/** The visitor's own clock, and how far it sits from the studio's (India, UTC+5:30). */
function useVisitorTime() {
  const read = () => {
    const now = new Date();
    const diff = 330 + now.getTimezoneOffset();
    const h = Math.floor(Math.abs(diff) / 60);
    const m = Math.abs(diff) % 60;
    const span = [h ? `${h}h` : '', m ? `${m}m` : ''].filter(Boolean).join(' ');
    const gap =
      diff === 0 ? 'Same time as the studio' : diff > 0 ? `The studio is ${span} ahead of you` : `The studio is ${span} behind you`;
    return { time: LOCAL.format(now), gap };
  };
  const [state, setState] = useState(read);
  useEffect(() => {
    const id = setInterval(() => setState(read()), 15000);
    return () => clearInterval(id);
  }, []);
  return state;
}

function Play() {
  return (
    <svg className={styles.sep} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 3.6v12.8c0 .7.8 1.1 1.4.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4C5.8 2.5 5 2.9 5 3.6Z" fill="currentColor" />
    </svg>
  );
}

/** Back to the top, with a ring that fills as the page is read. */
function TopButton() {
  const ring = useRef<SVGCircleElement>(null);
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      raf = 0;
      const { y, max } = scrollState();
      const p = max > 0 ? Math.min(1, y / max) : 0;
      ring.current?.style.setProperty('stroke-dashoffset', String(100 - p * 100));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    draw();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <button type="button" className={styles.top} onClick={() => scrollToTop(false)}>
      Back to top
      <span className={styles.topDial} aria-hidden="true">
        <svg viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="18" pathLength={100} className={styles.topTrack} />
          <circle ref={ring} cx="20" cy="20" r="18" pathLength={100} className={styles.topRing} />
        </svg>
        <Icon name="arrow-up" size={16} />
      </span>
    </button>
  );
}

/**
 * The invitation holds the screen while the glass panel climbs over it: the
 * invitation draws back a little, and the panel, edge to edge as it enters,
 * settles in from the sides with its corners rounded. Under reduced motion
 * both simply follow each other down the page.
 */
function useGlass(
  footer: RefObject<HTMLElement>,
  invite: RefObject<HTMLElement>,
  scene: RefObject<HTMLElement>,
  panel: RefObject<HTMLElement>,
  off: boolean,
) {
  /* an invitation taller than the screen sticks by its foot, not its head */
  useLayoutEffect(() => {
    const el = invite.current;
    if (!el) return;
    const set = () => el.style.setProperty('--stick', `${Math.min(0, window.innerHeight - el.offsetHeight)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    window.addEventListener('resize', set);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', set);
    };
  }, [invite, off]);

  useEffect(() => {
    const [f, s, p] = [footer.current, scene.current, panel.current];
    if (off || prefersReducedMotion() || !f || !s || !p) return;
    const wide = () => window.innerWidth / Math.max(1, p.offsetWidth);
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: p,
        start: 'top bottom',
        end: () => `+=${Math.min(p.offsetHeight, window.innerHeight)}`,
        scrub: true,
        invalidateOnRefresh: true,
        /* Once the glass is over the board, what lies under it stands still: a
           blur of a still picture is worked out once, not on every frame. */
        onUpdate: (self) => {
          const covered = self.progress > 0.5;
          if (covered === s.hasAttribute('data-covered')) return;
          s.toggleAttribute('data-covered', covered);
          window.dispatchEvent(new Event(COVERED));
        },
      },
    });
    tl.fromTo(s, { scale: 1 }, { scale: 0.88, duration: 1 }, 0);
    tl.fromTo(
      p,
      { scale: wide, borderRadius: 0 },
      { scale: 1, borderRadius: () => getComputedStyle(f).getPropertyValue('--glass-r'), duration: 1 },
      0,
    );
    return () => {
      tl.scrollTrigger?.kill();
      tl.revert();
      s.removeAttribute('data-covered');
    };
  }, [footer, scene, panel, off]);
}

/**
 * Every page ends here: the invitation (whose 3D board claps when the button
 * is hovered) over a band of what the studio makes, then a frosted panel that
 * slides up across them with the ways to reach us, both clocks, and the
 * wordmark, whose letters lift under the pointer. On /contact the invitation
 * is dropped and the panel stands on its own.
 */
export function Footer({ compact }: { compact?: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const invite = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { margin: '400px 0px 400px 0px' });
  const scene = useRef<StudioScene | null>(null);
  const [copied, copy] = useCopy();
  const studioTime = useStudioTime();
  const visitor = useVisitorTime();
  const year = new Date().getFullYear();
  useGlass(ref, invite, stage, panel, !!compact);

  /* Tabbing back to a button the panel has already covered uncovers it. */
  const uncover = (e: FocusEvent) => {
    const [i, p] = [ref.current, panel.current];
    if (!i || !p || e.target.getBoundingClientRect().bottom < p.getBoundingClientRect().top) return;
    const y = i.getBoundingClientRect().top + window.scrollY;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
    else window.scrollTo(0, y);
  };

  const band = (
    <div className={styles.band} aria-hidden="true">
      <Marquee speed={44} label="What the studio makes">
        {DISCIPLINES.map((d, i) => (
          <span key={d} className={styles.bandItem} data-outline={i % 2 === 1 || undefined}>
            {d}
            <Play />
          </span>
        ))}
      </Marquee>
    </div>
  );

  return (
    <footer ref={ref} className={styles.footer} data-theme="dark" data-compact={compact || undefined}>
      {compact ? (
        band
      ) : (
        <section ref={invite} className={styles.invite} aria-labelledby="footer-title" onFocus={uncover}>
          <div ref={stage} className={styles.scene}>
            <div className={styles.inviteText}>
              <SplitText as="h2" id="footer-title" className={styles.title} text={'Have a project\nin mind?'} />
              <p className={styles.lede}>Tell us what you're making. {site.replyPromise}</p>
              <div className={styles.inviteActions}>
                <Button to="/contact" size="lg" magnetic onPointerEnter={() => scene.current?.clap()}>
                  Start a project
                </Button>
                <button
                  type="button"
                  className={styles.mail}
                  onClick={() => {
                    copy(site.email);
                    scene.current?.clap();
                  }}
                  aria-label={`Copy ${site.email}`}
                >
                  <span className={styles.mailRoll} data-copied={copied || undefined}>
                    <span>{site.email}</span>
                    <span aria-hidden="true">Copied to your clipboard</span>
                  </span>
                  <Icon name={copied ? 'check' : 'copy'} size={18} />
                </button>
              </div>
            </div>
            <div className={styles.markStage}>
              {near && (
                <Stage
                  variant="mark"
                  globalPointer
                  label="The ReCreation Studio clapperboard, in 3D"
                  onScene={(s) => {
                    scene.current = s;
                  }}
                />
              )}
            </div>
            {band}
          </div>
        </section>
      )}

      <div ref={panel} className={styles.panel}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <p className={styles.label}>Write to us</p>
            <a className={styles.big} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className={styles.small}>{site.replyPromise}</p>
          </div>
          <nav className={styles.col} aria-label="Footer">
            <p className={styles.label}>Pages</p>
            <ul className={styles.list}>
              {menuLinks.map((l) => (
                <li key={l.to}>
                  <TLink to={l.to} className={styles.link}>
                    <span className={styles.roll}>
                      <span data-text={l.label}>{l.label}</span>
                    </span>
                    <Icon name="arrow-right" size={14} className={styles.linkArrow} />
                  </TLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.col}>
            <p className={styles.label}>Elsewhere</p>
            <ul className={styles.list}>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a className={styles.link} href={s.href} target="_blank" rel="noopener noreferrer">
                    <span className={styles.roll}>
                      <span data-text={s.label}>{s.label}</span>
                    </span>
                    <Icon name="arrow-up-right" size={14} className={styles.linkArrowUp} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.col}>
            <p className={styles.label}>Studio time</p>
            <p className={styles.time}>
              <span className={styles.clock}>
                {studioTime.slice(0, 2)}
                <span className={styles.colon}>:</span>
                {studioTime.slice(3)}
              </span>
              <span className={styles.zone}>India · IST</span>
            </p>
            <p className={styles.small}>
              Your time is {visitor.time}. {visitor.gap}.
            </p>
          </div>
        </div>

        <div className={styles.wordmark}>
          <FooterWordmark />
        </div>

        <div className={styles.bar}>
          <p>© {year} ReCreation Studio</p>
          <p className={styles.barMid}>Brand, web and film. Every project made from scratch.</p>
          <TopButton />
        </div>
      </div>
    </footer>
  );
}
