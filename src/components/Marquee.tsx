import { useEffect, useRef, type ReactNode } from 'react';
import { COVERED } from '../lib/events';
import { prefersReducedMotion } from '../motion/prefs';
import { scrollVelocity } from '../motion/scroll';
import styles from './Marquee.module.css';

/**
 * An endless row that drifts sideways, turns with the scroll direction and
 * speeds up while the page is moving. Paused off screen. Still under reduced
 * motion (it wraps instead).
 */
export function Marquee({
  children,
  speed = 50,
  reverse = false,
  className,
  label,
}: {
  children: ReactNode;
  /** px per second at rest */
  speed?: number;
  reverse?: boolean;
  className?: string;
  label?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    const box = root.current;
    if (!el || !box || prefersReducedMotion()) return;
    const group = el.firstElementChild as HTMLElement | null;
    if (!group) return;
    let x = 0;
    let dir = reverse ? 1 : -1;
    let last = 0;
    let raf = 0;
    let visible = false;
    let w = 0;
    const ro = new ResizeObserver(() => {
      w = group.offsetWidth;
    });
    ro.observe(group);
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const v = scrollVelocity();
      if (Math.abs(v) > 0.5) dir = (v > 0 ? -1 : 1) * (reverse ? -1 : 1);
      /* px a second, so the row runs at one speed on every screen */
      x += dir * dt * (speed + Math.min(Math.abs(v) * 30, 840));
      if (w > 0) {
        if (x <= -w) x += w;
        if (x > 0) x -= w;
      }
      el.style.transform = `translate3d(${x}px,0,0)`;
    };
    const wake = () => {
      const on = visible && !box.closest('[data-covered]');
      if (on === raf > 0) return;
      cancelAnimationFrame(raf);
      last = 0;
      raf = on ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      wake();
    });
    io.observe(box);
    window.addEventListener(COVERED, wake);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener(COVERED, wake);
    };
  }, [speed, reverse]);

  return (
    <div ref={root} className={[styles.marquee, className].filter(Boolean).join(' ')} aria-label={label} role={label ? 'marquee' : undefined}>
      <div ref={track} className={styles.track}>
        <div className={styles.group}>
          {children}
          {children}
        </div>
        <div className={styles.group} aria-hidden="true">
          {children}
          {children}
        </div>
      </div>
    </div>
  );
}
