import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { shouldShowIntro } from './layout/Preloader';
import { TransitionProvider } from './layout/transition';
import { About, Contact, Home, NotFound, Process, ProjectPage, Resume, Services, Work } from './pages';

const intro = shouldShowIntro();

/** Old `/works/*` links from the previous site open their `/projects/*` page. */
function LegacyWorks() {
  const { pathname } = useLocation();
  return <Navigate to={pathname.replace(/^\/works/, '/projects')} replace />;
}

export function App() {
  return (
    <TransitionProvider initiallyReady={!intro}>
      <Routes>
        <Route element={<Layout intro={intro} />}>
          <Route index element={<Home />} />
          <Route path="projects" element={<Work />} />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="works/*" element={<LegacyWorks />} />
          <Route path="services" element={<Services />} />
          <Route path="process" element={<Process />} />
          <Route path="about" element={<About />} />
          <Route path="resume" element={<Resume />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </TransitionProvider>
  );
}
