import { useEffect, useRef } from 'react';
import type { CaseStudyProject } from '../types/project';
import { CaseStudyPage } from './CaseStudyPage';
import styles from './CaseStudyOverlay.module.css';

export function CaseStudyOverlay({
  project,
  onClose,
}: {
  project: CaseStudyProject;
  onClose: () => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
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
        <button className={styles.close} onClick={onClose} data-cursor="click">
          ✕
        </button>
        <div className={styles.scroll} ref={scrollRef}>
          <CaseStudyPage project={project} />
        </div>
      </div>
    </div>
  );
}
