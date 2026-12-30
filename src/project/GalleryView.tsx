import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../components/Icon';
import { Img } from '../components/Img';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { lockScroll, unlockScroll } from '../motion/scroll';
import type { GalleryImage, GalleryProject } from '../types/project';
import { pad2 } from './ink';
import styles from './GalleryView.module.css';

/**
 * Graphic work: the boards are the deliverable, so they lead. A short brief,
 * then every board large; any board opens full screen to page through.
 */
export function GalleryView({ p }: { p: GalleryProject }) {
  const [open, setOpen] = useState<number | null>(null);
  const n = p.images.length;

  return (
    <div className={styles.doc} data-theme="light">
      <section className={styles.intro} aria-label="Brief">
        <SplitText as="h2" className={styles.statement} text={p.sub} />
        <Reveal as="dl" className={styles.brief} y={20}>
          <div>
            <dt>Deliverable</dt>
            <dd>{p.brief.deliverable}</dd>
          </div>
          {p.brief.client && (
            <div>
              <dt>Client</dt>
              <dd>{p.brief.client}</dd>
            </div>
          )}
          <div>
            <dt>Boards</dt>
            <dd>{n}</dd>
          </div>
          {p.brief.year && (
            <div>
              <dt>Year</dt>
              <dd>{p.brief.year}</dd>
            </div>
          )}
        </Reveal>
        {p.source && (
          <a className={styles.source} href={p.source} target="_blank" rel="noopener noreferrer">
            See it on Behance <Icon name="arrow-up-right" size={16} />
          </a>
        )}
      </section>

      <section className={styles.boards} aria-label="Boards">
        {p.images.map((im, i) => (
          <Reveal
            as="figure"
            key={im.src}
            className={styles.board}
            delay={i === 0 ? 0 : ((i - 1) % 2) * 100}
            y={48}
          >
            <button
              type="button"
              className={styles.boardBtn}
              data-cursor="open"
              onClick={() => setOpen(i)}
              aria-label={`Open board ${i + 1} of ${n} full screen`}
            >
              <Img src={im.src} alt={im.alt} w={im.w} h={im.h} eager={i === 0} />
            </button>
            <figcaption className={styles.boardNum}>
              {pad2(i + 1)} / {pad2(n)}
            </figcaption>
          </Reveal>
        ))}
      </section>

      {open !== null && (
        <Lightbox images={p.images} index={open} title={p.title} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </div>
  );
}

function Lightbox({
  images,
  index,
  title,
  onIndex,
  onClose,
}: {
  images: GalleryImage[];
  index: number;
  title: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const n = images.length;
  const dialog = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const go = (d: number) => onIndex((index + d + n) % n);

  useEffect(() => {
    lockScroll();
    const back = document.activeElement as HTMLElement | null;
    close.current?.focus();
    return () => {
      unlockScroll();
      back?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
      else if (e.key === 'Tab') {
        const f = dialog.current?.querySelectorAll<HTMLElement>('button');
        if (!f?.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  useEffect(() => {
    const active = rail.current?.querySelector<HTMLElement>('[aria-current="true"]');
    active?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [index]);

  const down = (e: ReactPointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY };
  };
  const up = (e: ReactPointerEvent) => {
    const s = swipe.current;
    swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
  };

  const im = images[index];
  /* on the body, so no page layer can keep it under the header */
  return createPortal(
    <div ref={dialog} className={styles.lightbox} role="dialog" aria-modal="true" aria-label={`${title}, board ${index + 1} of ${n}`} data-theme="dark">
      <div className={styles.lbBar}>
        <p className={styles.lbTitle}>{title}</p>
        <p className={styles.lbCount} aria-live="polite">
          {pad2(index + 1)} / {pad2(n)}
        </p>
        <button ref={close} type="button" className={styles.lbRound} onClick={onClose} aria-label="Close">
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className={styles.lbStage} onPointerDown={down} onPointerUp={up}>
        <button type="button" className={`${styles.lbRound} ${styles.lbPrev}`} onClick={() => go(-1)} aria-label="Previous board">
          <Icon name="arrow-left" size={18} />
        </button>
        <Img key={im.src} src={im.src} alt={im.alt} w={im.w} h={im.h} eager className={styles.lbImg} />
        <button type="button" className={`${styles.lbRound} ${styles.lbNext}`} onClick={() => go(1)} aria-label="Next board">
          <Icon name="arrow-right" size={18} />
        </button>
      </div>
      <div ref={rail} className={styles.lbRail}>
        {images.map((t, i) => (
          <button
            key={t.src}
            type="button"
            className={styles.lbThumb}
            aria-current={i === index ? 'true' : undefined}
            aria-label={`Board ${i + 1}`}
            onClick={() => onIndex(i)}
          >
            <Img src={t.thumb ?? t.src} alt="" w={t.w} h={t.h} eager />
          </button>
        ))}
      </div>
    </div>,
    document.body,
  );
}
