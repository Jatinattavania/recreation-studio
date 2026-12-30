import { scrollToElement } from '../../motion/scroll';

/** Moves the page to a chapter without touching the address (the preview keeps routes in the hash). */
export function jumpTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 88;
  scrollToElement(el, -(header + 8));
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
