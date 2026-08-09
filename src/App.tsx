import { Route, Routes } from 'react-router-dom';
import { Layout } from './layout/Layout';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Home } from './pages/Home';
import { Process } from './pages/Process';
import { Services } from './pages/Services';
import { Works } from './pages/Works';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/works" element={<Works />} />
        {/* A case study is a window over the grid, so it renders the Works page too. */}
        <Route path="/works/:slug" element={<Works />} />
        <Route path="/process" element={<Process />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}
