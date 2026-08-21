import type { PointerEvent } from 'react';

/**
 * Writes the pointer's position into `--mx`/`--my` on the element under it, so
 * a card's glow can follow the cursor. Deliberately not React state — this
 * fires on every pointer move, and a re-render per frame would cost far more
 * than the two custom properties it sets.
 */
export function pointerGlow(e: PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  el.style.setProperty('--my', `${e.clientY - rect.top}px`);
}
