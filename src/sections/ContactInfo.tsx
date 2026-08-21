import { Reveal } from '../components/Reveal';
import { STUDIO_EMAIL } from '../data/contact';
import { pointerGlow } from '../lib/pointerGlow';
import styles from './Contact.module.css';

const channels = [
  {
    icon: '✉️',
    label: 'Email',
    value: STUDIO_EMAIL,
    href: `mailto:${STUDIO_EMAIL}`,
  },
  { icon: '📍', label: 'Based in', value: 'India · Available worldwide' },
  { icon: '⏱️', label: 'Reply time', value: 'Within 24 hours, by a human' },
];

const nextSteps = [
  'A creative director reads your brief personally.',
  'We reply with an honest take — including if we’re the wrong fit.',
  'If it’s a match, we scope timeline and cost before any invoice.',
];

/**
 * The panel opposite the form. Every row is a real destination now — the email
 * is a `mailto:`, not a line of text — and "what happens next" answers the
 * question that actually stops people from sending a brief.
 */
export function ContactInfo() {
  return (
    <Reveal className={styles.info}>
      <div className={styles.status}>
        <span className={styles.statusDot} aria-hidden="true" />
        Taking on new projects this quarter
      </div>

      <h3>Ready to stand out?</h3>
      <p>
        Fill out the form and one of our creative directors will personally review your brief. No
        automated replies, no junior account managers — just honest, expert input from day one.
      </p>

      <div className={styles.channels}>
        {channels.map((channel) => {
          const content = (
            <>
              <span className={styles.channelIcon}>{channel.icon}</span>
              <span className={styles.channelText}>
                <span className={styles.channelLabel}>{channel.label}</span>
                <span className={styles.channelValue}>{channel.value}</span>
              </span>
              {channel.href && (
                <span className={styles.channelArrow} aria-hidden="true">
                  →
                </span>
              )}
            </>
          );

          return channel.href ? (
            <a
              key={channel.label}
              className={styles.channel}
              href={channel.href}
              data-cursor="click"
              onPointerMove={pointerGlow}
            >
              {content}
            </a>
          ) : (
            <div key={channel.label} className={styles.channel} onPointerMove={pointerGlow}>
              {content}
            </div>
          );
        })}
      </div>

      <div className={styles.note}>
        <div className={styles.noteTitle}>What happens next</div>
        <ol className={styles.steps}>
          {nextSteps.map((step, i) => (
            <li key={step}>
              <span className={styles.stepNum}>{i + 1}</span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
