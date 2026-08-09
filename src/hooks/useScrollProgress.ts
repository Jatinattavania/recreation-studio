import { useEffect, useState, type RefObject } from 'react';

/**
 * How far down a scrollable element the viewport has travelled, 0 → 1.
 * Pass a ref to track that element; omit it to track the window.
 */
export function useScrollProgress(ref?: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = ref?.current;
    const source: HTMLElement | Window = target ?? window;
    let raf = 0;

    const measure = () => {
      raf = 0;
      const scrolled = target ? target.scrollTop : window.scrollY;
      const scrollable = target
        ? target.scrollHeight - target.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, scrolled / scrollable) : 0);
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    source.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      source.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [ref]);

  return progress;
}
