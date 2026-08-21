/**
 * The site's single scroll clock.
 *
 * Every scroll-driven thing on the site — the WebGL camera, the pinned stages,
 * the parallax — reads from this one loop. That matters for two reasons the
 * previous implementation got wrong:
 *
 * 1. **One rAF, not one per component.** A dozen components each running their
 *    own `requestAnimationFrame` off their own scroll listener is a dozen
 *    layout reads per frame.
 * 2. **No React state per frame.** Subscribers get the numbers and write them
 *    straight to the DOM or to WebGL. Calling `setState` sixty times a second
 *    re-renders a subtree per frame, which is what made the old sections
 *    stutter. React only hears about discrete changes — see `useActiveIndex`.
 *
 * `eased` is the important one. It chases `p` instead of matching it, and that
 * lag is the whole feel: pinning the camera to the scrollbar makes the page
 * look glued to the wheel, while a camera that arrives a moment later reads as
 * a camera being flown.
 */

export type ScrollState = {
  /** Raw scroll position in px. */
  y: number;
  /** Document scroll range in px. */
  max: number;
  /** Raw progress through the document, 0 → 1. */
  p: number;
  /** Eased progress — always chasing `p`, never equal to it while moving. */
  eased: number;
  /** Eased-frame delta, signed. Positive scrolling down. */
  vel: number;
  /** Pointer position, -1 → 1 on each axis, eased. */
  mx: number;
  my: number;
};

/** How hard `eased` chases `p`. Lower is more glide. */
const EASE = 0.085;
const POINTER_EASE = 0.06;

const state: ScrollState = { y: 0, max: 1, p: 0, eased: 0, vel: 0, mx: 0, my: 0 };

type Listener = (s: ScrollState) => void;
const listeners = new Set<Listener>();

let raf = 0;
let pointerX = 0;
let pointerY = 0;
let reduced = false;

function measure() {
  state.y = window.scrollY;
  state.max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  state.p = Math.min(1, Math.max(0, state.y / state.max));
}

function onScroll() {
  measure();
  /* Reduced motion gets the value with no lag and no loop. */
  if (reduced) {
    state.eased = state.p;
    state.vel = 0;
    listeners.forEach((fn) => fn(state));
  }
}

function onPointer(e: PointerEvent) {
  pointerX = (e.clientX / window.innerWidth) * 2 - 1;
  pointerY = (e.clientY / window.innerHeight) * 2 - 1;
}

function frame() {
  const prev = state.eased;
  state.eased += (state.p - state.eased) * EASE;
  state.vel = state.eased - prev;
  state.mx += (pointerX - state.mx) * POINTER_EASE;
  state.my += (pointerY - state.my) * POINTER_EASE;

  listeners.forEach((fn) => fn(state));
  raf = requestAnimationFrame(frame);
}

function start() {
  if (raf || listeners.size === 0) return;
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  measure();
  state.eased = state.p;

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('pointermove', onPointer, { passive: true });

  if (reduced) {
    /* Snap once and let scroll events drive it — no rAF at all. */
    onScroll();
    return;
  }
  raf = requestAnimationFrame(frame);
}

function stop() {
  window.removeEventListener('scroll', onScroll);
  window.removeEventListener('resize', onScroll);
  window.removeEventListener('pointermove', onPointer);
  if (raf) cancelAnimationFrame(raf);
  raf = 0;
}

/** Subscribe to the scroll clock. Returns the unsubscribe. */
export function onScrollFrame(fn: Listener) {
  listeners.add(fn);
  start();
  return () => {
    listeners.delete(fn);
    if (listeners.size === 0) stop();
  };
}

/** The current state, for anything that needs a one-off read. */
export function scrollState() {
  return state;
}

/**
 * How far a given element has travelled, 0 → 1.
 *
 * `pin` measures a section that holds a `position: sticky` stage: 0 the moment
 * its top reaches the top of the viewport, 1 when its bottom arrives.
 * `cross` measures an ordinary block crossing the viewport.
 */
export function elementProgress(el: HTMLElement, mode: 'pin' | 'cross') {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;

  if (mode === 'pin') {
    const travel = rect.height - vh;
    return travel > 0 ? Math.min(1, Math.max(0, -rect.top / travel)) : 0;
  }

  const span = rect.height + vh;
  return Math.min(1, Math.max(0, (vh - rect.top) / span));
}
