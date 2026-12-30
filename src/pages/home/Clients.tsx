import { Marquee } from '../../components/Marquee';
import styles from './Clients.module.css';

/* Every name here is on the work itself: the case studies and the boards. */
const NAMES = [
  'Unicorn Medi Spa',
  'ASAS Capital',
  'Krypton Global RE',
  'Amblitz Design',
  'Not Gone Yet',
  'NiHTEK',
  'Samoa IBFC',
  'Office Square',
  'Realtrium',
  'Domus Realty',
];

function Play() {
  return (
    <svg className={styles.sep} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 3.6v12.8c0 .7.8 1.1 1.4.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4C5.8 2.5 5 2.9 5 3.6Z" fill="currentColor" />
    </svg>
  );
}

/** The names the studio has built for, drifting past on night. */
export function Clients() {
  return (
    <section className={styles.clients} data-theme="dark" aria-labelledby="clients-title">
      <h2 id="clients-title" className={styles.title}>
        Some of the names we have built for
      </h2>
      <Marquee speed={60} label="Client names">
        {NAMES.map((n) => (
          <span key={n} className={styles.item}>
            {n}
            <Play />
          </span>
        ))}
      </Marquee>
      <ul className="sr-only">
        {NAMES.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </section>
  );
}
