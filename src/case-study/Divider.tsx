import type { DividerSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function Divider({ section }: { section: DividerSection }) {
  return (
    <div className={styles.slide}>
      <div className={styles.slideTitle}>
        {section.title.replace(/\.$/, '')}
        <span className={styles.dot}>.</span>
      </div>
      {section.sub && <div className={styles.slideSub}>{section.sub}</div>}
    </div>
  );
}
