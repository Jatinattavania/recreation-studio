import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { REGROUND } from '../lib/events';
import { prefersReducedMotion } from '../motion/prefs';
import { gsap } from '../motion/scroll';
import styles from './BeforeAfter.module.css';

type Tone = 'dark' | 'light';

type Side = {
  /** One word for the tag beside the divider. */
  tag: string;
  /** What this side is, for screen readers. */
  name: string;
  tone: Tone;
  /** The side's own ground. */
  groundClass?: string;
  groundStyle?: React.CSSProperties;
  children?: ReactNode;
};

type Props = {
  /** The finished piece, left of the divider. */
  after: Side;
  /** What came before it, right of the divider. */
  before: Side;
  /** Where the divider settles, as a share of the width from the left. */
  rest: number;
  /** Where it glides in from. 1 starts with only the finished side showing, 0 with only the other. */
  from?: number;
  /** The divider waits for this before it glides in. */
  start: boolean;
  /** Something drawn once for both sides (a canvas that splits itself). Sits over the grounds, under the words. */
  stage?: ReactNode;
  onMove?: (x: number) => void;
  className?: string;
};

const clamp = (n: number, a: number, b: number) => Math.min(b, Math.max(a, n));

/**
 * Two complete designs in one frame, with a divider to drag between them.
 *
 * The divider follows the finger or the pointer exactly, holds on to it
 * outside its own bounds, ignores a second finger, and lets a vertical swipe
 * scroll the page. Let go near an edge and it settles there. It is a slider
 * to the keyboard: arrows, Page Up and Down, Home and End, with no animation.
 */
export function BeforeAfter({ after, before, rest, from = 1, start, stage, onMove, className }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const ground = useRef<HTMLDivElement>(null);
  const left = useRef<HTMLDivElement>(null);
  const right = useRef<HTMLDivElement>(null);
  const handle = useRef<HTMLDivElement>(null);
  const x = useRef(from);
  const drag = useRef<{ id: number; grab: number } | null>(null);
  const tween = useRef<gsap.core.Tween | null>(null);
  const touched = useRef(false);
  const move = useRef(onMove);
  move.current = onMove;

  const apply = useCallback((next: number) => {
    const w = root.current?.clientWidth ?? 0;
    x.current = clamp(next, 0, 1);
    const pct = `${x.current * 100}%`;
    if (ground.current) ground.current.style.clipPath = `inset(0 0 0 ${pct})`;
    if (right.current) right.current.style.clipPath = `inset(0 0 0 ${pct})`;
    if (left.current) left.current.style.clipPath = `inset(0 ${100 - x.current * 100}% 0 0)`;
    const h = handle.current;
    if (h) {
      /* at either end the line leaves the frame, and the grip stays inside it */
      h.style.transform = `translate3d(${x.current * w}px, 0, 0)`;
      h.style.setProperty('--keep', `${clamp(x.current * w, 36, w - 36) - x.current * w}px`);
      h.dataset.near = x.current < 0.14 ? 'left' : x.current > 0.86 ? 'right' : '';
      h.setAttribute('aria-valuenow', String(Math.round(x.current * 100)));
      h.setAttribute(
        'aria-valuetext',
        x.current > 0.98 ? after.name : x.current < 0.02 ? before.name : `${Math.round(x.current * 100)}% ${after.name}`,
      );
    }
    move.current?.(x.current);
    window.dispatchEvent(new Event(REGROUND));
  }, [after.name, before.name]);

  const glide = useCallback(
    (to: number, duration: number, ease: string) => {
      tween.current?.kill();
      if (prefersReducedMotion() || duration === 0) {
        apply(to);
        return;
      }
      const at = { v: x.current };
      tween.current = gsap.to(at, { v: to, duration, ease, onUpdate: () => apply(at.v) });
    },
    [apply],
  );

  useLayoutEffect(() => {
    apply(x.current);
    const ro = new ResizeObserver(() => apply(x.current));
    if (root.current) ro.observe(root.current);
    return () => {
      ro.disconnect();
      tween.current?.kill();
    };
  }, [apply]);

  /* the entrance: the divider crosses the frame once and settles */
  useEffect(() => {
    if (!start || touched.current) return;
    glide(rest, 1.5, 'power3.inOut');
  }, [start, rest, glide]);

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    const box = root.current?.getBoundingClientRect();
    if (!box) return;
    touched.current = true;
    tween.current?.kill();
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { id: e.pointerId, grab: e.clientX - box.left - x.current * box.width };
    e.currentTarget.dataset.drag = '';
  };

  const slide = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const box = root.current?.getBoundingClientRect();
    if (!d || d.id !== e.pointerId || !box) return;
    apply((e.clientX - box.left - d.grab) / box.width);
  };

  const up = (e: PointerEvent<HTMLDivElement>) => {
    if (drag.current?.id !== e.pointerId) return;
    drag.current = null;
    delete e.currentTarget.dataset.drag;
    if (x.current < 0.07) glide(0, 0.4, 'power3.out');
    else if (x.current > 0.93) glide(1, 0.4, 'power3.out');
  };

  const key = (e: KeyboardEvent) => {
    const step: Record<string, number> = { ArrowLeft: -0.04, ArrowDown: -0.04, ArrowRight: 0.04, ArrowUp: 0.04, PageDown: -0.2, PageUp: 0.2 };
    let next: number;
    if (e.key in step) next = x.current + step[e.key];
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = 1;
    else return;
    e.preventDefault();
    touched.current = true;
    tween.current?.kill();
    apply(next);
  };

  return (
    <div ref={root} className={[styles.frame, className].filter(Boolean).join(' ')}>
      <div className={[styles.ground, after.groundClass].filter(Boolean).join(' ')} style={after.groundStyle} aria-hidden="true" />
      <div
        ref={ground}
        className={[styles.ground, before.groundClass].filter(Boolean).join(' ')}
        style={before.groundStyle}
        aria-hidden="true"
      />
      {stage && <div className={styles.stage}>{stage}</div>}
      <div ref={left} className={styles.side} data-theme={after.tone}>
        {after.children}
      </div>
      <div ref={right} className={styles.side} data-theme={before.tone}>
        {before.children}
      </div>
      <div
        ref={handle}
        className={styles.handle}
        role="slider"
        tabIndex={0}
        aria-orientation="horizontal"
        aria-label={`Compare: ${after.name}, and ${before.name}`}
        aria-valuemin={0}
        aria-valuemax={100}
        data-cursor="drag"
        data-idle={start ? undefined : ''}
        onPointerDown={down}
        onPointerMove={slide}
        onPointerUp={up}
        onPointerCancel={up}
        onKeyDown={key}
        onClick={(e) => e.stopPropagation()}
      >
        <span className={styles.line} aria-hidden="true" />
        <span className={styles.tag} data-side="after" data-tone={after.tone} aria-hidden="true">
          {after.tag}
        </span>
        <span className={styles.tag} data-side="before" data-tone={before.tone} aria-hidden="true">
          {before.tag}
        </span>
        <span className={styles.grip} aria-hidden="true">
          <svg viewBox="0 0 28 16" width="28" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 2 2 8l6 6" />
            <path d="M20 2l6 6-6 6" />
          </svg>
        </span>
      </div>
    </div>
  );
}
