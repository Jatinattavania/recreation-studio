import { useEffect } from 'react';
import { Button } from '../components/Button';
import type { SimpleProject } from '../types/project';
import styles from './ProjectModal.module.css';

export function ProjectModal({ project, onClose }: { project: SimpleProject; onClose: () => void }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  return (
    <div className={styles.backdrop} onClick={onClose} data-cursor="click">
      <div className={styles.box} onClick={(e) => e.stopPropagation()}>
        <div className={styles.visual}>
          <div style={{ position: 'absolute', inset: 0, background: project.bg }} />
          <div className={styles.visualOverlay} />
          <button className={styles.close} onClick={onClose} data-cursor="click">
            ✕
          </button>
        </div>
        <div className={styles.body}>
          <div className={styles.cat}>{project.cat}</div>
          <div className={styles.title}>{project.title}</div>
          <div className={styles.tags}>
            {project.tags.map((tag) => (
              <span key={tag} className={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
          <div className={styles.cols}>
            <div>
              <div className={styles.sectionLabel}>The Challenge</div>
              <div className={styles.text}>{project.challenge}</div>
            </div>
            <div>
              <div className={styles.sectionLabel}>Our Solution</div>
              <div className={styles.text}>{project.solution}</div>
            </div>
          </div>
          <div className={styles.results}>
            {project.results.map((result) => (
              <div key={result.lbl} className={styles.result}>
                <div className={styles.resultVal} style={{ color: result.color }}>
                  {result.val}
                </div>
                <div className={styles.resultLbl}>{result.lbl}</div>
              </div>
            ))}
          </div>
          <Button to="/contact" data-cursor="click">
            {project.cta}
          </Button>
        </div>
      </div>
    </div>
  );
}
