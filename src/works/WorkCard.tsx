import { Reveal } from '../components/Reveal';
import type { Project } from '../types/project';
import styles from './WorksGrid.module.css';

type WorkCardProps = {
  project: Project;
  delay?: 1 | 2 | 3;
  onOpen: () => void;
};

export function WorkCard({ project, delay, onOpen }: WorkCardProps) {
  const wide = project.kind === 'case-study';
  const sub = project.kind === 'simple' ? project.sub : project.sub.split('\n')[0];

  return (
    <Reveal
      as="button"
      delay={delay}
      onClick={onOpen}
      data-cursor="click"
      className={`${styles.card} ${wide ? styles.cardWide : styles.cardHalf}`}
    >
      <div className={`${styles.thumb} ${wide ? styles.thumbWide : ''}`}>
        <div className={styles.thumbBg} style={{ background: project.bg }}>
          {project.thumb}
        </div>
        <div className={styles.overlay} />
        <div className={styles.info}>
          <div className={styles.cat}>{project.cat}</div>
          <div className={styles.title}>{project.title}</div>
          <div className={styles.sub}>{sub}</div>
          <div className={styles.tapHint}>View case study</div>
        </div>
      </div>
    </Reveal>
  );
}
