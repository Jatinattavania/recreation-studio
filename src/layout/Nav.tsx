import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo-mark-light.png';
import { navLinks } from '../data/nav';
import { useNavScroll } from '../hooks/useNavScroll';
import styles from './Nav.module.css';

export function Nav() {
  const scrolled = useNavScroll();
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  /* `/projects/asas-capital` should still light the Projects link, hence the
     prefix match on everything except the home route. */
  const isActive = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  /*
   * One underline that slides between links rather than a separate one per
   * link. It follows the pointer and returns to the current page on leave, so
   * the nav is always showing you where you are *and* where you're about to
   * go. Position is written as CSS variables — no re-render per hover.
   */
  const moveIndicator = (el: HTMLElement | null) => {
    const list = listRef.current;
    if (!list || !el) return;
    list.style.setProperty('--ind-x', `${el.offsetLeft}px`);
    list.style.setProperty('--ind-w', `${el.offsetWidth}px`);
    list.style.setProperty('--ind-on', '1');
  };

  const restIndicator = () => {
    const list = listRef.current;
    if (!list) return;
    const index = navLinks.findIndex((link) => isActive(link.to));
    if (index === -1) {
      /* No nav item matches — the home page, or a 404. Nothing to rest on. */
      list.style.setProperty('--ind-on', '0');
      return;
    }
    moveIndicator(itemRefs.current[index]);
  };

  /* Layout effect: the indicator must be in place before the first paint,
     otherwise it visibly slides in from the left on every route change. */
  useLayoutEffect(() => {
    restIndicator();
  }, [pathname]);

  useEffect(() => {
    const onResize = () => restIndicator();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [pathname]);

  /* Magnetic CTA, same behaviour as the footer's — written to the node so a
     pointer move doesn't cost a render. */
  const magnet = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.2;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.3;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const releaseMagnet = () => {
    if (ctaRef.current) ctaRef.current.style.transform = '';
  };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo} data-cursor="click">
        <span className={styles.logoR}>
          <img src={logo} alt="ReCreation Studio logo" />
        </span>
        <span className={styles.logoName}>
          <span className={styles.logoWord}>ReCreation</span>
          <span className={styles.logoWord}>Studio</span>
        </span>
      </Link>

      <ul className={styles.links} ref={listRef} onPointerLeave={restIndicator}>
        <span className={styles.indicator} aria-hidden="true" />
        {navLinks.map((link, i) => (
          <li key={link.to}>
            <Link
              to={link.to}
              data-cursor={link.cursor}
              aria-current={isActive(link.to) ? 'page' : undefined}
              className={isActive(link.to) ? styles.active : undefined}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              onPointerEnter={(e) => moveIndicator(e.currentTarget)}
              onFocus={(e) => moveIndicator(e.currentTarget)}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link
        to="/contact"
        ref={ctaRef}
        className={styles.cta}
        data-cursor="click"
        onPointerMove={magnet}
        onPointerLeave={releaseMagnet}
      >
        Start a Project
        <span className={styles.ctaArrow}>→</span>
      </Link>

      <button
        type="button"
        className={`${styles.mobileToggle} ${menuOpen ? styles.toggleOpen : ''}`}
        data-cursor="click"
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>

      {menuOpen && (
        <ul className={styles.mobileLinks}>
          {navLinks.map((link, i) => (
            /* Staggered so the sheet unfolds rather than appearing at once. */
            <li key={link.to} style={{ animationDelay: `${i * 45}ms` }}>
              <Link
                to={link.to}
                data-cursor={link.cursor}
                aria-current={isActive(link.to) ? 'page' : undefined}
                className={isActive(link.to) ? styles.active : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li style={{ animationDelay: `${navLinks.length * 45}ms` }}>
            <Link to="/contact" data-cursor="click" onClick={() => setMenuOpen(false)}>
              Start a Project →
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
