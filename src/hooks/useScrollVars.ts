import { useEffect, useRef, useState } from 'react';
import { elementProgress, onScrollFrame } from '../lib/stage/scroll';

/**
 * Publishes an element's own scroll progress as a CSS custom property on it.
 *
 * The value lands on the node as `--p` (0 → 1) every frame and CSS does the
 * rest, so no React render is involved in the motion at all. Read it in the
 * stylesheet like any other variable:
 *
 * ```css
 * .thing { transform: translateY(calc((0.5 - var(--p)) * 40px)); }
 * ```
 *
 * **Never put a `transition` on a property driven by `--p`.** The value changes
 * every frame, so a transition restarts every frame and the element spends its
 * life chasing a target it never reaches — that was the mushy, laggy feel in
 * the first pass at these sections. Scroll-linked means scroll *is* the timing
 * function; transitions are for discrete state changes only.
 */
export function useScrollVars<T extends HTMLElement>(mode: 'pin' | 'cross' = 'cross') {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let last = -1;
    return onScrollFrame(() => {
      const p = elementProgress(el, mode);
      /* Skip the write when nothing moved — style writes invalidate style. */
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      el.style.setProperty('--p', p.toFixed(4));
    });
  }, [mode]);

  return ref;
}

/**
 * Which of `count` steps an element's progress is currently on.
 *
 * This is the one place scroll is allowed to reach React, because the value is
 * discrete: it changes a handful of times across a whole section, not sixty
 * times a second. `--p` still lands on the node for the continuous motion, so a
 * pinned section gets both — smooth CSS movement and a step index for swapping
 * content.
 */
export function useActiveStep<T extends HTMLElement>(count: number, mode: 'pin' | 'cross' = 'pin') {
  const ref = useRef<T | null>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let lastP = -1;
    let lastStep = -1;

    return onScrollFrame(() => {
      const p = elementProgress(el, mode);

      if (Math.abs(p - lastP) >= 0.0005) {
        lastP = p;
        el.style.setProperty('--p', p.toFixed(4));
      }

      const next = Math.max(0, Math.min(count - 1, Math.floor(p * count)));
      if (next !== lastStep) {
        lastStep = next;
        el.style.setProperty('--step', String(next));
        setStep(next);
      }
    });
  }, [count, mode]);

  return { ref, step };
}
