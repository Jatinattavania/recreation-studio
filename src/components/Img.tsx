import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { assetUrl } from '../lib/assetUrl';
import styles from './Img.module.css';

type Props = {
  src: string;
  alt: string;
  w?: number;
  h?: number;
  className?: string;
  eager?: boolean;
  style?: CSSProperties;
  sizes?: string;
};

/* One observer for every waiting picture: the sheen only runs on the ones in
   view, so a long page of lazy images costs nothing below the fold. */
let watcher: IntersectionObserver | null = null;
function watch(el: Element) {
  if (typeof IntersectionObserver === 'undefined') return () => {};
  watcher ??= new IntersectionObserver((entries) =>
    entries.forEach((e) => e.target.toggleAttribute('data-sheen', e.isIntersecting)),
  );
  watcher.observe(el);
  return () => {
    watcher?.unobserve(el);
    el.removeAttribute('data-sheen');
  };
}

/**
 * A lazy image that takes over from its own skeleton. Until it has arrived its
 * frame carries a slow sheen in the picture's exact shape (the frame already
 * reserves the space); once decoded, the picture comes into focus over it and
 * the sheen goes, so nothing jumps and nothing is ever an empty hole.
 */
export function Img({ src, alt, w, h, className, eager, style, sizes }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [state, setState] = useState<'wait' | 'in' | 'ready'>('wait');

  /* already in the cache: no skeleton, no fade */
  useLayoutEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setState('ready');
  }, [src]);

  useEffect(() => {
    const frame = ref.current?.parentElement;
    if (state !== 'wait' || !frame) return;
    frame.setAttribute('data-skeleton', '');
    const stop = watch(frame);
    return () => {
      stop();
      frame.removeAttribute('data-skeleton');
    };
  }, [state]);

  return (
    <img
      ref={ref}
      src={assetUrl(src)}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onLoad={() => setState((s) => (s === 'wait' ? 'in' : s))}
      onError={() => setState('ready')}
      data-state={state}
      className={[styles.img, className].filter(Boolean).join(' ')}
      style={style}
    />
  );
}
