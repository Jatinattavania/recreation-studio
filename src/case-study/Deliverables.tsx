import type { DeliverablesSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function Deliverables({ section }: { section: DeliverablesSection }) {
  return (
    <div className={styles.del}>
      <div className={styles.sectionEye}>Final Deliverables</div>
      <div className={styles.delStrip}>
        {section.items.map((item) => (
          <div key={item.label} className={styles.di}>
            <div className={styles.diIcon}>{item.icon}</div>
            <div className={styles.diLabel}>{item.label}</div>
            {item.sub && <div className={styles.diSub}>{item.sub}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
