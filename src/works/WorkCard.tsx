import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import { assetUrl } from '../lib/assetUrl';
import type { Project } from '../types/project';
import styles from './WorksGrid.module.css';

type WorkCardProps = {
  project: Project;
  delay?: 1 | 2 | 3;
};

/** `span` picks the column count, `ratio` the card's shape — both follow the medium. */
const SPAN_CLASS = {
  wide: styles.spanWide,
  half: styles.spanHalf,
  third: styles.spanThird,
  quarter: styles.spanQuarter,
} as const;

const RATIO_CLASS = {
  '21:8': styles.ratio218,
  '16:9': styles.ratio169,
  '4:5': styles.ratio45,
  '9:16': styles.ratio916,
} as const;

const TAP_HINT = {
  'case-study': 'Read case study',
  gallery: 'View the work',
  reel: 'Watch',
} as const;

export function WorkCard({ project, delay }: WorkCardProps) {
  const { discipline, span, ratio, kind } = project;
  const videoRef = useRef<HTMLVideoElement>(null);

  /*
   * A full-bleed 21:8 illustration carries its own left-aligned text, so it
   * needs a left scrim as well — otherwise the card's title collides with the
   * artwork's. Narrower cards only need the bottom one.
   */
  const wideArt = ratio === '21:8';

  /*
   * A static thumbnail on a video card reads as dead. The loop is muted and
   * only fetched on hover; `prefers-reduced-motion` viewers never see it move
   * because the CSS below stops it and play() on a paused-by-preference
   * element is harmless.
   */
  const reel = project.kind === 'reel' ? project : undefined;
  const preview = reel?.preview;

  /*
   * A reel always has a poster frame; a gallery has one when the piece has real
   * artwork to show rather than a drawn thumbnail. Either way the image wins
   * over `thumb` — the work itself beats a stand-in for it.
   */
  const poster = reel?.poster ?? (project.kind === 'gallery' ? project.poster : undefined);
  const playPreview = () => videoRef.current?.play().catch(() => {});
  const stopPreview = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    v.currentTime = 0;
  };

  return (
    <Reveal
      as={Link}
      to={`/projects/${project.slug}`}
      delay={delay}
      data-cursor="view"
      className={`${styles.card} ${SPAN_CLASS[span]}`}
      onMouseEnter={preview ? playPreview : undefined}
      onMouseLeave={preview ? stopPreview : undefined}
    >
      <div className={`${styles.thumb} ${RATIO_CLASS[ratio]}`}>
        <div className={styles.thumbBg} style={{ background: project.bg }}>
          {/*
            Case studies draw their artwork as inline SVG in `thumb`. Reels and
            published graphic work have a real image instead, so that renders —
            the gradient behind stays as the letterbox for anything that
            doesn't fill the card's ratio.
          */}
          {poster ? (
            <img className={styles.poster} src={assetUrl(poster)} alt="" loading="lazy" />
          ) : (
            project.thumb
          )}
        </div>

        {reel?.preview && (
          <video
            ref={videoRef}
            className={styles.preview}
            src={assetUrl(reel.preview)}
            poster={assetUrl(reel.poster)}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
          />
        )}

        <div className={`${styles.overlay} ${wideArt ? styles.overlayWide : ''}`} />

        {reel && (
          <>
            <span className={styles.play} aria-hidden="true" />
            {/* Runtime is optional — an empty badge is worse than none. */}
            {reel.video.duration && (
              <span className={styles.duration}>{reel.video.duration}</span>
            )}
          </>
        )}

        <div className={styles.info}>
          <div className={`${styles.cat} ${styles[discipline]}`}>{project.cat}</div>
          <div className={styles.title}>{project.title}</div>
          <div className={styles.sub}>{project.sub}</div>
          <div className={styles.tapHint}>{TAP_HINT[kind]}</div>
        </div>
      </div>
    </Reveal>
  );
}
