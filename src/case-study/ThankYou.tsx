import type { ThankYouSection } from '../types/project';
import styles from './CaseStudy.module.css';

export function ThankYou({ section }: { section: ThankYouSection }) {
  return (
    <section className={styles.ty}>
      {section.metas.map((meta) => (
        <p key={meta} className={styles.tyMeta}>
          {meta}
        </p>
      ))}
      <div className={styles.tyTitle}>
        Thank You<span className={styles.dot}>.</span>
      </div>
      <div className={styles.tyBtns}>
        {section.buttons.map((btn) => (
          <a
            key={btn.label}
            href={btn.href}
            target={btn.href.startsWith('http') ? '_blank' : undefined}
            rel={btn.href.startsWith('http') ? 'noreferrer' : undefined}
            className={btn.variant === 'primary' ? styles.btnPrimary : styles.btnSecondary}
          >
            {btn.label}
          </a>
        ))}
      </div>
    </section>
  );
}
