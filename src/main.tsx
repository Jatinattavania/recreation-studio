import { useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import { App } from './App';
import { fromHashName, IS_ARTIFACT, toHashName } from './lib/routes';
import { scrollByPath } from './layout/transition';
import { restoreScroll } from './motion/scroll';
import { loadRoute } from './pages';
import './styles/tokens.css';
import './styles/base.css';

/**
 * In the artifact preview the page can only keep a plain `#name` in its
 * address, so routing runs in memory and mirrors itself to the hash.
 */
function HashSync() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const name = toHashName(location.pathname);
    if (window.location.hash.slice(1) !== name) window.location.hash = name;
  }, [location.pathname]);

  useEffect(() => {
    const onHash = () => {
      const path = fromHashName(window.location.hash.slice(1));
      if (path === location.pathname) return;
      /* Back, Forward or an edited address: the page opens where it was last
         left, or at its top if it hasn't been seen yet. Read before moving:
         the browser puts the page at its top as the address changes, and
         that scroll would be saved over the place being returned to. */
      const y = scrollByPath.get(path) ?? 0;
      navigate(path);
      requestAnimationFrame(() => restoreScroll(y));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [location.pathname, navigate]);

  return null;
}

function Router({ children }: { children: ReactNode }) {
  if (IS_ARTIFACT) {
    return (
      <MemoryRouter initialEntries={[fromHashName(window.location.hash.slice(1))]}>
        <HashSync />
        {children}
      </MemoryRouter>
    );
  }
  return <BrowserRouter basename={import.meta.env.BASE_URL}>{children}</BrowserRouter>;
}

if (!IS_ARTIFACT) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const { pathname, search, hash } = window.location;
  const path = pathname.slice(base.length).replace(/\/+$/, '') || '/';
  /* GitHub Pages answers /projects with /projects/. The slash is taken off
     before the router starts, so a page has one address everywhere: in the
     header, the footer, the canonical link and the saved scroll positions. */
  if (path !== '/' && pathname !== base + path) {
    window.history.replaceState(window.history.state, '', base + path + search + hash);
  }
  /* this page's own code, asked for before React starts */
  loadRoute(path).catch(() => {});
}

createRoot(document.getElementById('root')!).render(
  <Router>
    <App />
  </Router>,
);
