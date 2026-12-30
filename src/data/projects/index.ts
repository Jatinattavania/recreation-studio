import type { Project } from '../../types/project';
import { graphicProjects } from './graphic';
import { reelProjects } from './reels';
import { showcaseProjects } from './showcase';

/**
 * Every project on the site, in grid order. Shipped client work only — the
 * invented placeholder projects that once proved out the multi-discipline grid
 * were deleted before launch, artwork included, so there is no switch left that
 * could publish them by accident.
 */
export const projects: Project[] = [...showcaseProjects, ...graphicProjects, ...reelProjects];
