import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useOverlay } from '../hooks/useOverlay';
import {
  resumeEducation,
  resumeProfile,
  resumeRoles,
  resumeSkills,
  resumeStats,
} from '../data/resume';
import styles from './ResumeOverlay.module.css';

const TABS = ['Experience', 'Selected work', 'Skills'] as const;
type Tab = (typeof TABS)[number];

/**
 * Router state carried on every case-study link in here, so `Works` knows the
 * reader arrived from the résumé and sends them back to it on close rather
 * than dropping them on the projects grid they never visited.
 */
export const FROM_RESUME = { from: 'resume' } as const;

/** A heading with the accent period the format is built around. */
function Head({ children, level = 2 }: { children: string; level?: 2 | 3 }) {
  const Tag = level === 2 ? 'h2' : 'h3';
  return (
    <Tag className={level === 2 ? styles.display : styles.sectionHead}>
      {children}
      <span className={styles.dot}>.</span>
    </Tag>
  );
}

/**
 * The résumé, set as a work-folio spread rather than as a CV.
 *
 * Deliberately the inverse of the site around it: white stock, heavy black
 * display type, an accent period after every heading, and rails across the top
 * and bottom carrying the name, the year and the domain. The site is dark and
 * sets its display type at weight 200 — this document is light and sets it at
 * 800, which is the point. It opens as its own artefact, the same way each
 * case study carries its own format instead of inheriting the site's.
 *
 * **One dense document, not a deck.** A scrolling version of this existed
 * briefly, one full-height spread per section. It looked empty: a spread needs
 * a page's worth of content to justify a page's worth of height, and a résumé
 * has three sections and five clients. Tabs keep it dense.
 *
 * Two things it does that a printed CV can't: every named client links to that
 * client's case study on this site, and the masthead figures are counted from
 * the data rather than typed, so they can't drift from the content beneath.
 */
