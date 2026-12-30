import type { ReactNode } from 'react';
import { usePageReady } from '../layout/transition';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';
import styles from './PageIntro.module.css';

/**
 * The top of an inner page: the name set very large, and beside it a pane of
 * glass with the lead and an optional aside (a clock, a button), lit from
 * behind as the home hero is.
 */
export function PageIntro({
  title,
  lede,
  aside,
  count,
  theme = 'dark',
}: {
  title: string;
  lede: string;
  aside?: ReactNode;
  count?: number;
  theme?: 'dark' | 'light';
}) {
  const ready = usePageReady();
  return (
    <section className={styles.intro} data-theme={theme} aria-labelledby="page-title">
      <div className={styles.titleRow}>
        <SplitText as="h1" id="page-title" className={styles.title} text={title} start={ready} delay={80} />
        {count !== undefined && (
          <Reveal start={ready} delay={420} y={12} className={styles.count}>
            <span>{count}</span>
          </Reveal>
        )}
      </div>
      <Reveal start={ready} delay={320} y={32} className={styles.side}>
        <div className={styles.panel}>
          <p className={styles.lede}>{lede}</p>
          {aside && <div className={styles.aside}>{aside}</div>}
        </div>
      </Reveal>
    </section>
  );
}
