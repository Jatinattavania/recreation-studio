import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import styles from './Hero.module.css';

/**
 * The hero no longer draws anything of its own.
 *
 * It used to run a second 2-D canvas on top of the background — pen-tool paths
 * across wireframe artboards — which now duplicates what the WebGL studio does
 * behind it in three dimensions, with the same vector-construction language
 * printed on the artboard itself. Two canvases fighting for the same idea is
 * what made the old hero read as cluttered, so this one is type and nothing
 * else, sitting in the left third the camera deliberately keeps clear.
 */
export function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <Reveal>
          <div className={styles.label}>
            <span className={styles.labelRule} />
            Premium Creative Agency
          </div>
          <h1 className={styles.headline}>
            Every brand,
            <br />
            built from
            <br />
            <em>scratch.</em>
          </h1>
          <p className={styles.sub}>
            No templates. No shortcuts. No copied ideas.
          </p>
          <div className={styles.actions}>
            <Button to="/projects" data-cursor="view">
              See Our Work →
            </Button>
            <Button to="/contact" variant="outline" data-cursor="click">
              Start a Project
            </Button>
          </div>
        </Reveal>
      </div>

      <div className={styles.scroll} aria-hidden="true">
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} />
      </div>
    </section>
  );
}
