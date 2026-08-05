import { marqueeItems } from '../data/marquee';
import styles from './Marquee.module.css';

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div className={styles.wrap}>
      <div className={styles.track}>
        {items.map((item, i) => (
          <div key={`${item}-${i}`} className={styles.item}>
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
