import type { RoleSection } from '../types/project';
import { PhoneFrame } from './frames';
import styles from './CaseStudy.module.css';

export function Role({ section, phoneLabels }: { section: RoleSection; phoneLabels: string[] }) {
  return (
    <div className={styles.role}>
      <div>
        <div className={styles.sectionEye}>My Role</div>
        <div className={styles.roleBig}>
          My
          <br />
          Role<span className={styles.dot}>.</span>
        </div>
        <p className={styles.roleText}>{section.text}</p>
        <div className={styles.roleBullets}>
          {section.bullets.map((bullet) => (
            <div key={bullet} className={styles.rb}>
              {bullet}
            </div>
          ))}
        </div>
      </div>
      {phoneLabels.length > 0 && (
        <div className={styles.phonesRow}>
          {phoneLabels.slice(0, 2).map((label) => (
            <PhoneFrame key={label} label={label} />
          ))}
        </div>
      )}
    </div>
  );
}
