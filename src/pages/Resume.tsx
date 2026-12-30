import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import {
  resumeAvailability,
  resumeEducation,
  resumePage,
  resumeProfile,
  resumeRoles,
  resumeSkills,
  resumeStats,
} from '../data/resume';
import { TLink, usePageReady } from '../layout/transition';
import { IS_ARTIFACT } from '../lib/routes';
import { ProjectCoverArt, projectBySlug } from '../project/media';
import styles from './Resume.module.css';

/* In the preview build the data already carries the studio address. */
const links = resumeProfile.links;
const email = links.find((l) => l.name === 'Email');

/**
 * The résumé, set like a printed page: white, typographic, every client linked
 * to its case study. It prints cleanly from the browser.
 */
export function Resume() {
  const ready = usePageReady();

  return (
    <div className={styles.page} data-theme="light">
      <section className={styles.cover} aria-labelledby="resume-name">
        <div className={styles.masthead}>
          <p>{resumePage.masthead}</p>
          <p>{resumePage.volume}</p>
          {resumeAvailability.open && (
            <p className={styles.status}>
              <span className={styles.dot} aria-hidden="true" />
              {resumeAvailability.label}
            </p>
          )}
        </div>

        <h1 id="resume-name" className={styles.name}>
          <SplitText as="span" text={`${resumeProfile.first}\n${resumeProfile.last}`} start={ready} delay={80} />
        </h1>

        <div className={styles.coverFoot}>
          <Reveal start={ready} delay={320} className={styles.role}>
            <p>{resumeProfile.title}</p>
          </Reveal>
          <Reveal start={ready} delay={400} as="dl" className={styles.stats}>
            {resumeStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </Reveal>
          <Reveal start={ready} delay={480} className={styles.links}>
            <ul>
              {links.map((l) => (
                <li key={l.name}>
                  <a href={l.href} target={l.href.startsWith('mailto:') ? undefined : '_blank'} rel="noopener noreferrer">
                    {l.label}
                    <Icon name={l.href.startsWith('mailto:') ? 'arrow-right' : 'arrow-up-right'} size={14} />
                  </a>
                </li>
              ))}
            </ul>
            {!IS_ARTIFACT && (
              <button type="button" className={styles.print} onClick={() => window.print()}>
                Print or save as PDF
              </button>
            )}
          </Reveal>
        </div>
      </section>

      <section className={styles.summary} aria-label="Summary">
        <Reveal>
          <p>{resumeProfile.summary}</p>
        </Reveal>
      </section>

      <section className={styles.experience} aria-labelledby="exp-title">
        <h2 id="exp-title" className={styles.h2}>
          Experience
        </h2>
        {resumeRoles.map((r) => (
          <article key={r.org} className={styles.job}>
            <div className={styles.jobSide}>
              <p className={styles.years}>
                {r.from} – {r.to}
              </p>
              <h3 className={styles.org}>{r.org}</h3>
            </div>
            <div className={styles.jobMain}>
              <p className={styles.jobTitle}>{r.title}</p>
              {r.note && <p className={styles.jobNote}>{r.note}</p>}
              {r.bullets && (
                <ul className={styles.bullets}>
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
              {r.engagements && (
                <div className={styles.engagements} data-count={r.engagements.length}>
                  {r.engagements.map((e) => {
                    const p = projectBySlug(e.slug);
                    const text = (
                      <div className={styles.engText}>
                        <h4 className={styles.engClient}>{e.client}</h4>
                        <p className={styles.engPlace}>{e.place}</p>
                        <p className={styles.engDetail}>{e.detail}</p>
                        {e.slug && (
                          <span className={styles.engLink}>
                            {resumePage.caseStudyCta}
                            <Icon name="arrow-right" size={15} />
                          </span>
                        )}
                      </div>
                    );
                    return (
                      <Reveal as="article" key={e.client} className={styles.eng} y={24}>
                        {e.slug && p ? (
                          <TLink to={`/projects/${e.slug}`} className={styles.engCard} data-cursor="read">
                            <div className={styles.engShot} aria-hidden="true">
                              <ProjectCoverArt p={p} />
                              <span className={styles.engPill}>{resumePage.caseStudyCta}</span>
                            </div>
                            {text}
                          </TLink>
                        ) : (
                          <div className={styles.engCard}>{text}</div>
                        )}
                      </Reveal>
                    );
                  })}
                </div>
              )}
            </div>
          </article>
        ))}
      </section>

      <section className={styles.skills} aria-labelledby="skills-title">
        <h2 id="skills-title" className={styles.h2}>
          Skills
        </h2>
        <div className={styles.skillGrid}>
          {resumeSkills.map((g) => (
            <div key={g.label} className={styles.skillCol}>
              <h3>{g.label}</h3>
              <ul>
                {g.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className={styles.skillCol}>
            <h3>{resumePage.educationLabel}</h3>
            <ul>
              <li>{resumeEducation.degree}</li>
              <li className={styles.muted}>{resumeEducation.school}</li>
              <li className={styles.muted}>
                {resumeEducation.from} – {resumeEducation.to}
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className={styles.back} data-theme="dark" aria-labelledby="back-title">
        <SplitText as="h2" id="back-title" className={styles.backTitle} text={"Let's make the next one\ntogether."} />
        <div className={styles.backActions}>
          {email && (
            <Button href={email.href} variant="primary" icon="arrow-right">
              {resumePage.emailCta}
            </Button>
          )}
          <Button to="/contact" variant="secondary">
            {resumePage.contactCta}
          </Button>
        </div>
      </section>
    </div>
  );
}
