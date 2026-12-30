import { Suspense, useEffect } from 'react';
import { Img } from '../components/Img';
import { Icon } from '../components/Icon';
import { projects } from '../data/projects';
import { loadArtworkFonts } from '../lib/artworkFonts';
import { splitPage } from '../lib/splitPage';
import type { Project } from '../types/project';
import styles from './media.module.css';

/* Amblitz's homepage is a drawing, not a picture, and is fetched like one. */
const AmbHomeScreen = splitPage(() => import('../case-study/art/amblitz').then((m) => m.AmbHomeScreen));

export const projectBySlug = (slug: string | undefined) => projects.find((p) => p.slug === slug);

/** The next project of the same kind, wrapping round. */
export function nextProject(p: Project): Project {
  const same = projects.filter((q) => q.kind === p.kind);
  const i = same.findIndex((q) => q.slug === p.slug);
  return same[(i + 1) % same.length];
}

export const kindLabel: Record<Project['kind'], string> = {
  'case-study': 'Website',
  gallery: 'Graphic',
  reel: 'Film',
};

/** Where a project's picture comes from, by kind. */
export function pictureOf(p: Project) {
  if (p.kind === 'case-study') return p.cover ?? null;
  if (p.kind === 'gallery') return p.poster ? { src: p.poster, w: 808, h: 632, alt: `${p.title} — cover` } : null;
  if (p.typographicPoster) return null;
  if (p.posterVertical) return { ...p.posterVertical, alt: `${p.title} — still` };
  return { src: p.poster, w: 1280, h: 720, alt: `${p.title} — still` };
}

/**
 * A vertical film in a wider frame: the reel stands at full height in its own
 * frame, and its own still, softened and dimmed, fills the frame around it,
 * so there are no black bars. Cards and the page top share it, so the cut
 * from one to the other keeps the reel where it was.
 */
function ReelStill({ p, eager, hero }: { p: Project; eager?: boolean; hero?: boolean }) {
  const pic = pictureOf(p);
  if (!pic) return null;
  return (
    <>
      <Img src={pic.src} alt="" w={pic.w} h={pic.h} eager={eager} className={styles.reelFill} />
      <div className={hero ? styles.reelStage : styles.reelCard}>
        <div className={styles.reelFrame} style={{ aspectRatio: `${pic.w} / ${pic.h}` }}>
          <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} eager={eager} className={styles.reelImg} />
        </div>
      </div>
    </>
  );
}

const isVerticalReel = (p: Project) => p.kind === 'reel' && !!p.posterVertical && !p.typographicPoster;

/** A browser window holding the site's own screenshot (or Amblitz's drawing). */
function Window({ p, eager }: { p: Project; eager?: boolean }) {
  const pic = pictureOf(p);
  /* The drawing stands in for a screenshot and uses the client's own type. */
  const drawn = !pic;
  useEffect(() => {
    if (drawn) loadArtworkFonts();
  }, [drawn]);
  return (
    <div className={styles.window}>
      <div className={styles.windowBar} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className={styles.windowBody}>
        {pic ? (
          <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} eager={eager} />
        ) : (
          <div className={styles.art} role="img" aria-label="The Amblitz Design homepage, drawn from the live site">
            <Suspense fallback={null}>
              <AmbHomeScreen />
            </Suspense>
          </div>
        )}
      </div>
    </div>
  );
}

function TitleCard({ p }: { p: Project }) {
  return (
    <div className={styles.titleCard} style={{ background: p.bg }}>
      <span className={styles.titleCardPlay} aria-hidden="true">
        <Icon name="play" size={22} />
      </span>
      <span className={styles.titleCardName}>{p.title}</span>
    </div>
  );
}

/** The picture on a project card. */
export function ProjectCardMedia({ p, eager }: { p: Project; eager?: boolean }) {
  if (p.kind === 'case-study') {
    return (
      <div className={`${styles.media} ${styles.site}`} style={{ background: p.ground }}>
        <div className={styles.siteStage} data-phone={p.phone ? '' : undefined}>
          <div className={styles.siteWindow} data-part="window">
            <Window p={p} eager={eager} />
            {p.phone && (
              <div className={styles.sitePhone} data-part="phone">
                <Img src={p.phone.src} alt={p.phone.alt} w={p.phone.w} h={p.phone.h} eager={eager} />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }
  const pic = pictureOf(p);
  if (!pic) return <div className={styles.media}><TitleCard p={p} /></div>;
  if (isVerticalReel(p)) {
    return (
      <div className={`${styles.media} ${styles.reel}`} style={{ background: p.bg }}>
        <ReelStill p={p} eager={eager} />
      </div>
    );
  }
  return (
    <div className={`${styles.media} ${styles.full}`} style={{ background: p.bg }}>
      <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} eager={eager} className={styles.cover} />
    </div>
  );
}

/**
 * A richer cover for a case study, used where a project is offered as a
 * read (the résumé): the homepage runs off the frame's right and bottom
 * edges on the client's own colour, and the phone screen stands in front of
 * it, so the frame is full and the site reads at a glance.
 */
export function ProjectCoverArt({ p, eager }: { p: Project; eager?: boolean }) {
  const pic = pictureOf(p);
  const drawn = p.kind === 'case-study' && !pic;
  useEffect(() => {
    if (drawn) loadArtworkFonts();
  }, [drawn]);
  if (p.kind !== 'case-study') return <ProjectCardMedia p={p} eager={eager} />;
  return (
    <div className={styles.coverArt} style={{ background: p.ground }}>
      <div className={styles.coverShot} data-part="shot">
        <div className={styles.windowBar} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {pic ? (
          <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} eager={eager} className={styles.coverShotImg} />
        ) : (
          <div className={styles.art} role="img" aria-label="The Amblitz Design homepage, drawn from the live site">
            <Suspense fallback={null}>
              <AmbHomeScreen />
            </Suspense>
          </div>
        )}
      </div>
      {p.phone && (
        <div className={styles.coverPhone} data-part="phone">
          <Img src={p.phone.src} alt={p.phone.alt} w={p.phone.w} h={p.phone.h} eager={eager} />
        </div>
      )}
    </div>
  );
}

/**
 * The top of a project page, filling the screen. The card-to-page cut draws
 * this same component over the card, so the two must stay identical.
 */
export function ProjectHeroMedia({ slug }: { slug: string }) {
  const p = projectBySlug(slug);
  if (!p) return null;
  if (p.kind === 'case-study') {
    return (
      <div className={`${styles.hero} ${styles.heroSite}`} style={{ background: p.ground }}>
        <div className={styles.heroWindow}>
          <Window p={p} eager />
        </div>
      </div>
    );
  }
  const pic = pictureOf(p);
  if (p.kind === 'gallery' && pic) {
    return (
      <div className={`${styles.hero} ${styles.heroBoard}`} style={{ background: p.bg }}>
        <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} eager className={styles.heroBoardImg} />
      </div>
    );
  }
  if (!pic) return <div className={styles.hero}><TitleCard p={p} /></div>;
  if (isVerticalReel(p)) {
    return (
      <div className={`${styles.hero} ${styles.heroFilm} ${styles.reel}`} style={{ background: p.bg }}>
        <ReelStill p={p} eager hero />
        <div className={styles.heroShade} aria-hidden="true" />
      </div>
    );
  }
  return (
    <div className={`${styles.hero} ${styles.heroFilm}`} style={{ background: p.bg }}>
      <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} eager className={styles.cover} />
      <div className={styles.heroShade} aria-hidden="true" />
    </div>
  );
}
