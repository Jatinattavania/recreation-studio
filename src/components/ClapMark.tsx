import { ARM_DEG, CLAP_ARM, CLAP_BAR, CLAP_R, CLAP_TRI, CLAP_VIEWBOX, HINGE } from '../brand/clapData';
import styles from './ClapMark.module.css';

/**
 * The clapperboard mark in 2D with a working arm. `clap` strikes it shut once
 * and lets it fall back open; it plays each time the key changes.
 */
export function ClapMark({ className, clapKey, shut }: { className?: string; clapKey?: number | string; shut?: boolean }) {
  return (
    <svg
      className={[styles.mark, shut ? styles.shut : '', className].filter(Boolean).join(' ')}
      viewBox={CLAP_VIEWBOX}
      aria-hidden="true"
      focusable="false"
      style={{ ['--arm' as string]: `${ARM_DEG}deg` }}
    >
      <path className={styles.light} fillRule="evenodd" d={CLAP_R} />
      <path className={styles.tri} d={CLAP_TRI} />
      <path className={styles.light} fillRule="evenodd" d={CLAP_BAR} />
      <g transform={`translate(${HINGE.x} ${HINGE.y})`}>
        <g key={clapKey} className={clapKey !== undefined ? `${styles.arm} ${styles.clap}` : styles.arm}>
          <path className={styles.light} fillRule="evenodd" transform={`translate(${-HINGE.x} ${-HINGE.y})`} d={CLAP_ARM} />
        </g>
      </g>
    </svg>
  );
}
