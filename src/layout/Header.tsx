import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { Glide } from '../components/Glide';
import { Icon } from '../components/Icon';
import { Logo } from '../components/Logo';
import { menuLinks } from '../data/site';
import { REGROUND } from '../lib/events';
import { useMedia } from '../motion/prefs';
import { scrollState } from '../motion/scroll';
import { TLink, useBack } from './transition';
import styles from './Header.module.css';

/* Home is the logo and Contact is the button, so the bar holds the rest. */
const navLinks = menuLinks.filter((l) => l.to !== '/' && l.to !== '/contact');

type Tone = 'dark' | 'light';
type Tones = { start: Tone; mid: Tone; end: Tone };

/**
 * The fixed header. On desktop it is a nav bar: the logo, the pages in a pill
 * with a second pill that glides to whatever the pointer is on and rests on
 * the current page, and the primary action. The bar's bottom edge fills
 * as the page is read. Phones keep a menu that grows out of its own button.
 * On a project page a Close button takes the visitor back to where they
 * opened it. The logo, the bar and the buttons each read the ground beneath
 * them, because a before/after hero can put white under one and black under
 * another.
 */
export function Header({
  menuOpen,
  onMenu,
}: {
  menuOpen: boolean;
  /** The button's own colour, for the sheet that grows out of it, and whether a key pressed it. */
  onMenu: (sheet: Tone, fromKeys: boolean) => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);
  const actions = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const { pathname } = useLocation();
  const back = useBack();
  const [tones, setTones] = useState<Tones>({ start: 'dark', mid: 'dark', end: 'dark' });
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isProject = pathname.startsWith('/projects/');
  /* on a phone the menu's sheet reaches across the logo too */
  const phone = useMedia('(max-width: 560px)');

  /*
   * Two jobs at two speeds. Every frame of a scroll only moves the reading bar,
   * from numbers the scroll driver already has. Looking at what lies under the
   * header makes the browser find elements at a point, so that happens at most
   * eight times a second, between frames.
   */
  useEffect(() => {
    let lastY = scrollState().y;
    let raf = 0;
    let look: ReturnType<typeof setTimeout> | undefined;
    let shown: Tones = { start: 'dark', mid: 'dark', end: 'dark' };
    let first = true;

    const read = () => {
      look = undefined;
      const header = ref.current;
      if (!header) return;
      const h = header.offsetHeight;
      const toneAt = (x: number, was: Tone): Tone => {
        for (const el of document.elementsFromPoint(x, h / 2)) {
          if (header.contains(el)) continue;
          const ground = el.closest<HTMLElement>('[data-theme]');
          /* the menu's own sheet is not the page */
          if (!ground || ground.id === 'site-menu') continue;
          return ground.dataset.theme === 'light' ? 'light' : 'dark';
        }
        return was;
      };
      const b = brand.current?.getBoundingClientRect();
      const a = actions.current?.getBoundingClientRect();
      const next = {
        start: toneAt(b ? b.left + Math.min(b.width, 60) / 2 : 40, shown.start),
        mid: toneAt(window.innerWidth / 2, shown.mid),
        end: toneAt(a ? Math.max(a.left + 24, a.right - 60) : window.innerWidth - 40, shown.end),
      };
      if (!first && next.start === shown.start && next.mid === shown.mid && next.end === shown.end) return;
      first = false;
      shown = next;
      setTones(next);
    };
    const lookSoon = () => {
      look ??= setTimeout(read, 120);
    };

    const move = () => {
      raf = 0;
      const { y, max } = scrollState();
      setScrolled(y > 40);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 160);
        lastY = y;
      }
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      lookSoon();
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(move);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener(REGROUND, lookSoon);
    const t = setTimeout(() => {
      move();
      read();
    }, 60);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener(REGROUND, lookSoon);
      cancelAnimationFrame(raf);
      clearTimeout(look);
      clearTimeout(t);
    };
  }, [pathname]);

  useEffect(() => setHidden(false), [pathname]);

  /* bars that stick under the header (the Process timeline) move up into its
     place while it is away */
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute('data-header-away', hidden && !menuOpen);
    return () => root.removeAttribute('data-header-away');
  }, [hidden, menuOpen]);

  /* Esc leaves a project page, unless something on it has the key. */
  useEffect(() => {
    if (!isProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented || menuOpen) return;
      if (document.querySelector('[aria-modal="true"]')) return;
      const t = e.target as HTMLElement | null;
      if (t && /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      back('/projects', { instant: true });
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isProject, menuOpen, back]);

  const current = (to: string) => pathname === to || pathname.startsWith(`${to}/`);
  const page = navLinks.find((l) => current(l.to))?.to ?? null;
  /* the open menu is a sheet in the button's own colour, so what sits on it reverses */
  const flip = (t: Tone): Tone => (t === 'dark' ? 'light' : 'dark');
  const sheet = flip(tones.end);

  return (
    <header
      ref={ref}
      className={[styles.header, hidden && !menuOpen ? styles.hidden : '', scrolled ? styles.scrolled : ''].join(' ')}
      data-menu={menuOpen || undefined}
    >
      <TLink
        ref={brand}
        to="/"
        className={styles.brand}
        data-tone={menuOpen && phone ? sheet : tones.start}
        aria-label="ReCreation Studio, home"
      >
        <Logo variant="lockup" className={styles.lockup} label={null} />
        <Logo variant="mark" className={styles.mark} label={null} />
        {/* once the page moves, the mark sits in a solid chip */}
        <span className={styles.chip} aria-hidden="true">
          <Logo variant="mark" className={styles.chipMark} label={null} />
        </span>
      </TLink>

      <nav className={styles.nav} data-tone={tones.mid} aria-label="Main">
        <Glide
          items={navLinks.map((l) => ({
            key: l.to,
            label: (
              <>
                {l.to === page && <span className={styles.navMark} aria-hidden="true" />}
                {l.label}
                {l.count !== undefined && <sup className={styles.navCount}>{l.count}</sup>}
              </>
            ),
          }))}
          active={page}
          follow
          itemClassName={styles.navLink}
        >
          {(l, props) => (
            <TLink key={l.key} to={l.key} aria-current={l.key === page ? 'page' : undefined} {...props}>
              {l.label}
            </TLink>
          )}
        </Glide>
        <span ref={bar} className={styles.progress} aria-hidden="true" />
      </nav>

      <div ref={actions} className={styles.actions} data-tone={menuOpen ? sheet : tones.end}>
        {isProject && (
          <button
            type="button"
            className={styles.close}
            onClick={() => back('/projects')}
            aria-label="Close the project and go back"
          >
            <span className={styles.closeLabel} aria-hidden="true">
              Close
            </span>
            <span className={styles.closeIcon} aria-hidden="true">
              <Icon name="close" size={18} />
            </span>
          </button>
        )}
        {/* On the brief page itself the button would only point back at the page. */}
        {pathname !== '/contact' && (
          <Button to="/contact" size="md" className={styles.cta} icon="arrow-right">
            Start a project
          </Button>
        )}
        <button
          type="button"
          className={styles.menuBtn}
          onClick={(e) => onMenu(sheet, e.detail === 0)}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          data-open={menuOpen || undefined}
        >
          <span className={styles.menuLabel} aria-hidden="true">
            <span className={styles.menuRoll}>
              <span>Menu</span>
              <span>Close</span>
            </span>
          </span>
          <span className={styles.dots} aria-hidden="true">
            <i />
            <i />
          </span>
          <span className="sr-only">{menuOpen ? 'Close the menu' : 'Open the menu'}</span>
        </button>
      </div>
    </header>
  );
}
