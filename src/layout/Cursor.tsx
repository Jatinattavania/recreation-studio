import { useEffect, useRef, useState } from 'react';
import { useFinePointer, useReducedMotion } from '../motion/prefs';
import styles from './Cursor.module.css';

const LABELS: Record<string, string> = {
  view: 'View',
  play: 'Play',
  open: 'Open',
  drag: 'Drag',
  explore: 'Explore',
  next: 'Next',
  read: 'Read',
  action: 'Action',
};

type Mode = 'idle' | 'link' | 'text' | 'label' | 'hidden';

/**
 * A small dot that trails the pointer. It swells over anything pressable and
 * becomes a dark glass lens with a word over elements that carry
 * `data-cursor="view|play|open|drag|explore|next|read"`. Text fields keep the
 * native caret. Fine pointers only.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const el = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>('hidden');
  const [label, setLabel] = useState('');
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!fine) return;
    const root = document.documentElement;
    root.classList.add('has-cursor');
    let x = -100;
    let y = -100;
    let tx = -100;
    let ty = -100;
    let raf = 0;
    let last = 0;
    let shown = false;

    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      if (!shown) {
        shown = true;
        x = tx;
        y = ty;
        setMode('idle');
      }
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      if (!t || !(t instanceof Element)) return;
      /* a film's own player shows its own pointer, and tells us nothing of it */
      if (t.tagName === 'IFRAME') return leave();
      const labelled = t.closest<HTMLElement>('[data-cursor]');
      if (labelled && LABELS[labelled.dataset.cursor ?? '']) {
        setLabel(LABELS[labelled.dataset.cursor!]);
        setMode('label');
        return;
      }
      if (t.closest('input, textarea, [contenteditable]')) return setMode('text');
      if (t.closest('a, button, label, select, summary, [role="button"], [role="tab"]')) return setMode('link');
      setMode('idle');
    };
    const leave = () => {
      shown = false;
      setMode('hidden');
    };
    const press = () => setDown(true);
    const release = () => setDown(false);

    /* The dot closes in on the pointer at the same speed on every screen, near
       enough to feel attached to the hand, and rests once it is there. */
    const loop = (now: number) => {
      const k = reduced ? 1 : 1 - Math.exp(-(now - last) / 26);
      last = now;
      x += (tx - x) * k;
      y += (ty - y) * k;
      const there = Math.abs(tx - x) + Math.abs(ty - y) < 0.1;
      if (there) {
        x = tx;
        y = ty;
      }
      if (el.current) el.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      raf = there ? 0 : requestAnimationFrame(loop);
    };

    window.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerover', over, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    window.addEventListener('blur', leave);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove('has-cursor');
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      document.documentElement.removeEventListener('pointerleave', leave);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('blur', leave);
    };
  }, [fine, reduced]);

  if (!fine) return null;

  return (
    <div ref={el} className={styles.cursor} data-mode={mode} data-down={down || undefined} aria-hidden="true">
      <div className={styles.ball}>
        <span className={styles.label}>{label}</span>
      </div>
    </div>
  );
}
