import { useEffect, useRef, useState } from 'react';
import { COVERED } from '../lib/events';
import { isLowPower, prefersReducedMotion, saveData } from '../motion/prefs';
import { hostScene } from '../three/host';
import type { HostedScene, SceneVariant, StudioScene } from '../three/scene';
import { Logo } from './Logo';
import styles from './Stage.module.css';

type Props = {
  variant: SceneVariant;
  className?: string;
  /** Receives the live scene once it exists (and null when it goes). */
  onScene?: (scene: StudioScene | null) => void;
  /** Called once the first frame is drawn, or at once when there is no 3D. */
  onReady?: () => void;
  /** Pointer input from the whole window rather than the canvas alone. */
  globalPointer?: boolean;
  /** Paper colour, for a scene that can be split into a line drawing (setSplit). */
  paper?: string;
  label: string;
};

/**
 * Hosts a 3D scene. three.js arrives on its own, and only when a stage mounts;
 * it runs in a worker (three/host), so it never holds up the page. Without
 * WebGL, under Data Saver, or if the code fails to load, the flat logo stands
 * in, so the page never shows an empty box. Off screen, in a hidden tab, or
 * under the footer's glass, the scene stops drawing.
 */
export function Stage({ variant, className, onScene, onReady, globalPointer, paper, label }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);
  const cb = useRef({ onScene, onReady });
  cb.current = { onScene, onReady };

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    if (saveData()) {
      setFallback(true);
      cb.current.onReady?.();
      return;
    }
    let scene: HostedScene | null = null;
    let seen = false;
    let rect = el.getBoundingClientRect();
    const wake = () => scene?.setActive(seen && !document.hidden && !el.closest('[data-covered]'));

    /* at most one note per frame, with the box measured once when it moves */
    let raf = 0;
    let px = 0;
    let py = 0;
    const tell = () => {
      raf = 0;
      if (!scene || !seen) return;
      if (globalPointer) {
        scene.setPointer((px / window.innerWidth) * 2 - 1, -((py / window.innerHeight) * 2 - 1), false);
        return;
      }
      rect = el.getBoundingClientRect();
      const inside = px >= rect.left && px <= rect.right && py >= rect.top && py <= rect.bottom;
      scene.setPointer(((px - rect.left) / rect.width) * 2 - 1, -(((py - rect.top) / rect.height) * 2 - 1), inside);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!raf && seen) raf = requestAnimationFrame(tell);
    };
    const onLeave = () => scene?.setPointer(0, 0, false);

    const stop = hostScene(
      el,
      {
        variant,
        reduced: prefersReducedMotion(),
        lowPower: isLowPower(),
        paper,
        width: el.clientWidth,
        height: el.clientHeight,
        dpr: window.devicePixelRatio || 1,
      },
      {
        onScene: (s) => {
          scene = s;
          wake();
          cb.current.onScene?.(s);
        },
        onReady: () => {
          el.dataset.live = '';
          cb.current.onReady?.();
        },
        onFail: () => {
          scene = null;
          cb.current.onScene?.(null);
          setFallback(true);
          cb.current.onReady?.();
        },
      },
    );

    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      wake();
    });
    io.observe(el);
    const ro = new ResizeObserver(() => scene?.resize(el.clientWidth, el.clientHeight, window.devicePixelRatio || 1));
    ro.observe(el);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    document.addEventListener('visibilitychange', wake);
    window.addEventListener(COVERED, wake);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      document.removeEventListener('visibilitychange', wake);
      window.removeEventListener(COVERED, wake);
      cb.current.onScene?.(null);
      delete el.dataset.live;
      stop();
    };
  }, [variant, globalPointer, paper]);

  return (
    <div className={[styles.stage, className].filter(Boolean).join(' ')} role="img" aria-label={label}>
      {fallback ? (
        <div className={styles.fallback} data-split={paper ? '' : undefined}>
          <Logo variant="mark" className={styles.fallbackMark} label={null} />
          {/* on the split stage the logo turns black where it crosses onto the paper */}
          {paper && (
            <div className={styles.fallbackPaper}>
              <Logo variant="mark" className={styles.fallbackMark} label={null} />
            </div>
          )}
        </div>
      ) : (
        <div ref={box} className={styles.canvas} />
      )}
    </div>
  );
}
