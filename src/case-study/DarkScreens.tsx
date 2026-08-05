import type { DarkScreensSection } from '../types/project';
import { PhoneFrame } from './frames';
import styles from './CaseStudy.module.css';

export function DarkScreens({ section }: { section: DarkScreensSection }) {
  return (
    <div className={styles.darkSection}>
      <div className={styles.darkTitle}>{section.title}</div>
      <div className={styles.darkPhonesRow}>
        {section.labels.map((label) => (
          <PhoneFrame key={label} label={label} />
        ))}
      </div>
    </div>
  );
}
