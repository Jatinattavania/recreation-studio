import { Reveal } from '../components/Reveal';
import styles from './Contact.module.css';

export function ContactInfo() {
  return (
    <Reveal className={styles.info}>
      <h3>Ready to stand out?</h3>
      <p>
        Fill out the form and one of our creative directors will personally review your brief. No
        automated replies, no junior account managers — just honest, expert input from day one.
      </p>
      <div className={styles.detail}>
        <div className={styles.detailIcon}>✉️</div>
        <span>hello@recreationstudio.in</span>
      </div>
      <div className={styles.detail}>
        <div className={styles.detailIcon}>📍</div>
        <span>India · Available Worldwide</span>
      </div>
      <div className={styles.detail}>
        <div className={styles.detailIcon}>⏱️</div>
        <span>Response within 24 hours</span>
      </div>
      <div className={styles.note}>
        <div className={styles.noteTitle}>Not sure what you need?</div>
        <div className={styles.noteText}>
          Email us directly and describe what you're trying to build — we'll help you figure out
          the right service before any call or meeting.
        </div>
      </div>
    </Reveal>
  );
}
