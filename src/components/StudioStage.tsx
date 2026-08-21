import { useEffect, useRef, useState } from 'react';
import type { StageHandle } from '../lib/stage/studioStage';
import styles from './StudioStage.module.css';

/**
 * Below this the 3-D doesn't run at all.
 *
 * The objects are dark metal lit by three low rim lights. That reads as depth
 * across a wide viewport where they sit in the margins and catch the light at
 * a glancing angle; on a phone the same geometry fills a narrow frame and lands
 * as flat black polygons — which looked like smudges on the hero rather than
 * atmosphere. Not rendering also spares a phone GPU a permanent rAF loop.
 */
const MIN_WIDTH = 769;

/**
 * Mounts the drifting 3-D objects behind the home page.
 *
 * Runs its own rAF and never reads the scroll position — the home page has no
 * scroll-linked motion at all now. The canvas is transparent, so the site
 * gradient on `body` shows through as the single continuous background.
 *
 * **Anything painted over this must be positioned.** The canvas is
 * `position: fixed; z-index: 0`, and a positioned element beats static content
 * regardless of source order — that's what hid the footer and the marquee until
 * both were given `position: relative; z-index: 1`.
 *
 * Home only. The pages behind the nav links carry no 3-D.
 */
export function StudioStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [wideEnough, setWideEnough] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${MIN_WIDTH}px)`);
    const apply = () => setWideEnough(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  useEffect(() => {
    if (!wideEnough) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    /* Nothing moves for readers who asked for no motion — one static frame. */
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cancelled = false;
    let teardown: (() => void) | undefined;

    (async () => {
      /* three.js is ~140KB gzipped — kept out of the entry chunk so the page
         paints and reads before the objects arrive. */
      const { createStudioStage } = await import('../lib/stage/studioStage');
      if (cancelled) return;

      let stage: StageHandle;
      try {
        stage = createStudioStage(canvas);
      } catch {
        /* No WebGL, or context creation failed. The page reads fine without
           the objects, so fail quiet rather than taking the site down. */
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
          /* Skipping hidden tabs keeps a backgrounded page off the GPU. */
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
  }, [wideEnough]);

  if (!wideEnough) return null;

  return <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />;
}
