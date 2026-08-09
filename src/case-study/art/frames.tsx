import type { ReactNode } from 'react';
import styles from '../CaseStudy.module.css';

/** Chrome-less device shells the case-study artwork mounts screens into. */

export function BrowserFrame({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className={styles.browser}>
      <div className={styles.browserBar}>
        <span className={styles.browserDot} />
        <span className={styles.browserDot} />
        <span className={styles.browserDot} />
        <span className={styles.browserUrl}>{url}</span>
      </div>
      <div className={styles.browserBody}>{children}</div>
    </div>
  );
}

export function PhoneFrame({ children, caption }: { children: ReactNode; caption?: string }) {
  return (
    <div>
      <div className={styles.phone}>
        <div className={styles.phoneScreen}>
          <div className={styles.phoneNotch} />
          {children}
        </div>
      </div>
      {caption && <div className={styles.phoneCaption}>{caption}</div>}
    </div>
  );
}

export function PhoneRow({ children }: { children: ReactNode }) {
  return <div className={styles.phoneRow}>{children}</div>;
}
