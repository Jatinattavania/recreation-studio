import { useEffect, useRef } from 'react';
import type { AccentHandle, StageVariant } from '../lib/stage/accentStage';
import styles from './StudioStage.module.css';

/**
 * The per-page 3-D accents. One variant per route — see `accentStage.ts` for
 * what each arrangement is and why.
 *
 * Drop it as the first child of a page. The canvas is fixed at `z-index: 0`
 * and `pointer-events: none`, so it never takes a click; every section already
 * carries `position: relative`, which is what keeps the content painted above
 * it.
 */
export function PageStage({ variant }: { variant: StageVariant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    (async () => {
      const { createAccentStage } = await import('../lib/stage/accentStage');
      if (cancelled) return;

      let stage: AccentHandle;
      try {
        stage = createAccentStage(canvas, variant);
      } catch {
        /* No WebGL, or context creation failed. These are decoration — the
           page is complete without them. */
        canvas.style.display = 'none';
        return;
      }

      const onResize = () => stage.resize();
      window.addEventListener('resize', onResize);

      let raf = 0;
      if (reduced) {
        stage.frame(0);
      } else {
        const start = performance.now();
        const loop = () => {
          if (!document.hidden) stage.frame((performance.now() - start) / 1000);
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
      }

      teardown = () => {
        if (raf) cancelAnimationFrame(raf);
        window.removeEventListener('resize', onResize);
        stage.dispose();
      };
    })();

    return () => {
      cancelled = true;
      teardown?.();
    };
  }, [variant]);

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
