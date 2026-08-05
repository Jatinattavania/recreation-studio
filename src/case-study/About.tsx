import type { AboutSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function About({ section }: { section: AboutSection }) {
  return (
    <div className={styles.about}>
      <div className={styles.sectionEye}>About the Project</div>
      <div className={styles.aboutGrid}>
        <div className={styles.acol}>
          <div className={styles.acolTitle}>Skills in Use</div>
          <div className={styles.acolBar} />
          <div className={styles.skillChips}>
            {section.skills.map((skill) => (
              <span key={skill} className={styles.sc}>
                {skill}
              </span>
            ))}
          </div>
          <div className={styles.projCard}>
            {section.projectInfo.map((row) => (
              <div key={row.k} className={styles.projRow}>
                <strong>{row.k}</strong> {row.v}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.acol}>
          <div className={styles.acolTitle}>About the Project</div>
          <div className={styles.acolBar} />
          {section.aboutParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className={styles.acol}>
          <div className={styles.acolTitle}>Achieved</div>
          <div className={styles.acolBar} />
          <ul>
            {section.achieved.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.csGrid}>
        <div>
          <div className={styles.csLabel}>The Challenge</div>
          <div className={styles.csText}>{section.challenge}</div>
        </div>
        <div>
          <div className={styles.csLabel}>Our Solution</div>
          <div className={styles.csText}>{section.solution}</div>
        </div>
      </div>
    </div>
  );
}
