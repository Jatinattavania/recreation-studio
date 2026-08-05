import { useEffect, useRef } from 'react';
import styles from './CustomCursor.module.css';

export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mx = 0;
    let my = 0;
    let ox = 0;
    let oy = 0;
    let raf = 0;

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = `${mx}px`;
        dotRef.current.style.top = `${my}px`;
      }
      if (labelRef.current) {
        labelRef.current.style.left = `${mx}px`;
        labelRef.current.style.top = `${my}px`;
      }
    };

    const lerp = () => {
      ox += (mx - ox) * 0.12;
      oy += (my - oy) * 0.12;
      if (outerRef.current) {
        outerRef.current.style.left = `${ox}px`;
        outerRef.current.style.top = `${oy}px`;
      }
      raf = requestAnimationFrame(lerp);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.('[data-cursor]');
      if (!target || !(target instanceof HTMLElement)) return;
      document.body.classList.add('cursor-hover');
      if (labelRef.current) {
        labelRef.current.textContent = (target.dataset.cursor ?? '').toUpperCase();
        labelRef.current.classList.add(styles.labelVisible);
      }
    };

    const onOut = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest?.('[data-cursor]');
      if (!target) return;
      document.body.classList.remove('cursor-hover');
      labelRef.current?.classList.remove(styles.labelVisible);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);
    raf = requestAnimationFrame(lerp);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={outerRef} className={styles.cursorOuter} />
      <div ref={dotRef} className={styles.cursorDot} />
      <div ref={labelRef} className={styles.cursorLabel} />
    </>
  );
}
