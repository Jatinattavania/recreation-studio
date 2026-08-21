import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { CaseStudyOverlay } from '../case-study/CaseStudyOverlay';
import { PageStage } from '../components/PageStage';
import { caseStudies } from '../data/case-studies';
import { projects } from '../data/projects';
import { GalleryOverlay } from '../works/GalleryOverlay';
import { PlayerOverlay } from '../works/PlayerOverlay';
import { WorksGrid } from '../works/WorksGrid';

export function Works() {
  /*
   * /projects/:slug renders this same page — the project opens as a window on top
   * of the grid rather than as a separate page, so the URL stays shareable
   * without the grid ever unmounting. Which window depends on the project's
   * `kind`: a website gets the case-study document, graphic work gets the
   * gallery, video gets the player.
   */
  const { slug } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  /*
   * Case studies are also linked from the résumé on the About page. Closing
   * one has to return the reader where they came from — dropping them on the
   * projects grid loses the résumé they were reading and leaves them on a page
   * they never chose to visit. `openResume` tells About to reopen it.
   */
  const fromResume = (location.state as { from?: string } | null)?.from === 'resume';

  const close = () =>
    fromResume ? navigate('/about', { state: { openResume: true } }) : navigate('/projects');

  const project = slug ? projects.find((p) => p.slug === slug) : undefined;
  const study = project?.kind === 'case-study' ? caseStudies[project.slug] : undefined;

  return (
    <>
      {/* Slabs in the deliverable ratios — artefacts, for the page of them.
          Hidden while an overlay is open so nothing drifts behind it. */}
      {!project && <PageStage variant="works" />}
      <WorksGrid />
      {study && <CaseStudyOverlay study={study} onClose={close} />}
      {project?.kind === 'gallery' && <GalleryOverlay project={project} onClose={close} />}
      {project?.kind === 'reel' && <PlayerOverlay project={project} onClose={close} />}
    </>
  );
}
