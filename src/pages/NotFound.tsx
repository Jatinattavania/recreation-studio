import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { navLinks } from '../data/nav';
import styles from './NotFound.module.css';

/**
 * The catch-all route.
 *
 * This matters more here than on most sites: GitHub Pages has no server-side
 * rewrite, so `postbuild` copies `index.html` to `404.html` and *every* unknown
 * URL boots the SPA. Without a `path="*"` route the router matched nothing and
 * rendered the nav and footer around an empty middle — a blank page with a logo
 * on it, which reads as broken rather than as "wrong address".
 */
export function NotFound() {
  return (
    <section className={styles.section}>
      <Container>
        <Reveal className={styles.inner}>
          <div className={styles.code}>
            <span className={styles.codeRule} />
            Error 404
          </div>

          <h1 className={styles.title}>
            This page was never
            <br />
            <em>built.</em>
          </h1>

          <p className={styles.sub}>
            The address doesn&apos;t match anything in the studio. It may have moved, or the link
            may be wrong.
          </p>

          <div className={styles.actions}>
            <Button to="/" data-cursor="click">
              Back to home →
            </Button>
            <Button to="/projects" variant="outline" data-cursor="view">
              See the work
            </Button>
          </div>

          <nav className={styles.map} aria-label="All pages">
            <span className={styles.mapLabel}>Everything else</span>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} data-cursor={link.cursor}>
                    <span className={styles.mapDash} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Reveal>
      </Container>
    </section>
  );
}
