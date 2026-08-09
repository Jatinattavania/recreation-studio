import type { Project } from '../../types/project';
import { showcaseProjects } from './showcase';
import { simpleProjects } from './simple';

export const projects: Project[] = [...simpleProjects, ...showcaseProjects];
