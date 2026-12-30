import { HeroWire } from '../case-study/art/heroWires';
import type { Project } from '../types/project';
import styles from './media.module.css';

/** The same window in the same place, holding the homepage as a wireframe. */
export function ProjectHeroWire({ p }: { p: Project }) {
  if (p.kind !== 'case-study') return null;
  return (
    <div className={`${styles.hero} ${styles.heroSite}`}>
      <div className={styles.heroWindow}>
        <div className={`${styles.window} ${styles.windowWire}`}>
          <div className={styles.windowBar} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <div className={styles.windowBody}>
            <HeroWire slug={p.slug} title={p.title} />
          </div>
        </div>
      </div>
    </div>
  );
}
