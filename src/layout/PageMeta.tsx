import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { notFoundMeta, pageMeta } from '../data/pageMeta';
import { pageKey } from '../lib/pageKey';

/**
 * Sets the browser-tab title and meta description per route.
 *
 * Renders nothing. It's a plain effect rather than a library because the site
 * has six routes and no other need for a head manager.
 *
 * **Ordering matters with the overlays.** `useOverlay` captures whatever title
 * is current when a case study opens and restores it on close. This component
 * sits above `<Outlet />` in the tree, so on `/projects → /projects/:slug` its effect
 * runs first and the overlay's runs second — the overlay wins while it's open,
 * and restores to the correct page title afterwards. Move it below the Outlet
 * and a project window would show "Projects" in the tab instead of its own name.
 */
export function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = pageMeta[pageKey(pathname)] ?? notFoundMeta;
    document.title = meta.title;

    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute('content', meta.description);
  }, [pathname]);

  return null;
}
