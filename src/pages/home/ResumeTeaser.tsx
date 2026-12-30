import { useEffect, useRef } from 'react';
import { Button } from '../../components/Button';
import { Reveal } from '../../components/Reveal';
import { SplitText } from '../../components/SplitText';
import { resumePage, resumeProfile, resumeRoles, resumeStats, resumeTeaser } from '../../data/resume';
import { TLink } from '../../layout/transition';
import { hasFinePointer, prefersReducedMotion } from '../../motion/prefs';
import styles from './ResumeTeaser.module.css';

const linkedIn = resumeProfile.links.find((l) => l.name === 'LinkedIn');

/**
 * The person behind the work, one click from the résumé. The résumé itself is
 * drawn on the right as a small stack of pages that leans toward the pointer
 * and opens the full issue.
 */
export function ResumeTeaser({ title = 'The person\nbehind the work' }: { title?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLAnchorElement>(null);

  /* the lean: the sheet turns a few degrees toward the pointer, eased */
  useEffect(() => {
    const box = stage.current;
    const el = sheet.current;
    if (!box || !el || !hasFinePointer() || prefersReducedMotion()) return;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;
    let raf = 0;
    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 9).toFixed(2)}deg) translateZ(0)`;
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      kick();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      kick();
    };
    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', onLeave);
    return () => {
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className={styles.section} data-theme="light" data-light="right" aria-labelledby="resume-teaser-title">
      <div className={styles.text}>
        <SplitText as="h2" id="resume-teaser-title" className={styles.title} text={title} />
        <Reveal className={styles.lede}>
          <p>{resumeTeaser.lede}</p>
        </Reveal>

        <Reveal as="dl" className={styles.stats} delay={80}>
          {resumeStats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>{s.value}</dd>
            </div>
          ))}
        </Reveal>

        <Reveal as="ol" className={styles.roles} delay={140}>
          {resumeRoles.map((r) => (
            <li key={r.org}>
              <span className={styles.years}>
                {r.from} – {r.to}
              </span>
              <span className={styles.org}>{r.org}</span>
              <span className={styles.roleTitle}>{r.title}</span>
            </li>
          ))}
        </Reveal>

        <Reveal className={styles.actions} delay={200}>
          <Button to="/resume" size="lg" cursor="read">
            Read the résumé
          </Button>
          {linkedIn && (
            <Button href={linkedIn.href} external variant="secondary" icon="arrow-up-right">
              LinkedIn
            </Button>
          )}
        </Reveal>
      </div>

      <div ref={stage} className={styles.stage}>
        <span className={`${styles.page} ${styles.pageBack}`} aria-hidden="true" />
        <span className={`${styles.page} ${styles.pageMid}`} aria-hidden="true" />
        <TLink
          ref={sheet}
          to="/resume"
          className={styles.sheet}
          data-cursor="read"
          aria-label={`Read ${resumeProfile.first} ${resumeProfile.last}'s résumé`}
        >
          <span className={styles.sheetTop} aria-hidden="true">
            <span>{resumePage.masthead}</span>
            <span>{resumePage.volume}</span>
          </span>
          <span className={styles.sheetName} aria-hidden="true">
            {resumeProfile.first}
            <br />
            {resumeProfile.last}
          </span>
          <span className={styles.sheetRole} aria-hidden="true">
            {resumeProfile.title}
          </span>
          <span className={styles.sheetRows} aria-hidden="true">
            {resumeRoles.map((r) => (
              <span key={r.org} className={styles.sheetRow}>
                <span>{r.org}</span>
                <span>
                  {r.from} – {r.to}
                </span>
              </span>
            ))}
          </span>
          <span className={styles.sheetFoot} aria-hidden="true">
            <span>{resumePage.readCue}</span>
            <span className={styles.sheetArrow}>→</span>
          </span>
        </TLink>
      </div>
    </section>
  );
}
