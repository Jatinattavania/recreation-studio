import { useEffect, useLayoutEffect, useRef, type CSSProperties } from 'react';
import { useLocation } from 'react-router-dom';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { menuLinks, site } from '../data/site';
import { useCopy } from '../hooks/useCopy';
import { lockScroll, unlockScroll } from '../motion/scroll';
import { TLink } from './transition';
import styles from './Menu.module.css';

const button = () => document.querySelector<HTMLElement>('[aria-controls="site-menu"]');

/**
 * The phone menu. It opens out of the button that was pressed: the sheet is
 * the button's own colour and starts clipped to the button's outline, so the
 * button itself seems to unfold into the menu and fold back when it closes.
 * From the keyboard it is simply there.
 */
export function Menu({
  open,
  instant,
  tone,
  onClose,
}: {
  open: boolean;
  /** Opened or closed from the keyboard: no animation. */
  instant: boolean;
  /** The button's own colour when it was pressed. */
  tone: 'dark' | 'light';
  onClose: () => void;
}) {
  const { pathname } = useLocation();
  const sheet = useRef<HTMLDivElement>(null);
  const [copied, copy] = useCopy();

  /* where the button stands inside the sheet, for the clip to start from */
  useLayoutEffect(() => {
    const el = sheet.current;
    if (!el) return;
    const measure = () => {
      const b = button()?.getBoundingClientRect();
      if (!b || !b.width) return;
      const s = el.getBoundingClientRect();
      el.style.setProperty('--ot', `${b.top - s.top}px`);
      el.style.setProperty('--or', `${s.right - b.right}px`);
      el.style.setProperty('--ob', `${s.bottom - b.bottom}px`);
      el.style.setProperty('--ol', `${b.left - s.left}px`);
      el.style.setProperty('--oround', `${b.height / 2}px`);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [open, pathname]);

  /* the nav bar takes over on wider screens */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 900px)');
    const wide = () => mq.matches && onClose();
    mq.addEventListener('change', wide);
    return () => mq.removeEventListener('change', wide);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    lockScroll();
    /* the button lives in the header, so the focus loop includes it */
    const toggle = button();
    const t = setTimeout(
      () => sheet.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true }),
      instant ? 0 : 420,
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && sheet.current) {
        const items = [toggle, ...sheet.current.querySelectorAll<HTMLElement>('a, button')].filter(
          (el): el is HTMLElement => !!el,
        );
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      unlockScroll();
      /* closing hands focus back to the button that opened the menu */
      const active = document.activeElement;
      if (!active || active === document.body || sheet.current?.contains(active)) toggle?.focus({ preventScroll: true });
    };
    // `instant` is read once, as the menu opens
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, onClose]);

  const current = (to: string) => (to === '/' ? pathname === '/' : pathname.startsWith(to));

  return (
    <div className={styles.menu} data-open={open || undefined} data-instant={instant || undefined}>
      <div className={styles.scrim} onClick={onClose} aria-hidden="true" />
      <div
        ref={sheet}
        id="site-menu"
        className={styles.sheet}
        data-theme={tone}
        data-lenis-prevent=""
        role="dialog"
        aria-modal={open || undefined}
        aria-label="Site menu"
        aria-hidden={!open}
        {...({ inert: open ? undefined : '' } as object)}
      >
        <nav aria-label="Pages">
          <ul className={styles.links}>
            {menuLinks.map((link, i) => (
              <li key={link.to} className={styles.item} style={{ '--i': i } as CSSProperties}>
                <TLink
                  to={link.to}
                  className={styles.link}
                  aria-current={current(link.to) ? 'page' : undefined}
                  onClick={onClose}
                >
                  {link.label}
                  {link.count !== undefined && <sup className={styles.count}>{link.count}</sup>}
                </TLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={`${styles.foot} ${styles.item}`} style={{ '--i': menuLinks.length } as CSSProperties}>
          <Button to="/contact" size="lg" onClick={onClose} className={styles.cta}>
            Start a project
          </Button>
          <button type="button" className={styles.email} onClick={() => copy(site.email)} aria-label={`Copy ${site.email}`}>
            <span>{copied ? 'Copied to your clipboard' : site.email}</span>
            <Icon name={copied ? 'check' : 'copy'} size={18} />
          </button>
          <ul className={styles.socials}>
            {site.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className={styles.social}>
                  {s.label}
                  <Icon name="arrow-up-right" size={16} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