export function ResumeOverlay({ onClose }: { onClose: () => void }) {
  useOverlay({ onClose, title: `Résumé — ${resumeProfile.first} ${resumeProfile.last}` });

  const [tab, setTab] = useState<Tab>('Experience');
  /* The most recent role starts open — an accordion where everything is shut
     makes the reader work before they've been given anything. */
  const [openRole, setOpenRole] = useState(0);

  const engagements = resumeRoles.flatMap((role) =>
    (role.engagements ?? []).map((item) => ({ ...item, org: role.org }))
  );

  return (
    <div
      className={styles.backdrop}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Résumé"
    >
      <div className={styles.window} onClick={(e) => e.stopPropagation()}>
        <article className={styles.doc}>
          {/* ---- top rail ---- */}
          <header className={styles.rail}>
            <span className={styles.mark}>
              {resumeProfile.first} {resumeProfile.last}
            </span>
            <span className={styles.railLabel}>Résumé</span>
            <span className={styles.railRule} aria-hidden="true" />
            <span className={styles.folio}>
              work-folio <span className={styles.folioYear}>2026</span>
            </span>
          </header>

          {/* ---- the intro spread ---- */}
          <section className={styles.intro}>
            <div className={styles.introLeft}>
              <Head>Intro</Head>
              <p className={styles.kicker}>{resumeProfile.title}</p>

              <ul className={styles.links}>
                {resumeProfile.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      data-cursor="click"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.introRight}>
              <p className={styles.summary}>{resumeProfile.summary}</p>

              <dl className={styles.stats}>
                {resumeStats.map((stat) => (
                  <div key={stat.label} className={styles.stat}>
                    <dt className={styles.statValue}>
                      {stat.value}
                      <span className={styles.plus}>+</span>
                    </dt>
                    <dd className={styles.statLabel}>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          {/* ---- panel switch ---- */}
          <div className={styles.tabs} role="tablist" aria-label="Résumé sections">
            {TABS.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={tab === name}
                className={`${styles.tab} ${tab === name ? styles.tabOn : ''}`}
                data-cursor="click"
                onClick={() => setTab(name)}
              >
                {name}
              </button>
            ))}
          </div>

          {/* ---- experience ---- */}
          {tab === 'Experience' && (
            <ol className={styles.roles}>
              {resumeRoles.map((item, i) => {
                const open = openRole === i;
                return (
                  <li key={item.org} className={`${styles.roleItem} ${open ? styles.roleOpen : ''}`}>
                    <button
                      type="button"
                      className={styles.roleHead}
                      data-cursor="click"
                      aria-expanded={open}
                      onClick={() => setOpenRole(open ? -1 : i)}
                    >
                      <span className={styles.roleIndex}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={styles.roleNames}>
                        <span className={styles.org}>
                          {item.org}
                          <span className={styles.dot}>.</span>
                        </span>
                        <span className={styles.jobTitle}>{item.title}</span>
                      </span>
                      <span className={styles.roleYears}>
                        {item.from} — {item.to}
                      </span>
                      <span className={styles.roleToggle} aria-hidden="true">
                        +
                      </span>
                    </button>

                    {/* `0fr → 1fr` so the panel opens to its own height. */}
                    <div className={styles.roleDetail}>
                      <div className={styles.roleDetailInner}>
                        {item.note && <p className={styles.note}>{item.note}</p>}
                        {item.bullets && (
                          <ul className={styles.bullets}>
                            {item.bullets.map((bullet) => (
                              <li key={bullet}>{bullet}</li>
                            ))}
                          </ul>
                        )}
                        {/*
                          Rendered in full, as the résumé sets them: client,
                          place, then the detail. These *are* the bullets for a
                          role like Epirco, which has no others.
                        */}
                        {item.engagements && (
                          <ul className={styles.bullets}>
                            {item.engagements.map((eng) => (
                              <li key={eng.client}>
                                {eng.slug ? (
                                  <Link
                                    to={`/projects/${eng.slug}`}
                                    state={FROM_RESUME}
                                    className={styles.engClient}
                                    data-cursor="view"
                                    onClick={onClose}
                                  >
                                    {eng.client}
                                    <span className={styles.engMark}>↗</span>
                                  </Link>
                                ) : (
                                  <span className={styles.engClient}>{eng.client}</span>
                                )}
                                <span className={styles.engPlace}>, {eng.place}</span>
                                <span className={styles.engDash}> — </span>
                                {eng.detail}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}

          {/* ---- selected work ---- */}
          {tab === 'Selected work' && (
            <ul className={styles.work}>
              {engagements.map((item) => {
                const body = (
                  <>
                    <span className={styles.workPlace}>
                      {item.place} · {item.org}
                    </span>
                    <span className={styles.workClient}>
                      {item.client}
                      <span className={styles.dot}>.</span>
                    </span>
                    <span className={styles.workDetail}>{item.detail}</span>
                    {item.slug && (
                      <span className={styles.workCta}>
                        Read the case study <span className={styles.workArrow}>→</span>
                      </span>
                    )}
                  </>
                );

                return (
                  <li key={item.client}>
                    {item.slug ? (
                      <Link
                        to={`/projects/${item.slug}`}
                        state={FROM_RESUME}
                        className={styles.workCard}
                        data-cursor="view"
                        onClick={onClose}
                      >
                        {body}
                      </Link>
                    ) : (
                      <div className={styles.workCard}>{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}

          {/* ---- skills + education ---- */}
          {tab === 'Skills' && (
            <div className={styles.skillsPanel}>
              {resumeSkills.map((group) => (
                <div key={group.label} className={styles.skillGroup}>
                  <Head level={3}>{group.label}</Head>
                  <ul className={styles.chips}>
                    {group.items.map((skill) => (
                      <li key={skill} className={styles.chip}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              <div className={styles.skillGroup}>
                <Head level={3}>Education</Head>
                <div className={styles.education}>
                  <span className={styles.eduYears}>
                    {resumeEducation.from} — {resumeEducation.to}
                  </span>
                  <span className={styles.eduSchool}>{resumeEducation.school}</span>
                  <span className={styles.eduDegree}>{resumeEducation.degree}</span>
                </div>
              </div>
            </div>
          )}

          {/* ---- bottom rail ---- */}
          <footer className={styles.rail}>
            <span className={styles.railFoot}>{resumeProfile.title}</span>
            <span className={styles.railRule} aria-hidden="true" />
            <span className={styles.railFoot}>recreationstudio.in</span>
          </footer>
        </article>
      </div>

      <button
        type="button"
        className={styles.close}
        onClick={onClose}
        data-cursor="click"
        aria-label="Close résumé"
      >
        ✕
      </button>
    </div>
  );
}
