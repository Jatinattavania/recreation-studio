import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Process } from './pages/Process';
import { Services } from './pages/Services';
import { Works } from './pages/Works';

/** `/works/asas-capital` → `/projects/asas-capital`, query and hash intact. */
function LegacyWorksRedirect() {
  const { pathname, search, hash } = useLocation();
  const to = '/projects' + pathname.slice('/works'.length);
  return <Navigate to={to + search + hash} replace />;
}

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Works />} />
        {/* A case study is a window over the grid, so it renders the same page. */}
        <Route path="/projects/:slug" element={<Works />} />
        {/*
          The grid used to live at /works. The splat catches the bare path and
          every project under it, so a link shared before the rename still
          arrives — and `replace` keeps the dead URL out of the back button.
        */}
        <Route path="/works/*" element={<LegacyWorksRedirect />} />
        <Route path="/process" element={<Process />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        {/*
          Catch-all. Pages serves `404.html` (a copy of index.html) for every
          unknown URL, so without this the SPA booted and matched nothing —
          nav and footer around an empty middle.
        */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
