import { useEffect, useState, type CSSProperties } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import logo from '../assets/logo-lockup-light.png';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import headingStyles from '../components/SectionHeading.module.css';
import { aboutParagraphs, aboutTags, aboutValues } from '../data/about';
import { useScrollVars } from '../hooks/useScrollVars';
import { pointerGlow } from '../lib/pointerGlow';
import { ResumeOverlay } from './ResumeOverlay';
import styles from './AboutStory.module.css';

/**
 * The story reads as you scroll it: the mark and its stat tags drift against
 * each other on a parallax, and each paragraph lifts out of the dim as the
 * section passes — so the copy has a reading order instead of arriving as one
 * grey block. The values are the interactive floor: pointer-tracked light, one
 * accent each.
 */
export function AboutStory() {
  /* Writes `--p` straight to the node each frame — no React render involved,
     and the paragraphs light purely in CSS off that variable. */
  const ref = useScrollVars<HTMLDivElement>('cross');

  /*
   * Coming back from a case study that was opened from inside the résumé, the
   * résumé should be open again — otherwise closing the case study silently
   * loses the reader's place. `Works` sets this flag when it sends them here.
   */
  const location = useLocation();
  const navigate = useNavigate();
  const returningToResume = Boolean((location.state as { openResume?: boolean } | null)?.openResume);
  const [resumeOpen, setResumeOpen] = useState(returningToResume);

  /* Consume the flag so a later refresh or back-navigation doesn't reopen it
     out of nowhere. The overlay is already open by this point. */
  useEffect(() => {
    if (returningToResume) navigate(location.pathname, { replace: true, state: null });
  }, [returningToResume, navigate, location.pathname]);

  return (
    <section id="about" className={styles.section}>
      <Container>
        <div className={styles.grid} ref={ref}>
          <div className={styles.visualCol}>
            <Reveal className={styles.visual}>
              <div className={styles.imgWrap}>
                <span className={styles.gridLines} aria-hidden="true" />
                <div className={styles.rGiant}>
                  <img src={logo} alt="ReCreation Studio" />
                </div>
                <span className={styles.corner} data-corner="tl" aria-hidden="true" />
                <span className={styles.corner} data-corner="br" aria-hidden="true" />
              </div>
              {aboutTags.map((tag) => (
                <div key={tag.label} className={styles.tagFloat}>
                  <div className={styles.tagNum}>{tag.num}</div>
                  <div className={styles.tagLabel}>{tag.label}</div>
                </div>
              ))}
            </Reveal>
          </div>

          <Reveal delay={2} className={styles.text}>
            <div className={headingStyles.eyebrow}>Our Story</div>
            <h2 className={headingStyles.title}>
              We built this agency
              <br />
              to fix what was broken
            </h2>
            {/* `--i` is this paragraph's place in the run; the stylesheet
                compares it against `--p` to decide how lit it is, so the
                reading order is a pure CSS ramp with no re-render. */}
            {aboutParagraphs.map((paragraph, i) => (
              <p key={paragraph} style={{ '--i': i } as CSSProperties}>
                {paragraph}
              </p>
            ))}
            <button
              type="button"
              className={styles.resumeBtn}
              onClick={() => setResumeOpen(true)}
              onPointerMove={pointerGlow}
              data-cursor="click"
            >
              <span className={styles.resumeGlow} aria-hidden="true" />
              <span className={styles.resumeIcon} aria-hidden="true">
                ▤
              </span>
              <span className={styles.resumeText}>
                <span className={styles.resumeLabel}>Résumé</span>
                <span className={styles.resumeSub}>Jatin Attavania · UI/UX Designer</span>
              </span>
              <span className={styles.resumeArrow} aria-hidden="true">
                ↗
              </span>
            </button>

            <div className={styles.values}>
              {aboutValues.map((value) => (
                <div
                  key={value.name}
                  className={styles.value}
                  data-cursor="explore"
                  onPointerMove={pointerGlow}
                  style={{ '--accent': value.accent, '--glow': value.glow } as CSSProperties}
                >
                  <span className={styles.valueGlow} aria-hidden="true" />
                  <div className={styles.valueIcon}>{value.icon}</div>
                  <div className={styles.valueName}>{value.name}</div>
                  <div className={styles.valueDesc}>{value.desc}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>

      {resumeOpen && <ResumeOverlay onClose={() => setResumeOpen(false)} />}
    </section>
  );
}
