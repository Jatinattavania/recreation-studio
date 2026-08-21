import { useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { projects } from '../data/projects';
import { cycleDelay } from '../lib/cycleDelay';
import type { Discipline } from '../types/project';
import type { WorkFilter } from './WorkFilters';
import { WorkFilters } from './WorkFilters';
import styles from './WorksGrid.module.css';
import { WorkCard } from './WorkCard';

export function WorksGrid() {
  const [filter, setFilter] = useState<WorkFilter>('all');

  const counts = useMemo(
    () =>
      projects.reduce(
        (acc, p) => ({ ...acc, [p.discipline]: acc[p.discipline] + 1 }),
        { web: 0, graphic: 0, video: 0 } as Record<Discipline, number>
      ),
    []
  );

  const shown = filter === 'all' ? projects : projects.filter((p) => p.discipline === filter);

  return (
    <section id="works" className={styles.section}>
      <Container>
        <div className={styles.content}>
        <div className={styles.header}>
          <SectionHeading
            eyebrow="Selected Work"
            title={
              <>
                Projects that
                <br />
                <span className={styles.spectrum}>prove the point</span>
              </>
            }
          />
          <Reveal delay={2}>
            <Button to="/contact" variant="outline" data-cursor="click">
              View All Projects →
            </Button>
          </Reveal>
        </div>

        <WorkFilters
          active={filter}
          counts={counts}
          total={projects.length}
          onChange={setFilter}
        />

        {/*
          Keyed on the filter so switching remounts the cards and replays the
          Reveal stagger — otherwise the newly shown cards appear fully formed.
        */}
        <div className={styles.grid} key={filter}>
          {shown.map((project, i) => (
            <WorkCard key={project.title} project={project} delay={cycleDelay(i)} />
          ))}
        </div>
        </div>
      </Container>
    </section>
  );
}
