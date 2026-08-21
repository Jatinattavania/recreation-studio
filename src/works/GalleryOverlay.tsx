import { useCallback, useEffect, useState } from 'react';
import { useOverlay } from '../hooks/useOverlay';
import { assetUrl } from '../lib/assetUrl';
import type { GalleryProject } from '../types/project';
import styles from './GalleryOverlay.module.css';
import shell from './Overlay.module.css';

/**
 * Graphic-design work opens here rather than in the case-study document: the
 * artwork *is* the deliverable, so it gets the whole window and the writing
 * gets four lines. Arrow keys move; Escape closes (via `useOverlay`).
 *
 * The boards are held locally, in `public/work/<slug>/`. Framing the live
 * Behance project was tried instead and removed: the embed scales one board to
 * the frame's width and pins Behance's own footer across it, so the visitor
 * sees a crop of the work and somebody else's branding. `source` survives as a
 * quiet link out, which is all that was worth keeping.
 */
export function GalleryOverlay({
  project,
  onClose,
}: {
  project: GalleryProject;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(0);
  const count = project.images.length;

  useOverlay({ onClose, title: project.title });

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + count) % count),
    [count]
  );

  useEffect(() => {
    // A framed project has nothing to step through, and `% 0` is NaN.
    if (count < 2) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go, count]);

  // A different project reuses this window — start at its first image.
  useEffect(() => setIndex(0), [project.slug]);

  const image = project.images[index];
  const { client, deliverable, tools, year } = project.brief;

  /*
   * Only the rows we actually have — same rule as the player. An empty
   * "Client —" row is worse than three rows, and inventing one to fill it is
   * worse than both.
   */
  const meta: [string, string][] = [
    ['Client', client ?? ''],
    ['Deliverable', deliverable],
    ['Tools', tools?.join(' · ') ?? ''],
    ['Year', year ? String(year) : ''],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <div className={shell.backdrop} onClick={onClose} data-cursor="click">
      <div className={shell.window} onClick={(e) => e.stopPropagation()}>
        <div className={styles.stage}>
          {image && (
            <img
              className={styles.art}
              src={assetUrl(image.src)}
              alt={image.alt}
              width={image.w}
              height={image.h}
            />
          )}

          {count > 1 && (
            <>
              <button
                type="button"
                className={`${styles.arrow} ${styles.prev}`}
                onClick={() => go(-1)}
                aria-label="Previous image"
                data-cursor="click"
              >
                ‹
              </button>
              <button
                type="button"
                className={`${styles.arrow} ${styles.next}`}
                onClick={() => go(1)}
                aria-label="Next image"
                data-cursor="click"
              >
                ›
              </button>
              <div className={styles.counter}>
                {index + 1} / {count}
              </div>
            </>
          )}
        </div>

        <div className={styles.foot}>
          <div className={styles.brief}>
            <div className={styles.title}>{project.title}</div>
            <dl className={styles.meta}>
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            {/* The artwork is here; this is only for anyone wanting the source. */}
            {project.source && (
              <a
                className={styles.source}
                href={project.source}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="click"
              >
                Open on Behance
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>

          {count > 1 && (
            <div className={styles.strip}>
              {project.images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  className={`${styles.thumb} ${i === index ? styles.selected : ''}`}
                  onClick={() => setIndex(i)}
                  aria-label={`Image ${i + 1}`}
                  aria-current={i === index}
                  data-cursor="click"
                >
                  <img src={assetUrl(img.thumb ?? img.src)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <button
        type="button"
        className={shell.close}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close gallery"
        data-cursor="click"
      >
        ✕
      </button>
    </div>
  );
}
