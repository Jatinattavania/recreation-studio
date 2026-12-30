import { useRef } from 'react';
import { Icon } from '../components/Icon';
import { TLink } from '../layout/transition';
import type { Project } from '../types/project';
import { kindLabel, ProjectCardMedia } from './media';
import styles from './NextProject.module.css';
import { keepDots } from './ink';

/** The end of a project page leads straight into the next one. */
export function NextProject({ p }: { p: Project }) {
  const media = useRef<HTMLDivElement>(null);
  return (
    <section className={styles.next} data-theme="dark" aria-label="Next project">
      <TLink
        to={`/projects/${p.slug}`}
        className={styles.link}
        data-cursor="next"
        expand={() => {
          const el = media.current;
          return el ? { slug: p.slug, rect: el.getBoundingClientRect(), radius: 28 } : undefined;
        }}
      >
        <span className={styles.text}>
          <span className={styles.label}>
            Next project <Icon name="arrow-right" size={16} />
          </span>
          <span className={styles.title}>{p.title}</span>
          <span className={styles.cat}>
            {kindLabel[p.kind]} · {keepDots(p.cat)}
          </span>
        </span>
        <span ref={media} className={styles.media}>
          <ProjectCardMedia p={p} />
        </span>
      </TLink>
    </section>
  );
}
