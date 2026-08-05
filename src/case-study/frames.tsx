import type { ReactNode } from 'react';
import styles from './CaseStudy.module.css';

export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar}>
        <span className={styles.browserDot} style={{ background: '#ff5f57' }} />
        <span className={styles.browserDot} style={{ background: '#febc2e' }} />
        <span className={styles.browserDot} style={{ background: '#28c840' }} />
        <span className={styles.browserUrl}>{url}</span>
      </div>
      <div className={styles.browserBody}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ label }: { label: string }) {
  return (
    <div>
      <div className={styles.phone}>
        <div className={styles.phoneNotch} />
        <div className={styles.phoneScreen}>{label}</div>
      </div>
      <div className={styles.phoneCaption}>{label}</div>
    </div>
  );
}
