import { useEffect, useState } from 'react';

/** True when the visitor asked the system for less motion. */
export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** A mouse or trackpad: hover effects, the custom cursor and magnetic pulls apply. */
export function hasFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

type NavigatorExtras = Navigator & {
  connection?: { saveData?: boolean; effectiveType?: string };
  deviceMemory?: number;
};

/** Data Saver is on: skip the 3D and anything else heavy. */
export function saveData() {
  if (typeof navigator === 'undefined') return false;
  return (navigator as NavigatorExtras).connection?.saveData === true;
}

/** Data Saver, or a line too slow to fetch anything the visitor hasn't asked for. */
export function slowNetwork() {
  if (typeof navigator === 'undefined') return true;
  const type = (navigator as NavigatorExtras).connection?.effectiveType;
  return saveData() || type === 'slow-2g' || type === '2g' || type === '3g';
}

/**
 * A device that should get the lighter 3D: phones (below the 767px
 * breakpoint), and machines that report little memory or few cores.
 */
export function isLowPower() {
  if (typeof window === 'undefined') return true;
  const nav = navigator as NavigatorExtras;
  return (
    window.innerWidth < 768 ||
    (nav.deviceMemory !== undefined && nav.deviceMemory < 4) ||
    (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency < 4)
  );
}

/** Live reduced-motion preference, for components that switch behaviour. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

export function useFinePointer() {
  const [fine, setFine] = useState(hasFinePointer);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const on = () => setFine(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return fine;
}

/** Live match for any media query, such as a breakpoint a component switches at. */
export function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}
