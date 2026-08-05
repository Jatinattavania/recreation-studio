import logo from '../assets/logo.jpg';
import { Button } from '../components/Button';
import { Reveal } from '../components/Reveal';
import { useHeroCanvas } from '../hooks/useHeroCanvas';
import styles from './Hero.module.css';

export function Hero() {
  const canvasRef = useHeroCanvas();

  return (
    <section id="hero" className={styles.hero}>
      <canvas ref={canvasRef} className={styles.canvas} />
      <div className={styles.gradient} />
      <div className={styles.content}>
        <Reveal>
          <div className={styles.label}>Premium Creative Agency</div>
          <h1 className={styles.headline}>
            Every brand,
            <br />
            built from
            <br />
            <em>scratch.</em>
          </h1>
          <p className={styles.sub}>
            No templates. No shortcuts. No copied ideas.
            <br />
            We recreate your vision into a brand that commands attention, builds trust, and drives
            real results.
          </p>
          <div className={styles.actions}>
            <Button to="/works" data-cursor="view">
              See Our Work →
            </Button>
            <Button to="/contact" variant="outline" data-cursor="click">
              Start a Project
            </Button>
          </div>
        </Reveal>

        <Reveal delay={2} className={styles.visual}>
          <div className={styles.studioBox} data-cursor="explore">
            <div className={styles.rBg}>
              <img src={logo} alt="ReCreation Studio" />
            </div>
            <div className={styles.stats}>
              <div className={styles.statNum}>80+</div>
              <div className={styles.statLbl}>Projects Done</div>
            </div>
            <div className={styles.badge}>
              <div className={styles.badgeDot} />
              Available Now
            </div>
          </div>
        </Reveal>
      </div>
      <div className={styles.scroll}>
        <span className={styles.scrollText}>Scroll</span>
        <div className={styles.scrollLine} />
      </div>
    </section>
  );
}
