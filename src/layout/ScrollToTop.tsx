import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { pageKey } from '../lib/pageKey';

/**
 * Sends every route change back to the top.
 *
 * The browser keeps the scroll offset when only the URL changes, so navigating
 * from halfway down one page dropped you halfway down the next.
 *
 * Two things this deliberately does *not* do:
 *
 * - **It ignores `/projects` ↔ `/projects/:slug`** — see `pageKey`. Opening or
 *   closing a project window doesn't change the page underneath it, and
 *   closing a case study is supposed to return you to the exact scroll
 *   position you opened it from.
 * - **It doesn't animate.** `tokens.css` sets `scroll-behavior: smooth` on
 *   `html`, which would otherwise turn every navigation into a long scroll up
 *   through the page you just left — hence the explicit `instant`.
 *
 * `useLayoutEffect` rather than `useEffect` so the jump happens before paint,
 * instead of flashing the middle of the new page for a frame.
 */
export function ScrollToTop() {
  const { pathname } = useLocation();
  const previous = useRef(pageKey(pathname));

  useLayoutEffect(() => {
    const key = pageKey(pathname);
    if (key === previous.current) return;
    previous.current = key;
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}
