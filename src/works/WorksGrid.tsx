import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './WorksGrid.module.css';
import { WorkCard } from './WorkCard';

export function WorksGrid({ onOpen }: { onOpen: (index: number) => void }) {
  return (
    <section id="works" className={styles.section}>
      <Container>
        <div className={styles.header}>
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Projects that
                <br />
                prove the point
              </>
            }
          />
          <Reveal delay={2}>
            <Button to="/contact" variant="outline" data-cursor="click">
              View All Projects →
            </Button>
          </Reveal>
        </div>
        <div className={styles.grid}>
          {projects.map((project, i) => (
            <WorkCard
              key={project.title}
              project={project}
              delay={cycleDelay(i)}
              onOpen={() => onOpen(i)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
