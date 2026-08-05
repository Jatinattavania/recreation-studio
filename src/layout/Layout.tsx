import { Outlet } from 'react-router-dom';
import { CustomCursor } from './CustomCursor';
import { Loader } from './Loader';
import { Nav } from './Nav';
import { Footer } from './Footer';

export function Layout() {
  return (
    <>
      <CustomCursor />
      <Loader />
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
