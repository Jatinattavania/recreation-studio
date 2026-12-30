import { useEffect, useState, type RefObject } from 'react';
import { gsap, ScrollTrigger, scrollVelocity } from './scroll';
import { hasFinePointer, isLowPower, prefersReducedMotion } from './prefs';

/** True once the element has come into view (and stays true when `once`). */
export function useInView<T extends Element>(
  ref: RefObject<T>,
  { once = true, margin = '0px 0px -12% 0px', threshold = 0 } = {},
) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin: margin, threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, once, margin, threshold]);
  return inView;
}

/**
 * Moves an element against the scroll: `amount` percent of its own height,
 * from +amount as it enters to -amount as it leaves. Off under reduced motion.
 */
export function useParallax<T extends HTMLElement>(ref: RefObject<T>, amount = 8, scale = 1) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      el,
      { yPercent: amount, scale },
      {
        yPercent: -amount,
        scale,
        ease: 'none',
        scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, amount, scale]);
}

/**
 * Scroll progress of an element through the viewport, 0 when its top meets the
 * viewport bottom and 1 when its bottom leaves the top. Calls back each frame
 * the scroll moves; no React state, so it is cheap.
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T>,
  onProgress: (p: number) => void,
  { start = 'top bottom', end = 'bottom top' } = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start,
      end,
      onUpdate: (self) => onProgress(self.progress),
      onRefresh: (self) => onProgress(self.progress),
    });
    return () => st.kill();
    // onProgress is expected to be stable (a ref-backed setter)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, start, end]);
}

/**
 * Velocity tilt: the faster the page is scrolled, the further the cards
 * (`article`) in `ref` lean into the movement, and they settle upright when it
 * stops. `lean` turns -1..1 into a transform. Each child on screen is moved
 * directly: a shared CSS variable would make the browser work out the style of
 * everything inside every card again on each frame. Upright cards carry no
 * transform at all, so they cost nothing. Mouse and trackpad only; off under
 * reduced motion.
 */
export function useVelocityTilt<T extends HTMLElement>(ref: RefObject<T>, lean: (t: number) => string) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || !hasFinePointer() || isLowPower()) return;
    const near = new Set<HTMLElement>();
    let at = 0;
    let shown = 0;
    const tick = () => {
      const goal = Math.max(-1, Math.min(1, scrollVelocity() / 60));
      at += (goal - at) * (Math.abs(goal) > Math.abs(at) ? 0.16 : 0.09);
      if (Math.abs(at) < 0.004) at = 0;
      if (at === shown || (at !== 0 && Math.abs(at - shown) < 0.004)) return;
      shown = at;
      const move = at ? lean(at) : '';
      near.forEach((c) => {
        c.style.transform = move;
      });
    };
    const io = new IntersectionObserver((entries) => {
      const had = near.size > 0;
      entries.forEach(({ target, isIntersecting }) => {
        const c = target as HTMLElement;
        if (isIntersecting) {
          c.style.transform = shown ? lean(shown) : '';
          near.add(c);
        } else if (near.delete(c)) c.style.transform = '';
      });
      if (near.size > 0 === had) return;
      if (had) gsap.ticker.remove(tick);
      else gsap.ticker.add(tick);
    });
    const watch = () => el.querySelectorAll('article').forEach((c) => io.observe(c));
    watch();
    /* a filter changes which cards there are */
    const mo = new MutationObserver(watch);
    mo.observe(el, { childList: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      gsap.ticker.remove(tick);
      near.forEach((c) => {
        c.style.transform = '';
      });
    };
  }, [ref, lean]);
}

/**
 * Pulls an element toward the pointer while the pointer is near it, and lets
 * it spring back on leave. Fine pointers only, off under reduced motion.
 */
export function useMagnetic<T extends HTMLElement>(ref: RefObject<T>, strength = 0.3, reach = 40) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !strength || !hasFinePointer() || prefersReducedMotion()) return;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
    let rect = el.getBoundingClientRect();
    const onEnter = () => {
      rect = el.getBoundingClientRect();
    };
    const onMove = (e: PointerEvent) => {
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      xTo((e.clientX - cx) * strength);
      yTo((e.clientY - cy) * strength);
    };
    const onLeave = () => {
      xTo(0);
      yTo(0);
    };
    const zone = el.parentElement ?? el;
    zone.style.setProperty('--magnet-reach', `${reach}px`);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [ref, strength, reach]);
}
