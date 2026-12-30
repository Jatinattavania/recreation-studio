import { useEffect, useMemo, useRef, useState } from 'react';
import { WORDMARK, WORDMARK_TRANSFORM, WORDMARK_VIEWBOX } from '../brand/logoData';
import { hasFinePointer, prefersReducedMotion } from '../motion/prefs';
import styles from './Footer.module.css';

/* The traced wordmark is one compound path for RECREATION. Its sub-paths are
   split and grouped by the letter they belong to, so each letter can move. */
function splitLetters(d: string) {
  const parts = d
    .split(/(?=M)/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      const n = (p.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
      const xs = n.filter((_, i) => i % 2 === 0);
      return { d: p, x0: Math.min(...xs), x1: Math.max(...xs) };
    })
    .sort((a, b) => a.x0 - b.x0);
  const letters: { d: string; x0: number; x1: number }[] = [];
  for (const p of parts) {
    const last = letters[letters.length - 1];
    if (last && p.x0 <= last.x1 + 2) {
      last.d += ` ${p.d}`;
      last.x1 = Math.max(last.x1, p.x1);
    } else letters.push({ ...p });
  }
  return letters;
}

/**
 * The wordmark across the foot of every page. The letters rise into place as
 * it comes into view, and on a fine pointer each one lifts as the pointer
 * passes over it, like keys under a hand.
 */
export function FooterWordmark() {
  const letters = useMemo(() => splitLetters(WORDMARK[0]), []);
  const root = useRef<SVGSVGElement>(null);
  const keys = useRef<(SVGGElement | null)[]>([]);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const svg = root.current;
    if (!svg || !hasFinePointer() || prefersReducedMotion()) return;
    const lift = letters.map(() => 0);
    const goal = letters.map(() => 0);
    let centres: number[] = [];
    let width = 1;
    let raf = 0;
    const measure = () => {
      centres = keys.current.map((k) => {
        const r = k?.getBoundingClientRect();
        return r ? r.left + r.width / 2 : 0;
      });
      const r = svg.getBoundingClientRect();
      width = r.width / letters.length;
    };
    const tick = () => {
      let moving = false;
      lift.forEach((v, i) => {
        const next = v + (goal[i] - v) * 0.16;
        lift[i] = next;
        if (Math.abs(goal[i] - next) > 0.05) moving = true;
        const k = keys.current[i];
        if (k) k.style.transform = `translate3d(0, ${(-next).toFixed(2)}px, 0)`;
      });
      raf = moving ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onEnter = () => measure();
    const onMove = (e: PointerEvent) => {
      if (!centres.length) measure();
      centres.forEach((c, i) => {
        const dx = (e.clientX - c) / width;
        goal[i] = 42 * Math.exp(-(dx * dx) / 1.1);
      });
      kick();
    };
    const onLeave = () => {
      goal.fill(0);
      kick();
    };
    svg.addEventListener('pointerenter', onEnter);
    svg.addEventListener('pointermove', onMove);
    svg.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', measure);
    return () => {
      svg.removeEventListener('pointerenter', onEnter);
      svg.removeEventListener('pointermove', onMove);
      svg.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', measure);
      cancelAnimationFrame(raf);
    };
  }, [letters]);

  return (
    <svg
      ref={root}
      className={styles.wordmarkSvg}
      viewBox={WORDMARK_VIEWBOX}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-shown={shown || undefined}
    >
      <g transform={WORDMARK_TRANSFORM} fill="currentColor" fillRule="evenodd">
        {letters.map((l, i) => (
          <g
            key={l.d.slice(0, 32)}
            ref={(el) => {
              keys.current[i] = el;
            }}
            className={styles.key}
          >
            <path d={l.d} className={styles.letter} style={{ transitionDelay: `${i * 55}ms` }} />
          </g>
        ))}
        <path d={WORDMARK[1]} className={styles.studioLine} />
      </g>
    </svg>
  );
}
