import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { techStack } from '../data/tech';
import styles from './Tech.module.css';

export function Tech() {
  return (
    <section id="tech" className={styles.section}>
      <Container>
        <SectionHeading
          eyebrow="Built With"
          title={
            <>
              The tools behind
              <br />
              the craft
            </>
          }
        />
        <Reveal className={styles.logos}>
          {techStack.map((tech) => (
            <span key={tech} className={styles.chip}>
              {tech}
            </span>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
