import { useCallback, useEffect, useRef } from 'react';
import { BeforeAfter } from '../../components/BeforeAfter';
import { Button } from '../../components/Button';
import { Reveal } from '../../components/Reveal';
import { SplitText } from '../../components/SplitText';
import { Stage } from '../../components/Stage';
import { usePageReady } from '../../layout/transition';
import { markSceneReady } from '../../lib/ready';
import { useMedia } from '../../motion/prefs';
import { ScrollTrigger } from '../../motion/scroll';
import type { StudioScene } from '../../three/scene';
import styles from './Hero.module.css';

const DISCIPLINES = ['Brand identity', 'Websites', 'UI/UX', 'Motion & film'];

/* the drawing's paper: --ice in tokens.css, which the 3D cannot read */
const PAPER = '#dce3ef';

function Lede() {
  return (
    <p className={styles.lede}>
      ReCreation Studio is a designer-led studio. For four years we have built identities, websites and motion for
      clients in the UAE, the USA and Australia: 80+ projects, none of them from a template.
    </p>
  );
}

function Disciplines() {
  return (
    <ul className={styles.disciplines}>
      {DISCIPLINES.map((d) => (
        <li key={d}>{d}</li>
      ))}
    </ul>
  );
}

/**
 * Two heroes in one full-bleed frame, with a divider to drag between them. On
 * the left, what the studio does and the finished 3D clapperboard, lit in
 * blue; on the right, where it starts: another headline, on paper, and the
 * same board as a construction drawing. It is one scene drawn with two
 * finishes, so the two halves always meet. Clicking the scene calls "action":
 * the board claps, the pieces scatter.
 *
 * The introduction and the way in stand on a sheet of glass in front of the
 * scene. On a phone the glass becomes a dock across the foot of the first
 * screen with the two ways in, and the introduction follows below.
 */
export function Hero() {
  const ready = usePageReady();
  const section = useRef<HTMLElement>(null);
  const scene = useRef<StudioScene | null>(null);
  const split = useRef(0);
  const introPlayed = useRef(false);
  const readyRef = useRef(ready);
  readyRef.current = ready;
  const tall = useMedia('(max-width: 767px)');

  const playIntro = () => {
    if (introPlayed.current || !scene.current || !readyRef.current) return;
    introPlayed.current = true;
    scene.current.intro();
  };

  useEffect(() => {
    if (ready) playIntro();
  }, [ready]);

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom top',
      onUpdate: (s) => scene.current?.setProgress(s.progress),
    });
    return () => st.kill();
  }, []);

  const onMove = useCallback((x: number) => {
    split.current = x;
    if (scene.current) scene.current.setSplit(x);
    /* no 3D: the flat logo splits itself in CSS */
    else section.current?.style.setProperty('--split', `${x * 100}%`);
  }, []);

  return (
    <section ref={section} className={styles.hero} data-theme="dark" aria-labelledby="hero-title">
      <div
        className={styles.scene}
        data-cursor="action"
        onClick={() => {
          scene.current?.clap();
          scene.current?.burst();
        }}
      >
        <BeforeAfter
          className={styles.frame}
          start={ready}
          from={0}
          rest={0.68}
          onMove={onMove}
          stage={
            <Stage
              variant="hero"
              paper={PAPER}
              label="The ReCreation Studio clapperboard in 3D: finished on one side of the divider, a line drawing on the other"
              onScene={(s) => {
                scene.current = s;
                if (s) s.setSplit(split.current);
                /* the 3D gave up: the flat logo takes the divider over */
                else section.current?.style.setProperty('--split', `${split.current * 100}%`);
                if (s) playIntro();
              }}
              onReady={markSceneReady}
            />
          }
          after={{
            tag: 'Finished',
            name: 'the finished piece',
            tone: 'dark',
            groundClass: styles.groundAfter,
            children: (
              <div className={styles.words}>
                <SplitText
                  as="h1"
                  id="hero-title"
                  className={styles.title}
                  text={tall ? 'Brands,\nwebsites\n& films,\nmade from\nscratch.' : 'Brands, websites\n& films, made\nfrom scratch.'}
                  start={ready}
                  delay={260}
                />
                <Reveal start={ready} delay={620} y={24} className={styles.sheets}>
                  <div className={styles.panel} onClick={(e) => e.stopPropagation()}>
                    <Lede />
                    <Disciplines />
                    <div className={styles.actions}>
                      <Button to="/projects" size="lg" magnetic>
                        See the work
                      </Button>
                      <Button to="/resume" size="lg" variant="secondary" icon={null}>
                        Résumé
                      </Button>
                    </div>
                  </div>
                </Reveal>
              </div>
            ),
          }}
          before={{
            tag: 'Drawing',
            name: 'the drawing it started as',
            tone: 'light',
            groundClass: styles.groundBefore,
            children: (
              <div className={styles.words}>
                <p className={styles.title}>
                  Every one
                  <br />
                  starts as
                  <br />a drawing.
                </p>
                <div className={styles.note}>
                  <p className={styles.noteText}>
                    A sketch for the logo, a wireframe for the website, a plan for the film. You see it and shape it with
                    us before anything is built.
                  </p>
                </div>
              </div>
            ),
          }}
        />
        <div className={styles.dock} data-in={ready || undefined} onClick={(e) => e.stopPropagation()}>
          <Button to="/projects">See the work</Button>
          <Button to="/contact" variant="ghost" icon={null}>
            Start a project
          </Button>
        </div>
      </div>
      <div className={styles.below}>
        <Reveal start={ready} delay={120} y={16}>
          <Lede />
        </Reveal>
        <Reveal start={ready} delay={200} y={16}>
          <Disciplines />
        </Reveal>
      </div>
    </section>
  );
}
