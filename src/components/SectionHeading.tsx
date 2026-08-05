import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import styles from './SectionHeading.module.css';

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  center?: boolean;
  style?: React.CSSProperties;
};

export function SectionHeading({ eyebrow, title, sub, center, style }: SectionHeadingProps) {
  return (
    <Reveal style={style}>
      <div className={`${styles.eyebrow} ${center ? styles.center : ''}`}>{eyebrow}</div>
      <h2 className={styles.title}>{title}</h2>
      {sub && <p className={styles.sub}>{sub}</p>}
    </Reveal>
  );
}
