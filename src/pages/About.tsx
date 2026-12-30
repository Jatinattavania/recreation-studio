import { useRef } from 'react';
import { Button } from '../components/Button';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { Stage } from '../components/Stage';
import { aboutParagraphs, aboutValues } from '../data/about';
import { projects } from '../data/projects';
import { site } from '../data/site';
import { techRails } from '../data/tech';
import { useInView } from '../motion/hooks';
import { ResumeTeaser } from './home/ResumeTeaser';
import type { StudioScene } from '../three/scene';
import styles from './About.module.css';

const CASE_STUDIES = projects.filter((p) => p.kind === 'case-study').length;

export function About() {
  const stageWrap = useRef<HTMLDivElement>(null);
  const near = useInView(stageWrap, { margin: '300px 0px 300px 0px' });
  const scene = useRef<StudioScene | null>(null);

  return (
    <>
      <PageIntro
        title="About"
        lede={site.statement}
        aside={
          <Button to="/resume" cursor="read">
            Read the résumé
          </Button>
        }
      />

      <ResumeTeaser title={'Who leads\nthe work'} />

      <section className={styles.values} data-theme="dark" data-light="left" aria-labelledby="values-title">
        <h2 id="values-title" className={styles.sectionTitle}>
          What we hold to
        </h2>
        <div className={styles.valueGrid}>
          {aboutValues.map((v, i) => (
            <Reveal key={v.name} delay={(i % 2) * 100} className={styles.value}>
              <h3>{v.name}</h3>
              <p>{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className={styles.story} data-theme="light" aria-labelledby="story-title">
        <div ref={stageWrap} className={styles.stageCol}>
          <div
            className={styles.stage}
            data-theme="dark"
            data-cursor="action"
            onClick={() => scene.current?.clap()}
          >
            {near && (
              <Stage
                variant="mark"
                label="The ReCreation Studio clapperboard, in 3D"
                onScene={(s) => {
                  scene.current = s;
                }}
              />
            )}
          </div>
        </div>
        <div className={styles.storyText}>
          <SplitText as="h2" id="story-title" className={styles.storyTitle} text="Every project is its own act of creation." />
          {aboutParagraphs.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className={i === 0 ? styles.lead : styles.p}>{p}</p>
            </Reveal>
          ))}
          <Reveal className={styles.figures} delay={120}>
            <p>
              In four years: <strong>80+ projects</strong>, every one <strong>made from scratch</strong>, and{' '}
              <strong>{CASE_STUDIES} written up</strong> in full as case studies.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.tools} data-theme="dark" data-light="right" aria-labelledby="tools-title">
        <h2 id="tools-title" className={styles.sectionTitle}>
          What we build with
        </h2>
        <div className={styles.rails}>
          {techRails.map((r, i) => (
            <Reveal key={r.label} delay={i * 100} className={styles.rail}>
              <h3 className={styles.railLabel}>{r.label}</h3>
              <ul>
                {r.tools.map((t) => (
                  <li key={t.name}>
                    <span className={styles.tool}>{t.name}</span>
                    <span className={styles.use}>{t.use}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
