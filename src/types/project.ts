import type { ReactNode } from 'react';

/**
 * What discipline a project belongs to. Drives the filter bar and the card's
 * accent colour — deliberately separate from `kind`, which decides what opens.
 * A video project may one day earn a full case study; keep the two uncoupled.
 */
export type Discipline = 'web' | 'graphic' | 'video';

/**
 * Column span and aspect ratio follow the medium, not the project's importance:
 * a poster cropped into a 21:8 letterbox stops being a poster.
 */
export type Span = 'wide' | 'half' | 'third' | 'quarter';
export type Ratio = '21:8' | '16:9' | '4:5' | '9:16';

/** Fields every work card needs to render in the grid. */
type ProjectCard = {
  discipline: Discipline;
  cat: string;
  title: string;
  sub: string;
  bg: string;
  thumb?: ReactNode;
  span?: Span;
  ratio?: Ratio;
  /** Solid client colour the cover sits on (case studies). */
  ground?: string;
  /** The picture on the project's card and at the top of its page. */
  cover?: { src: string; w: number; h: number; alt: string };
  /** The same site on a phone, set beside the cover on the card (case studies). */
  phone?: { src: string; w: number; h: number; alt: string };
  /** The poster shows characters the studio doesn't own: draw a title card instead. */
  typographicPoster?: boolean;
};

/** A project whose card links to a full case-study document at /projects/:slug. */
export type CaseStudyProject = ProjectCard & {
  kind: 'case-study';
  slug: string;
  /** The other half of its before/after hero: what the site had to fix, in a few words. */
  before: string;
};

/** One image in a gallery. `w`/`h` are the file's real pixel size — they set the
 *  intrinsic aspect ratio so the layout doesn't jump while images load. */
export type GalleryImage = {
  /** Path inside `public/`, no leading slash — resolved via `assetUrl`. */
  src: string;
  /**
   * A strip-sized copy, same rule on the path. The thumbnail rail would
   * otherwise pull every full board at once — two dozen of them is megabytes
   * spent on images rendered 90px wide. Falls back to `src` when absent.
   */
  thumb?: string;
  alt: string;
  w: number;
  h: number;
};

/**
 * Graphic-design work. The artefact *is* the deliverable, so this opens the
 * artwork full-bleed with a four-line brief — no personas, no user flows.
 */
export type GalleryProject = ProjectCard & {
  kind: 'gallery';
  slug: string;
  /**
   * `deliverable` is the one line always statable as fact — it is what the
   * piece is. Everything else is optional for the reason it is optional on
   * `ReelProject`: a portfolio that guesses at a client name or a year is worse
   * than one that leaves the row out. The overlay renders only what it is given.
   */
  brief: { deliverable: string; client?: string; tools?: string[]; year?: number };
  /** Where the piece is published, if it is anywhere. A quiet footer link. */
  source?: string;
  /**
   * The card's artwork, when the piece has a real cover to show — path inside
   * `public/`, no leading slash. Falls back to `thumb` when absent, which is
   * what the drawn SVG thumbnails are for.
   */
  poster?: string;
  /**
   * The boards, in order — the artwork itself, held locally. Behance renders
   * its project pages client-side, so these can't be linked from there and are
   * downloaded into `public/work/<slug>/` instead.
   */
  images: GalleryImage[];
};

/**
 * Where a reel plays. Embedded rather than self-hosted in every case: GitHub
 * Pages caps a file at 100 MB and the repo at ~1 GB, so only the poster and the
 * short hover loop are committed.
 *
 * `youtube` and `vimeo` carry no chrome beyond their own small mark.
 *
 * `behance` covers work published there. It plays through Adobe's CCV player —
 * the one Behance itself uses — addressed by `player`, which is read off the
 * project page and can't be derived from `url`. See `lib/behance.ts`. `url` is
 * kept for the link out to the project itself.
 */
export type ReelSource =
  | { provider: 'youtube' | 'vimeo'; id: string; duration?: string }
  | { provider: 'behance'; player: string; url: string; duration?: string };

export type ReelProject = ProjectCard & {
  kind: 'reel';
  slug: string;
  video: ReelSource;
  /** Path inside `public/`, no leading slash. */
  poster: string;
  /**
   * For a film cut vertical (9:16): its still cropped to the reel alone, with
   * its size. Behance's stills of vertical films carry black bars on both
   * sides; where this is set, cards and the page top stand the reel up in its
   * own frame instead.
   */
  posterVertical?: { src: string; w: number; h: number };
  /** 3–6 s muted loop played on card hover. Optional but strongly recommended. */
  preview?: string;
  /** What you actually did — 'Editor', 'Colour', 'Sound'. */
  credits?: string[];
  /**
   * Optional throughout: a portfolio shouldn't have to invent a client name or
   * a year to list a piece. The player renders only the rows it is given.
   */
  brief?: { client?: string; ranOn?: string; year?: number };
};

export type Project = CaseStudyProject | GalleryProject | ReelProject;
