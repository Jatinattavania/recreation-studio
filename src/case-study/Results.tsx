import type { ResultsSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function Results({ section }: { section: ResultsSection }) {
  return (
    <div className={styles.resultsWrap}>
      <div className={styles.sectionEye}>Project Outcomes</div>
      <div className={styles.slideTitle}>
        Results that matter<span className={styles.dot}>.</span>
      </div>
      <div className={styles.resultsGrid}>
        {section.stats.map((stat) => (
          <div key={stat.label} className={styles.rc}>
            <div className={styles.rcVal}>{stat.val}</div>
            <div className={styles.rcLabel}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div className={styles.processTitle}>
        {section.processTitle.replace(/\.$/, '')}
        <span className={styles.dot}>.</span>
      </div>
      <div className={styles.processRow}>
        {section.steps.map((step) => (
          <div key={step.num} className={styles.pc}>
            <div className={styles.pcNum}>{step.num}</div>
            <span className={styles.pcIcon}>{step.icon}</span>
            <div className={styles.pcTitle}>{step.title}</div>
            <div className={styles.pcDesc}>{step.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
