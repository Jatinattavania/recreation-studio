import { useEffect, useRef, useState } from 'react';
import { ClapMark } from '../components/ClapMark';
import { sceneReady } from '../lib/ready';
import { lockScroll, unlockScroll } from '../motion/scroll';
import styles from './Preloader.module.css';

const KEY = 'rs-intro-seen';

/** The intro plays on the first page of a visit, never under reduced motion. */
export function shouldShowIntro() {
  if (typeof window === 'undefined') return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return sessionStorage.getItem(KEY) !== '1';
  } catch {
    return true;
  }
}

/* Only Home has something to wait for (its 3D), and not for long: the pieces
   can still arrive on an open page. Everywhere else the slate is a quick nod. */
const LEAST = 420;
const LEAST_HOME = 900;
const MOST = 2400;

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/**
 * The first few seconds: a counter runs while the type and the 3D load, the
 * clapperboard strikes at 100, and the slate lifts off the page.
 */
export function Preloader({ show, home, onLift }: { show: boolean; home: boolean; onLift: () => void }) {
  const least = useRef(home ? LEAST_HOME : LEAST).current;
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [phase, setPhase] = useState<'count' | 'clap' | 'lift' | 'gone'>(show ? 'count' : 'gone');
  const lift = useRef(onLift);
  lift.current = onLift;

  useEffect(() => {
    if (!show) return;
    let locked = true;
    lockScroll();
    const release = () => {
      if (!locked) return;
      locked = false;
      unlockScroll();
    };
    let done = false;
    let raf = 0;
    let shown = 0;
    let cancelled = false;
    const start = performance.now();
    Promise.race([Promise.all([document.fonts?.ready ?? Promise.resolve(), sceneReady]), wait(MOST)]).then(() => {
      done = true;
    });

    const finish = async () => {
      setPhase('clap');
      await wait(460);
      if (cancelled) return;
      setPhase('lift');
      lift.current();
      /* the page can be scrolled and clicked while the slate is still leaving */
      release();
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* private mode: the intro may play again, which is fine */
      }
      await wait(820);
      if (!cancelled) setPhase('gone');
    };

    let last = start;
    const tick = (now: number) => {
      const t = now - start;
      /* Time-based, so the count runs at the same speed at 30, 60 or 120 Hz. */
      const dt = Math.min(now - last, 100);
      last = now;
      const goal = done && t > least ? 100 : Math.min(86, (t / (least * 1.2)) * 86);
      const step = (goal - shown) * (1 - Math.exp(-dt / 90));
      shown += Math.max(step, goal > shown ? dt * 0.04 : 0);
      shown = Math.min(shown, goal);
      const n = Math.floor(shown);
      if (count.current) count.current.textContent = String(n).padStart(3, '0');
      if (bar.current) bar.current.style.transform = `scaleX(${shown / 100})`;
      if (shown >= 100) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      release();
    };
  }, [show, least]);

  if (phase === 'gone') return null;

  return (
    <div className={styles.preloader} data-phase={phase} aria-hidden="true">
      <div className={styles.center}>
        <ClapMark className={styles.mark} clapKey={phase === 'clap' || phase === 'lift' ? 1 : undefined} />
      </div>
      <div className={styles.foot}>
        <p className={styles.name}>
          ReCreation Studio
          <span>Brand, web and film</span>
        </p>
        <p className={styles.count}>
          <span ref={count}>000</span>
        </p>
      </div>
      <span className={styles.track}>
        <span ref={bar} className={styles.bar} />
      </span>
    </div>
  );
}
