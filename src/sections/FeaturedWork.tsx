import { Link } from 'react-router-dom';
import { Container } from '../components/Container';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';
import { cycleDelay } from '../lib/cycleDelay';
import styles from './FeaturedWork.module.css';

/** How many projects the home page shows before sending you to the full grid. */
const SHOWN = 3;

/**
 * Real client work on the home page.
 *
 * The landing page previously went hero → marquee → stats → industries → tools
 * without showing a single thing the studio had made, which is the one thing a
 * visitor came to see. These are the actual project thumbnails — each drawn
 * from that client's own live site and palette — at a size where they read,
 * linking straight to the case study.
 */
export function FeaturedWork() {
  const featured = projects.slice(0, SHOWN);

  return (
    <section id="featured" className={styles.section}>
      <Container>
        <Reveal className={styles.head}>
          <div className={styles.eyebrow}>
            <span className={styles.eyebrowRule} />
            Selected Work
          </div>
          <h2 className={styles.title}>Shipped, live, and working</h2>
        </Reveal>

        <div className={styles.list}>
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={cycleDelay(i, 3)}>
              <Link
                to={`/projects/${project.slug}`}
                className={styles.card}
                data-cursor="view"
                style={{ background: project.bg }}
              >
                <div className={styles.thumb}>{project.thumb}</div>
                <div className={styles.meta}>
                  <span className={styles.cat}>{project.cat}</span>
                  <h3 className={styles.name}>{project.title}</h3>
                  <span className={styles.sub}>{project.sub}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.more}>
          <Link to="/projects" className={styles.moreLink} data-cursor="view">
            All projects
            <span className={styles.moreArrow}>→</span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
