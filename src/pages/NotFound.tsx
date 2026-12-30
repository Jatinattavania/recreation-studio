import { useRef } from 'react';
import { Button } from '../components/Button';
import { SplitText } from '../components/SplitText';
import { Stage } from '../components/Stage';
import { usePageReady } from '../layout/transition';
import type { StudioScene } from '../three/scene';
import styles from './NotFound.module.css';

/** The 404: a scene that didn't make the edit. */
export function NotFound() {
  const ready = usePageReady();
  const scene = useRef<StudioScene | null>(null);
  return (
    <section className={styles.page} data-theme="dark" data-light="right" aria-labelledby="nf-title">
      <div className={styles.text}>
        <SplitText as="h1" id="nf-title" className={styles.title} text={"This scene\ndidn't make\nthe edit."} start={ready} />
        <p className={styles.lede}>The page you were looking for isn't here (error 404). It may have moved, or the link may be wrong.</p>
        <div className={styles.actions}>
          <Button to="/">Back to home</Button>
          <Button to="/projects" variant="secondary">
            See the work
          </Button>
        </div>
      </div>
      <div className={styles.stage} data-cursor="action" onClick={() => scene.current?.clap()}>
        <Stage
          variant="mark"
          globalPointer
          label="The ReCreation Studio clapperboard, in 3D"
          onScene={(s) => {
            scene.current = s;
          }}
        />
      </div>
    </section>
  );
}
