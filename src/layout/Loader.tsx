import { useEffect, useState } from 'react';
import logo from '../assets/logo.jpg';
import styles from './Loader.module.css';

export function Loader() {
  const [fading, setFading] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 2000);
    const goneTimer = setTimeout(() => setGone(true), 2600);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(goneTimer);
    };
  }, []);

  if (gone) return null;

  return (
    <div className={`${styles.loader} ${fading ? styles.loaderHidden : ''}`}>
      <div className={styles.loaderR}>
        <img src={logo} alt="ReCreation Studio" />
      </div>
      <div className={styles.barWrap}>
        <div className={styles.bar} />
      </div>
      <div className={styles.text}>Loading ReCreation Studio</div>
    </div>
  );
}
