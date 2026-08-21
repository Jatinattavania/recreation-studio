import { Outlet } from 'react-router-dom';
import { CustomCursor } from './CustomCursor';
import { Nav } from './Nav';
import { PageMeta } from './PageMeta';
import { ScrollToTop } from './ScrollToTop';
import { Footer } from './Footer';

/**
 * There is deliberately no intro splash and no route-change animation.
 *
 * Both existed and both were removed: a splash only ever stands between the
 * visitor and a page that has already rendered, and a page-level transition
 * fights the section fades that are already running underneath it. What's left
 * is an ordinary site — it loads, and sections ease in as you reach them.
 *
 * `ScrollToTop` and `PageMeta` render nothing. `PageMeta` has to stay above
 * `<Outlet />` so its effect runs before an overlay's, letting a case study's
 * own title win while it's open — see the note in that file.
 */
export function Layout() {
  return (
    <>
      <ScrollToTop />
      <PageMeta />

      <CustomCursor />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
