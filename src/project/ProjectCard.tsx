import { useRef, type CSSProperties } from 'react';
import { TLink } from '../layout/transition';
import type { Project } from '../types/project';
import { kindLabel, ProjectCardMedia } from './media';
import styles from './ProjectCard.module.css';
import { keepDots } from './ink';

type Props = {
  p: Project;
  /** CSS aspect ratio of the picture, e.g. "4 / 3". */
  ratio?: string;
  eager?: boolean;
  className?: string;
  showKind?: boolean;
  style?: CSSProperties;
};

/**
 * A project on a grid. Clicking it opens the project with the card-to-page
 * cut: the picture grows to fill the screen and becomes the page's top.
 */
export function ProjectCard({ p, ratio = '4 / 3', eager, className, showKind, style }: Props) {
  const media = useRef<HTMLDivElement>(null);
  return (
    <article className={[styles.card, className].filter(Boolean).join(' ')} style={style}>
      <TLink
        to={`/projects/${p.slug}`}
        className={styles.link}
        data-cursor={p.kind === 'reel' ? 'play' : 'view'}
        expand={() => {
          const el = media.current;
          if (!el) return undefined;
          return { slug: p.slug, rect: el.getBoundingClientRect(), radius: 24 };
        }}
      >
        <div ref={media} className={styles.media} style={{ aspectRatio: ratio }}>
          <ProjectCardMedia p={p} eager={eager} />
        </div>
        <div className={styles.info}>
          <h3 className={styles.title}>{p.title}</h3>
          <p className={styles.cat}>
            {showKind && <span className={styles.kind}>{kindLabel[p.kind]}</span>}
            {keepDots(p.cat)}
          </p>
        </div>
      </TLink>
    </article>
  );
}
