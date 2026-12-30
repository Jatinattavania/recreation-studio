import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './prefs';

/*
 * One smooth-scroll driver for the whole site: Lenis eases the wheel, GSAP's
 * ticker drives Lenis, and ScrollTrigger reads Lenis's position. Touch keeps
 * native scrolling (Lenis leaves it alone by default), and reduced motion
 * keeps the browser's own scroll entirely.
 */
gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

export function startSmoothScroll() {
  if (lenis || typeof window === 'undefined' || prefersReducedMotion()) return;
  /* 0.16 settles in about a third of a second: smooth, but the page stays
     under the wheel instead of trailing after it */
  lenis = new Lenis({ lerp: 0.16, smoothWheel: true, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

export function getLenis() {
  return lenis;
}

/** Scroll speed in px per frame, signed. Zero without Lenis. */
export function scrollVelocity() {
  return lenis?.velocity ?? 0;
}

/*
 * Where the page is, and how far it can go, without asking the browser to lay
 * the page out again: Lenis already knows both. Without Lenis the page's
 * length is measured only when it changes.
 */
let length = -1;
export function scrollState() {
  if (lenis) return { y: lenis.scroll, max: Math.max(0, lenis.limit) };
  if (length < 0) {
    const measure = () => {
      length = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    };
    measure();
    new ResizeObserver(measure).observe(document.body);
    window.addEventListener('resize', measure);
  }
  return { y: window.scrollY, max: length };
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate, force: true });
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}

export function scrollToElement(el: HTMLElement, offset = 0) {
  if (lenis) lenis.scrollTo(el, { offset, duration: 1.4 });
  else {
    const top = el.getBoundingClientRect().top + window.scrollY + offset;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
}

/** Moves the page to an absolute scroll position, as the smooth scroll would. */
export function scrollToY(y: number) {
  const reduced = prefersReducedMotion();
  if (lenis) lenis.scrollTo(y, { duration: 1.2, immediate: reduced });
  else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
}

let locks = 0;

/** Stops page scroll under an overlay. Nested locks are counted. */
export function lockScroll() {
  locks += 1;
  if (locks > 1) return;
  lenis?.stop();
  const gap = window.innerWidth - document.documentElement.clientWidth;
  document.documentElement.style.setProperty('--scrollbar-gap', `${gap}px`);
  document.documentElement.style.overflow = 'hidden';
}

export function unlockScroll() {
  locks = Math.max(0, locks - 1);
  if (locks > 0) return;
  document.documentElement.style.overflow = '';
  document.documentElement.style.removeProperty('--scrollbar-gap');
  lenis?.start();
}

export function refreshScroll() {
  ScrollTrigger.refresh();
}

/**
 * Puts the page back at `y` after a route change: Back, Forward, or a close
 * button. A page that has just mounted is still growing (pins, lazy
 * sections), and Lenis still holds the previous page's height, so this
 * re-measures and tries again each frame until the page can hold `y`.
 */
export function restoreScroll(y: number): Promise<void> {
  return new Promise((resolve) => {
    let tries = 0;
    const step = () => {
      tries += 1;
      lenis?.resize();
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      const target = Math.min(y, max);
      if (lenis) lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo(0, target);
      if (Math.abs(window.scrollY - y) < 2 || tries >= 48) {
        ScrollTrigger.update();
        resolve();
        return;
      }
      /* pinned sections add their spacing once ScrollTrigger measures them */
      if (tries === 2 || tries === 10 || tries === 24) ScrollTrigger.refresh();
      requestAnimationFrame(step);
    };
    if (y <= 0) {
      scrollToTop();
      resolve();
      return;
    }
    ScrollTrigger.refresh();
    requestAnimationFrame(step);
  });
}

export { gsap, ScrollTrigger };
