import type { ResearchSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function Research({ section }: { section: ResearchSection }) {
  return (
    <div className={styles.research}>
      <div className={styles.sectionEye}>Discovery & Research</div>
      <div className={styles.researchNote}>
        <span className={styles.rnIcon}>+</span>
        {section.note}
      </div>
      <div className={styles.stickyGrid}>
        {section.questions.map((q) => (
          <div key={q.q} className={styles.sticky}>
            <div className={styles.stickyCat}>{q.cat}</div>
            <div className={styles.stickyQ}>{q.q}</div>
          </div>
        ))}
      </div>
      <div className={styles.bubbles}>
        {section.bubbles.map((bubble) => (
          <div key={bubble} className={styles.bubble}>
            {bubble}
          </div>
        ))}
      </div>
      <div className={styles.pullquote}>
        <p>{section.pullquote}</p>
      </div>
    </div>
  );
}
