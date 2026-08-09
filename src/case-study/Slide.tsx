import type { ReactNode } from 'react';
import { Reveal } from '../components/Reveal';
import type { SlideFrame, TitlePos } from '../types/caseStudy';
import styles from './CaseStudy.module.css';
import { useChrome } from './chrome';

const POS_CLASS: Record<TitlePos, string> = {
  tl: styles.titleTl,
  bl: styles.titleBl,
  bc: styles.titleBc,
  br: styles.titleBr,
  center: styles.titleCenter,
};

type SlideProps = SlideFrame & { children?: ReactNode };

/**
 * One full-viewport page of the case study: the fixed label rail, the slide body,
 * and the display title. The title hangs off the *bottom* edge by default — only
 * `tl` (slide leads with its heading) and `center` (pure divider) sit above the body.
 */
export function Slide({ title, titlePos = 'bl', sub, tone, bleed, children }: SlideProps) {
  const { studio, label, role, site } = useChrome();
  const leads = titlePos === 'tl' || titlePos === 'center';

  const titleBlock = title ? (
    <Reveal className={`${styles.titleWrap} ${POS_CLASS[titlePos]}`} delay={leads ? undefined : 2}>
      <h2 className={styles.bigTitle}>
        {title}
        <span className={styles.dot}>.</span>
      </h2>
      {sub && <p className={styles.titleSub}>{sub}</p>}
    </Reveal>
  ) : null;

  const cls = [
    styles.slide,
    tone === 'dark' ? styles.slideDark : '',
    bleed ? styles.slideBleed : '',
    titlePos === 'center' ? styles.slideCentered : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section className={cls}>
      <div className={styles.railTop}>
        <span className={styles.studio}>{studio}</span>
        <span className={styles.rule} />
        <span className={styles.label}>{label}</span>
      </div>

      {leads && titleBlock}
      {children && <Reveal className={styles.body}>{children}</Reveal>}
      {!leads && titleBlock}

      <div className={styles.railBottom}>
        <span>{role}</span>
        <span>{site}</span>
      </div>
    </section>
  );
}
