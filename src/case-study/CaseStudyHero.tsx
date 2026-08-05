import type { CaseStudyProject } from '../types/project';
import { BrowserFrame } from './frames';
import styles from './CaseStudy.module.css';

export function CaseStudyHero({ project }: { project: CaseStudyProject }) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroLeft}>
        <div className={styles.chips}>
          {project.chips.map((chip) => (
            <span key={chip} className={styles.chip}>
              {chip}
            </span>
          ))}
        </div>
        <h1 className={styles.heroName}>
          {project.titleLines.map((line, i) => (
            <span key={i}>
              {line}
              <br />
            </span>
          ))}
          <span className={styles.hl}>{project.highlight}</span>
        </h1>
        <div className={styles.heroRule} />
        <p className={styles.heroSub}>{project.sub}</p>
        <div className={styles.heroMeta}>
          {project.meta.map((m) => (
            <div key={m.l} className={styles.hm}>
              <div className={styles.hmLabel}>{m.l}</div>
              <div className={styles.hmValue}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.heroRight}>
        <BrowserFrame url={project.liveUrl}>{project.thumb}</BrowserFrame>
      </div>
    </section>
  );
}
