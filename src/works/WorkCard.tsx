import { Link } from 'react-router-dom';
import { Reveal } from '../components/Reveal';
import type { Project } from '../types/project';
import styles from './WorksGrid.module.css';

type WorkCardProps = {
  project: Project;
  delay?: 1 | 2 | 3;
  onOpen: () => void;
};

export function WorkCard({ project, delay, onOpen }: WorkCardProps) {
  const wide = project.span === 'wide';
  const caseStudy = project.kind === 'case-study';

  const body = (
    <div className={`${styles.thumb} ${wide ? styles.thumbWide : ''}`}>
      <div className={styles.thumbBg} style={{ background: project.bg }}>
        {project.thumb}
      </div>
      <div className={`${styles.overlay} ${wide ? styles.overlayWide : ''}`} />
      <div className={styles.info}>
        <div className={styles.cat}>{project.cat}</div>
        <div className={styles.title}>{project.title}</div>
        <div className={styles.sub}>{project.sub}</div>
        <div className={styles.tapHint}>{caseStudy ? 'Read case study' : 'View project'}</div>
      </div>
    </div>
  );

  const className = `${styles.card} ${wide ? styles.cardWide : styles.cardHalf}`;

  // A case study is a route; a simple project opens a modal in place.
  return caseStudy ? (
    <Reveal
      as={Link}
      to={`/works/${project.slug}`}
      delay={delay}
      data-cursor="view"
      className={className}
    >
      {body}
    </Reveal>
  ) : (
    <Reveal as="button" delay={delay} onClick={onOpen} data-cursor="click" className={className}>
      {body}
    </Reveal>
  );
}
