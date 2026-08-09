import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CaseStudyOverlay } from '../case-study/CaseStudyOverlay';
import { caseStudies } from '../data/case-studies';
import { projects } from '../data/projects';
import { ProjectModal } from '../works/ProjectModal';
import { WorksGrid } from '../works/WorksGrid';

export function Works() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const project = openIndex === null ? null : projects[openIndex];

  /*
   * /works/:slug renders this same page — the case study opens as a window on
   * top of the grid rather than as a separate page, so the URL stays shareable
   * without the grid ever unmounting.
   */
  const { slug } = useParams();
  const navigate = useNavigate();
  const study = slug ? caseStudies[slug] : undefined;

  return (
    <>
      <WorksGrid onOpen={setOpenIndex} />
      {project?.kind === 'simple' && (
        <ProjectModal project={project} onClose={() => setOpenIndex(null)} />
      )}
      {study && <CaseStudyOverlay study={study} onClose={() => navigate('/works')} />}
    </>
  );
}
