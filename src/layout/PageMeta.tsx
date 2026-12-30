import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { notFoundMeta, pageMeta } from '../data/pageMeta';
import { projects } from '../data/projects';

const ORIGIN = 'https://jatinattavania.github.io/recreation-studio';

/** Per-route title, description and canonical link; project pages use the project's own. */
export function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    let meta = pageMeta[path];
    if (!meta && path.startsWith('/projects/')) {
      const p = projects.find((q) => `/projects/${q.slug}` === path);
      if (p) meta = { title: `${p.title} — ReCreation Studio`, description: p.sub };
    }
    meta = meta ?? notFoundMeta;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = ORIGIN + (path === '/' ? '/' : path);
  }, [pathname]);

  return null;
}
