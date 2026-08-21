import type { Project } from '../../types/project';
import { graphicProjects } from './graphic';
import { placeholderProjects } from './placeholders';
import { reelProjects } from './reels';
import { showcaseProjects } from './showcase';

/**
 * ⚠️ Set this to `false` before deploying.
 *
 * The placeholder projects are invented — they exist only so the
 * multi-discipline grid (4:5 posters, 16:9 films, 9:16 reels, the Graphic
 * Design and Video filter pills, and the gallery and player overlays) can be
 * seen working before the real work is added. Leaving them on publishes
 * fictional projects to a client-facing portfolio.
 *
 * See `./placeholders.tsx` for how to delete them outright.
 */
const SHOW_PLACEHOLDERS = false;

export const projects: Project[] = SHOW_PLACEHOLDERS
  ? [...showcaseProjects, ...graphicProjects, ...reelProjects, ...placeholderProjects]
  : [...showcaseProjects, ...graphicProjects, ...reelProjects];
