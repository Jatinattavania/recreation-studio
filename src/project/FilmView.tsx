import { Icon } from '../components/Icon';
import { Reveal } from '../components/Reveal';
import { SplitText } from '../components/SplitText';
import { projects } from '../data/projects';
import type { ReelProject } from '../types/project';
import { FilmPlayer, providerName, watchUrl } from './FilmPlayer';
import { ProjectCard } from './ProjectCard';
import styles from './FilmView.module.css';

/**
 * A film: the player first, in a dimmed theatre (FilmPlayer), then
 * what it is and three more.
 */
export function FilmView({ p }: { p: ReelProject }) {
  const vertical = p.ratio === '9:16';
  const more = projects.filter((q) => q.kind === 'reel' && q.slug !== p.slug).slice(0, 3);
  const where = providerName[p.video.provider];

  return (
    <div className={styles.doc} data-theme="dark">
      <section className={styles.theatre} aria-label="Player">
        <FilmPlayer p={p} />
      </section>

      <section className={styles.details} aria-label="About the film">
        <SplitText as="h2" className={styles.statement} text={p.sub} />
        <Reveal as="dl" className={styles.brief} y={20}>
          <div>
            <dt>Category</dt>
            <dd>{p.cat}</dd>
          </div>
          <div>
            <dt>Format</dt>
            <dd>{vertical ? 'Vertical, 9:16' : 'Landscape, 16:9'}</dd>
          </div>
          {p.video.duration && (
            <div>
              <dt>Runtime</dt>
              <dd>{p.video.duration}</dd>
            </div>
          )}
          {p.brief?.client && (
            <div>
              <dt>Client</dt>
              <dd>{p.brief.client}</dd>
            </div>
          )}
          {p.credits && (
            <div>
              <dt>Credits</dt>
              <dd>{p.credits.join(', ')}</dd>
            </div>
          )}
        </Reveal>
        <a className={styles.source} href={watchUrl(p.video)} target="_blank" rel="noopener noreferrer">
          See it on {where} <Icon name="arrow-up-right" size={16} />
        </a>
      </section>

      <section className={styles.more} aria-labelledby="more-films">
        <h2 id="more-films" className={styles.moreTitle}>
          More films
        </h2>
        <div className={styles.moreGrid}>
          {more.map((q) => (
            <ProjectCard key={q.slug} p={q} ratio="16 / 10" />
          ))}
        </div>
      </section>
    </div>
  );
}
