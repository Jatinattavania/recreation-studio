import { projects } from '../data/projects';

/**
 * The preview build runs inside a claude.ai artifact, where only a plain
 * `#name` survives in the address bar. Routes map to such names there; the
 * real site keeps its paths. Everything else about routing is the same.
 */
export const IS_ARTIFACT = import.meta.env.VITE_TARGET === 'artifact';

const PAGES = ['services', 'process', 'about', 'resume', 'contact'];
const SLUGS = new Set(projects.map((p) => p.slug));

export function toHashName(path: string): string {
  const clean = path.split('?')[0].replace(/\/+$/, '') || '/';
  if (clean === '/') return 'home';
  if (clean === '/projects') return 'work';
  if (clean.startsWith('/projects/')) return clean.slice('/projects/'.length);
  return clean.slice(1).replace(/[^a-z0-9-]/gi, '-');
}

export function fromHashName(name: string): string {
  const n = decodeURIComponent(name).replace(/^#/, '');
  if (!n || n === 'home') return '/';
  if (n === 'work') return '/projects';
  if (PAGES.includes(n)) return `/${n}`;
  if (SLUGS.has(n)) return `/projects/${n}`;
  return `/${n}`;
}
