import { Icon } from '../components/Icon';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { site } from '../data/site';
import { useCopy } from '../hooks/useCopy';
import { useStudioTime } from '../hooks/useStudioTime';
import { BriefForm } from './contact/BriefForm';
import styles from './Contact.module.css';

export function Contact() {
  const [copied, copy] = useCopy();
  const time = useStudioTime();

  return (
    <>
      <PageIntro title="Contact" lede={`Tell us what you're making. ${site.replyPromise}`} />

      <section className={styles.contact} data-theme="light" data-light="right" aria-label="Send a brief">
        <div className={styles.formCol}>
          <h2 className={styles.formTitle}>Send a brief</h2>
          <BriefForm />
        </div>

        <aside className={styles.side}>
          <Reveal className={styles.card} y={24}>
            <p className={styles.cardLabel}>Email</p>
            <a className={styles.mail} href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <button type="button" className={styles.copy} onClick={() => copy(site.email)}>
              <Icon name={copied ? 'check' : 'copy'} size={16} />
              {copied ? 'Copied' : 'Copy address'}
            </button>
          </Reveal>
          <Reveal className={styles.card} delay={100} y={24}>
            <p className={styles.cardLabel}>Studio time</p>
            <p className={styles.time}>{time}</p>
            <p className={styles.small}>
              We work from {site.place}, with clients in the UAE, the USA and Australia.
            </p>
          </Reveal>
          <Reveal className={styles.card} delay={200} y={24}>
            <p className={styles.cardLabel}>Elsewhere</p>
            <ul className={styles.socials}>
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {s.label}
                    <Icon name="arrow-up-right" size={16} />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </aside>
      </section>
    </>
  );
}
