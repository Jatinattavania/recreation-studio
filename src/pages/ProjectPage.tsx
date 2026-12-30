import { useParams } from 'react-router-dom';
import { readStory } from '../data/story';
import { FilmView } from '../project/FilmView';
import { GalleryView } from '../project/GalleryView';
import { nextProject, projectBySlug } from '../project/media';
import { NextProject } from '../project/NextProject';
import { ProjectHero } from '../project/ProjectHero';
import { ReportView } from '../project/report/ReportView';
import { StudyView } from '../project/study/StudyView';
import type { Project } from '../types/project';
import { NotFound } from './NotFound';

/** /projects/:slug — a case study, a set of boards, or a film. */
export function ProjectPage() {
  const { slug } = useParams();
  const p = projectBySlug(slug);
  if (!p) return <NotFound />;
  return <ProjectView key={p.slug} p={p} />;
}

function ProjectView({ p }: { p: Project }) {
  const story = readStory(p.slug);
  return (
    <article>
      <ProjectHero p={p} />
      {story && 'study' in story && <StudyView study={story.study} />}
      {story && 'report' in story && <ReportView report={story.report} />}
      {p.kind === 'gallery' && <GalleryView p={p} />}
      {p.kind === 'reel' && <FilmView p={p} />}
      <NextProject p={nextProject(p)} />
    </article>
  );
}
