import type { ReactNode } from 'react';

/**
 * Where a slide's display title sits inside its frame. Most titles hang off the
 * bottom edge of the slide they belong to; `tl` and `center` are the exceptions
 * (a slide that leads with its heading, and a pure divider slide).
 */
export type TitlePos = 'tl' | 'bl' | 'bc' | 'br' | 'center';

/** Chrome shared by every slide, independent of what the slide body contains. */
export type SlideFrame = {
  title?: string;
  titlePos?: TitlePos;
  sub?: string;
  /** Dark slides invert the label rail and drop the white card background. */
  tone?: 'dark';
  /** Artwork runs edge to edge instead of sitting inside the content gutter. */
  bleed?: boolean;
};

export type HeroSlide = {
  kind: 'hero';
  /** Rendered as stacked display lines; the last one takes the accent period. */
  titleLines: string[];
  tagline: string;
  chips: string[];
  meta: { k: string; v: string }[];
  art: ReactNode;
};

export type OverviewSlide = {
  kind: 'overview';
  skills: string[];
  about: string[];
  achieved: string[];
  responsibilities: string[];
  info: { k: string; v: string }[];
  live: { label: string; url: string; note: string };
  art: ReactNode;
};

export type RoleSlide = {
  kind: 'role';
  statement: string;
  /** Exact substrings of `statement` painted in the case study's accent. */
  highlights: string[];
  bullets: string[];
  art: ReactNode;
};

/** A slide whose body is a single piece of artwork — diagrams, wireframes, screens. */
export type ArtSlide = { kind: 'art'; art: ReactNode; note?: string };

/** Side-by-side bordered panels, each captioned — the "UI snaps" layout. */
export type PanelsSlide = { kind: 'panels'; panels: { label: string; art: ReactNode }[] };

export type QuoteSlide = { kind: 'quote'; quote: string; art: ReactNode };

export type AudienceSlide = {
  kind: 'audience';
  left: string;
  center: string;
  right: string;
  art: ReactNode;
};

export type Persona = {
  name: string;
  role: string;
  about: string;
  thinks: string;
  does: string;
  feels: string;
  pain: string;
};

export type PersonasSlide = { kind: 'personas'; note: string; personas: Persona[] };

export type SystemSlide = {
  kind: 'system';
  note: string;
  ramp: { hex: string; step: string }[];
  semantic: { hex: string; name: string }[];
  type: { name: string; size: string }[];
  specimen: string[];
  /** The client's own display face — the specimen is set in it. */
  specimenFace: 'serif' | 'sans' | 'montserrat';
};

export type BentoSlide = {
  kind: 'bento';
  cards: { eye: string; title: string; desc: string; wide?: boolean }[];
};

export type DeliveriesSlide = {
  kind: 'deliveries';
  items: { label: string; sub: string; art: ReactNode }[];
};

export type StatsSlide = { kind: 'stats'; stats: { val: string; lbl: string }[] };

/** Divider — the frame's title and sub carry the whole slide. */
export type TitleSlide = { kind: 'title' };

export type ThankYouSlide = {
  kind: 'thankYou';
  metas: string[];
  links: { label: string; href: string; variant: 'primary' | 'ghost' }[];
};

export type CaseStudySlide = SlideFrame &
  (
    | HeroSlide
    | OverviewSlide
    | RoleSlide
    | ArtSlide
    | PanelsSlide
    | QuoteSlide
    | AudienceSlide
    | PersonasSlide
    | SystemSlide
    | BentoSlide
    | DeliveriesSlide
    | StatsSlide
    | TitleSlide
    | ThankYouSlide
  );

export type CaseStudy = {
  /** URL segment under /works. */
  slug: string;
  /** Small uppercase mark, top-left of every slide. */
  studio: string;
  /** Bold mark, top-right of every slide. */
  label: string;
  /** Bottom-left of every slide. */
  role: string;
  /** Bottom-right of every slide. */
  site: string;
  /** Drives `--accent` — periods, rules, highlights, large display accents. */
  accent: string;
  /**
   * Drives `--accent-ink`, a darkened `accent` for small text and links. A brand
   * colour picked to sit behind headlines is rarely legible at 9px on white.
   */
  accentInk: string;
  slides: CaseStudySlide[];
};
