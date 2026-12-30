import { Suspense, useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { markSceneReady } from '../lib/ready';
import { REGROUND } from '../lib/events';
import { refreshScroll, startSmoothScroll } from '../motion/scroll';
import { Cursor } from './Cursor';
import { Footer } from './Footer';
import { Header } from './Header';
import { Menu } from './Menu';
import { PageError } from './PageError';
import { PageMeta } from './PageMeta';
import { Preloader } from './Preloader';
import { useSetPageReady } from './transition';

/** Mounts with a page, once its code is here: the header reads the new ground
    under it, and the scroll positions are measured against the real page. */
function Arrived() {
  useEffect(() => {
    refreshScroll();
    window.dispatchEvent(new Event(REGROUND));
  }, []);
  return null;
}

export function Layout({ intro }: { intro: boolean }) {
  const [menu, setMenu] = useState<{ open: boolean; instant: boolean; tone: 'dark' | 'light' }>({
    open: false,
    instant: false,
    tone: 'light',
  });
  const { pathname } = useLocation();
  const setReady = useSetPageReady();

  useEffect(() => {
    startSmoothScroll();
    if (pathname !== '/') markSceneReady();
    // first mount only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const closeMenu = useCallback(() => setMenu((m) => (m.open ? { ...m, open: false } : m)), []);

  useEffect(closeMenu, [pathname, closeMenu]);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
      >
        Skip to content
      </a>
      <Header
        menuOpen={menu.open}
        onMenu={(tone, instant) => setMenu((m) => (m.open ? { ...m, open: false, instant } : { open: true, instant, tone }))}
      />
      <Menu {...menu} onClose={closeMenu} />
      <main id="main" tabIndex={-1}>
        <PageError key={pathname}>
          <Suspense fallback={<div className="page-wait" data-theme="dark" />}>
            <Outlet />
            <Arrived key={pathname} />
          </Suspense>
        </PageError>
      </main>
      <Footer compact={pathname === '/contact'} />
      <Cursor />
      <Preloader show={intro} home={pathname === '/'} onLift={() => setReady(true)} />
      <PageMeta />
    </>
  );
}
