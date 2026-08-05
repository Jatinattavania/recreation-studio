import { Reveal } from '../components/Reveal';
import { cycleDelay } from '../lib/cycleDelay';
import { stats } from '../data/stats';
import styles from './StatsBar.module.css';

export function StatsBar() {
  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={cycleDelay(i)} className={styles.item}>
            <div className={styles.value}>{stat.value}</div>
            <div className={styles.label}>{stat.label}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
