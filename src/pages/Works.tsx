import { useState } from 'react';
import { CaseStudyOverlay } from '../case-study/CaseStudyOverlay';
import { projects } from '../data/projects';
import { ProjectModal } from '../works/ProjectModal';
import { WorksGrid } from '../works/WorksGrid';

export function Works() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const project = openIndex === null ? null : projects[openIndex];

  return (
    <>
      <WorksGrid onOpen={setOpenIndex} />
      {project?.kind === 'simple' && (
        <ProjectModal project={project} onClose={() => setOpenIndex(null)} />
      )}
      {project?.kind === 'case-study' && (
        <CaseStudyOverlay project={project} onClose={() => setOpenIndex(null)} />
      )}
    </>
  );
}
