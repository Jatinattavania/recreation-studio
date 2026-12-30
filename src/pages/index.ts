import { splitPage } from '../lib/splitPage';
import { loadStory } from '../data/story';

/** Every page, each in its own file (see lib/splitPage). */
export const Home = splitPage(() => import('./Home').then((m) => m.Home));
export const Work = splitPage(() => import('./Work').then((m) => m.Work));
export const ProjectPage = splitPage(() => import('./ProjectPage').then((m) => m.ProjectPage));
export const Services = splitPage(() => import('./Services').then((m) => m.Services));
export const Process = splitPage(() => import('./Process').then((m) => m.Process));
export const About = splitPage(() => import('./About').then((m) => m.About));
export const Resume = splitPage(() => import('./Resume').then((m) => m.Resume));
export const Contact = splitPage(() => import('./Contact').then((m) => m.Contact));
export const NotFound = splitPage(() => import('./NotFound').then((m) => m.NotFound));

const PAGES: Record<string, { preload: () => Promise<void> }> = {
  '/': Home,
  '/projects': Work,
  '/services': Services,
  '/process': Process,
  '/about': About,
  '/resume': Resume,
  '/contact': Contact,
};

/**
 * Fetches the code (and, for a project, the story) behind an address. Links
 * call it as the pointer reaches them, and the page curtain waits for it, so
 * a new page is always whole when it is shown.
 */
export function loadRoute(to: string): Promise<unknown> {
  const path = to.split(/[?#]/)[0].replace(/(.)\/+$/, '$1');
  const project = /^\/(?:projects|works)\/([^/]+)$/.exec(path);
  if (project) return Promise.all([ProjectPage.preload(), loadStory(project[1])]);
  return (PAGES[path] ?? NotFound).preload();
}
