import { useEffect, useRef } from 'react';
import { useInView } from '../motion/hooks';
import { prefersReducedMotion } from '../motion/prefs';

/**
 * Counts a figure up from zero the first time it is seen. Any prefix and
 * suffix (★, %, +, a unit) stay put; under reduced motion it simply shows.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref);
  useEffect(() => {
    const el = ref.current;
    const m = value.match(/^([^\d]*)([\d][\d.,]*)(.*)$/);
    if (!seen || !el || !m || prefersReducedMotion()) return;
    const target = parseFloat(m[2].replace(/,/g, ''));
    const decimals = (m[2].split('.')[1] ?? '').length;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - t0) / 1500);
      const e = 1 - Math.pow(1 - t, 4);
      el.textContent = `${m[1]}${(target * e).toFixed(decimals)}${m[3]}`;
      if (t < 1) raf = requestAnimationFrame(tick);
      else el.textContent = value;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, value]);
  return <span ref={ref}>{value}</span>;
}
