import type { BentoSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function Bento({ section }: { section: BentoSection }) {
  return (
    <div className={styles.bentoWrap}>
      {(section.big || section.desc) && (
        <div className={styles.bentoHeader}>
          {section.big && <div className={styles.bentoBig}>{section.big}</div>}
          {section.desc && <div className={styles.bentoDesc}>{section.desc}</div>}
        </div>
      )}
      <div className={styles.bentoGrid}>
        {section.cards.map((card) => (
          <div key={card.title} className={`${styles.bc} ${card.wide ? styles.bcWide : ''}`}>
            <div className={styles.bcEye}>{card.eye}</div>
            <div className={styles.bcTitle}>{card.title}</div>
            {card.desc && <div className={styles.bcDesc}>{card.desc}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}
