import { useEffect, useRef, useState } from 'react';

/**
 * Fires once when an element first comes into view.
 *
 * `threshold: 0` with a small negative bottom margin, so a section starts as
 * its top edge crosses into the viewport rather than waiting until a
 * percentage of it is showing — on a full-height section a percentage
 * threshold means the animation begins long after you expected it to.
 */
export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -10% 0px' }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, visible };
}
