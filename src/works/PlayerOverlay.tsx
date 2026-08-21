import { useOverlay } from '../hooks/useOverlay';
import { assetUrl } from '../lib/assetUrl';
import { ccvPlayerUrl } from '../lib/behance';
import type { ReelProject, ReelSource } from '../types/project';
import shell from './Overlay.module.css';
import styles from './PlayerOverlay.module.css';

/**
 * Where the piece plays — inside the window, in every case.
 *
 * YouTube and Vimeo open *playing*: the visitor clicked a card with a play
 * button on it, so starting is what they asked for. Both embeds are
 * nocookie/dnt.
 *
 * Behance work plays through Adobe's own player rather than Behance's project
 * frame — see `lib/behance.ts` for why. Same result: a bare player, no chrome.
 */
function embedUrl(video: ReelSource) {
  switch (video.provider) {
    case 'youtube':
      return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`;
    case 'vimeo':
      return `https://player.vimeo.com/video/${video.id}?autoplay=1&dnt=1`;
    case 'behance':
      return ccvPlayerUrl(video.player);
  }
}

export function PlayerOverlay({
  project,
  onClose,
}: {
  project: ReelProject;
  onClose: () => void;
}) {
  useOverlay({ onClose, title: project.title });

  const vertical = project.ratio === '9:16';
  const { video, brief, credits } = project;
  const src = embedUrl(video);

  /*
   * Only the rows we actually have. A portfolio shouldn't print "Client —
   * undefined", and it shouldn't invent one to avoid that either.
   */
  const meta: [string, string][] = [
    ['Client', brief?.client ?? ''],
    ['Ran on', brief?.ranOn ?? ''],
    ['Runtime', video.duration ?? ''],
    ['Year', brief?.year ? String(brief.year) : ''],
    ['Role', credits?.join(' · ') ?? ''],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  return (
    <div className={shell.backdrop} onClick={onClose} data-cursor="click">
      <div className={shell.window} onClick={(e) => e.stopPropagation()}>
        <div className={styles.stage}>
          <div className={`${styles.frame} ${vertical ? styles.vertical : ''}`}>
            {src ? (
              <iframe
                src={src}
                title={project.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              /*
                Only reached if a Behance URL ever arrives without a gallery id
                in it. The window shows the poster and hands the viewer a way to
                watch — an honest fallback rather than an empty black box.
              */
              <div className={styles.offsite}>
                <img src={assetUrl(project.poster)} alt="" className={styles.offsitePoster} />
                <a
                  className={styles.offsiteCta}
                  href={video.provider === 'behance' ? video.url : '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="click"
                >
                  Watch on Behance
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            )}
          </div>
        </div>

        <div className={styles.foot}>
          <div>
            <div className={styles.title}>{project.title}</div>
            <div className={styles.sub}>{project.sub}</div>
          </div>

          {meta.length > 0 && (
            <dl className={styles.meta}>
              {meta.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* The frame plays the piece; this is for anyone who wants the source. */}
          {video.provider === 'behance' && (
            <a
              className={styles.source}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="click"
            >
              Open on Behance
              <span aria-hidden="true">↗</span>
            </a>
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
        aria-label="Close video"
        data-cursor="click"
      >
        ✕
      </button>
    </div>
  );
}
