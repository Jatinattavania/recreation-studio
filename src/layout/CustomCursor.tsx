import { useEffect, useRef, useState } from 'react';
import styles from './CustomCursor.module.css';

/**
 * The site's pointer: a small anchor-point mark that tracks the mouse exactly,
 * with the hover label the `data-cursor` attributes drive.
 *
 * It replaced a lagging 40px ring and a separate dot. A pointer has to be
 * precise — an eased ring reads as the site struggling to keep up, which is
 * fine for an ambient flourish and wrong for the thing you aim with. So the
 * shape is pinned to the cursor and only its *rotation, scale and colour*
 * animate.
 *
 * The mark is a 15px square that turns 45° into a diamond on hover: the same
 * anchor-point language the hero's pen-tool scene is drawn in, at a size small
 * enough to aim with.
 *
 * Only rendered where there's a real pointer. `tokens.css` sets `cursor: none`
 * globally, so on a touch or hybrid device that would otherwise mean a page
 * with no pointer at all and nothing drawn in its place.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    /*
     * Both conditions, not just `pointer: fine`. Several mobile browsers report
     * a fine pointer — for a stylus, or simply inaccurately — and on those the
     * cursor rendered with nothing to track, leaving a small mark parked on the
     * page. `hover: hover` is the one that's actually reliable about whether a
     * pointer can rest somewhere without tapping it.
     */
    const mq = window.matchMedia('(pointer: fine) and (hover: hover)');
    const apply = () => {
      setEnabled(mq.matches);
      /* Hand the native cursor back if we're not drawing one. */
      document.body.style.cursor = mq.matches ? '' : 'auto';
    };
    apply();
    mq.addEventListener('change', apply);
    return () => {
      mq.removeEventListener('change', apply);
      document.body.style.cursor = '';
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let x = -100;
    let y = -100;
    let raf = 0;
    let away = false;

    /* Position is written in a frame rather than in the move handler, so a
       burst of mouse events can't cause more than one style write per paint. */
    const draw = () => {
      raf = 0;
      const el = cursorRef.current;
      if (el) el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };

    /* One DOM write per state change rather than one per event. */
    const setAway = (next: boolean) => {
      if (next === away) return;
      away = next;
      cursorRef.current?.classList.toggle(styles.away, next);
    };

    /*
     * Whether the page holds any frame at all, kept up to date by the observer
     * below. It gates the hit test: `elementFromPoint` forces layout, and
     * paying that on every mouse move of every page — none of which have a
     * frame — to catch the one that does would be the wrong trade.
     */
    let hasFrame = document.querySelector('iframe') !== null;

    const recheck = () => {
      /* `elementFromPoint` stops at an <iframe> rather than reaching into it,
         so it answers "is the pointer over a document we don't control". */
      const inFrame = hasFrame && document.elementFromPoint(x, y) instanceof HTMLIFrameElement;
      if (inFrame) cursorRef.current?.classList.remove(styles.hovering);
      setAway(inFrame);
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      recheck();
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const onOver = (e: MouseEvent) => {
      /*
       * An `<iframe>` is somebody else's document: our global `cursor: none`
       * doesn't reach inside it, so it draws the platform arrow — and the frame
       * swallows every move event, so ours would freeze at the boundary. Two
       * pointers, one of them stuck. Hide ours and let theirs do the work.
       *
       * This has to come first. The video and case-study windows put their
       * frame inside a `data-cursor` backdrop, so the branch below would
       * otherwise park ours at the edge wearing a "CLICK" label.
       */
      if (e.target instanceof HTMLIFrameElement) {
        setAway(true);
        cursorRef.current?.classList.remove(styles.hovering);
        return;
      }

      const target = (e.target as HTMLElement)?.closest?.('[data-cursor]');
      if (!(target instanceof HTMLElement)) return;
      cursorRef.current?.classList.add(styles.hovering);
      if (labelRef.current) labelRef.current.textContent = (target.dataset.cursor ?? '').toUpperCase();
    };

    const onOut = (e: MouseEvent) => {
      if (!(e.target as HTMLElement)?.closest?.('[data-cursor]')) return;
      cursorRef.current?.classList.remove(styles.hovering);
    };

    /* The pointer leaving the window should take the cursor with it, or it
       sits frozen at the last known position over the page. */
    const onLeave = () => setAway(true);
    const onEnter = () => setAway(false);

    /*
     * The case a mouseover can never catch: opening the video window puts an
     * iframe *under* a pointer that hasn't moved, so no pointer event fires at
     * all and ours stays drawn on top of the player's own. Watch for frames
     * arriving or leaving and re-test the point under the cursor.
     *
     * childList only, and the callback bails immediately when the page holds no
     * frames — which is every page but an open player.
     */
    const frames = new MutationObserver(() => {
      hasFrame = document.querySelector('iframe') !== null;
      recheck();
    });
    frames.observe(document.body, { childList: true, subtree: true });

    document.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      frames.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div ref={cursorRef} className={styles.cursor} aria-hidden="true">
      <svg className={styles.mark} viewBox="0 0 30 30" xmlns="http://www.w3.org/2000/svg">
        {/* a bezier anchor point: square outline, live centre */}
        <rect className={styles.box} x="7.5" y="7.5" width="15" height="15" rx="2" />
        <circle className={styles.core} cx="15" cy="15" r="1.8" />
      </svg>
      <span ref={labelRef} className={styles.label} />
    </div>
  );
}
