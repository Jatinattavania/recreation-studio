import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import headingStyles from '../components/SectionHeading.module.css';
import styles from './Cta.module.css';

export function Cta() {
  return (
    <section id="cta" className={styles.section}>
      <Container>
        <Reveal>
          <div className={`${headingStyles.eyebrow} ${headingStyles.center}`}>Start Here</div>
          <h2 className={styles.title}>
            Your brand deserves to be
            <br />
            <em>built, not borrowed.</em>
          </h2>
          <p className={styles.sub}>
            Every great brand started with a decision to do something different. Make yours
            today.
          </p>
          <div className={styles.actions}>
            <Button to="/contact" data-cursor="click">
              Start a Project →
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
