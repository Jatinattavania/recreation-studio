import type { CSSProperties } from 'react';
import type { CaseStudyProject } from '../types/project';
import { About } from './About';
import { Bento } from './Bento';
import styles from './CaseStudy.module.css';
import { CaseStudyHero } from './CaseStudyHero';
import { DarkScreens } from './DarkScreens';
import { Deliverables } from './Deliverables';
import { Divider } from './Divider';
import { Research } from './Research';
import { Results } from './Results';
import { Role } from './Role';
import { ThankYou } from './ThankYou';

export function CaseStudyPage({ project }: { project: CaseStudyProject }) {
  const darkScreensLabels = project.sections.find((s) => s.kind === 'darkScreens')?.labels ?? [];

  return (
    <div className={styles.wrap} style={{ '--accent': project.accent } as CSSProperties}>
      <CaseStudyHero project={project} />
      {project.sections.map((section, i) => {
        switch (section.kind) {
          case 'divider':
            return <Divider key={i} section={section} />;
          case 'about':
            return <About key={i} section={section} />;
          case 'role':
            return <Role key={i} section={section} phoneLabels={darkScreensLabels} />;
          case 'research':
            return <Research key={i} section={section} />;
          case 'deliverables':
            return <Deliverables key={i} section={section} />;
          case 'darkScreens':
            return <DarkScreens key={i} section={section} />;
          case 'bento':
            return <Bento key={i} section={section} />;
          case 'results':
            return <Results key={i} section={section} />;
          case 'thankYou':
            return <ThankYou key={i} section={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
