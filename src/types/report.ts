/**
 * The long-form case-study format.
 *
 * Blocks are grouped into chapters by `Report.nav`: a block whose id is listed
 * there opens that chapter, and the blocks after it belong to it. The chapter
 * names follow the stages of a UX case study (Challenge, Research, Audience,
 * Strategy, Architecture, Design, Design system, Responsive, Outcome); a
 * block's own `title` is the claim it makes inside its chapter.
 *
 * The slide format (`CaseStudy`) puts every section on its own full-viewport
 * page. That works when a section has enough to fill 100vh and fails badly when
 * it doesn't — the section still has to be a screen tall, so thin content leaves
 * a hole. NiHTEK made that obvious: its sheet is a printed grid, and on a
 * printed grid empty space is visible rather than merely quiet.
 *
 * A report is the way UX case studies are actually written: one scrolling
 * document, sections only as tall as what they contain, imagery at full width
 * where it earns it. Nothing here can be empty, because nothing here has a
 * height it must reach.
 *
 * Blocks are a discriminated union so the renderer stays a `switch` and adding
 * a section type is a compile error until it's handled.
 */

import type { ReactNode } from 'react';

/** An image inside `public/`, no leading slash — resolved through `assetUrl`. */
export type ReportImage = {
  src: string;
  alt: string;
  label?: string;
  /**
   * The file's real pixel size.
   *
   * Optional only so a capture can be added before it is measured. Without it
   * the browser cannot reserve space until the image's header arrives, so every
   * one of these shoves the content beneath it down as it decodes — across
   * fifty-nine captures that is a page that never stops moving while it loads.
   *  fills them in.
   */
  w?: number;
  h?: number;
};

export type ReportBlock =
  /** Body copy under a heading, optionally with a facts rail beside it. */
  | {
      kind: 'prose';
      id?: string;
      title?: string;
      body: string[];
      aside?: { k: string; v: string }[];
    }
  /** One capture, edge to edge. The loudest thing the format has — use sparingly. */
  | { kind: 'full'; id?: string; image: ReportImage; caption?: string }
  /** Copy on one side, a capture on the other. `flip` puts the image first. */
  | {
      kind: 'split';
      id?: string;
      title: string;
      body: string[];
      image: ReportImage;
      flip?: boolean;
    }
  /** A responsive grid of captures — the "every screen" section. */
  | { kind: 'gallery'; id?: string; title: string; images: ReportImage[] }
  /** Phone captures in a scrolling strip. */
  | { kind: 'phones'; id?: string; title: string; note?: string; images: ReportImage[] }
  /** A pulled statement — the research finding the project turned on. */
  | { kind: 'pull'; id?: string; text: string; cite?: string }
  /** Cards: personas, principles, decisions. */
  | {
      kind: 'cards';
      id?: string;
      title: string;
      cards: { title: string; sub?: string; body: string; meta?: { k: string; v: string }[] }[];
    }
  /** A numbered run — the approach, step by step. */
  | { kind: 'steps'; id?: string; title: string; steps: { title: string; body: string }[] }
  /** Big figures. */
  | { kind: 'metrics'; id?: string; title: string; metrics: { v: string; l: string }[] }
  /** The palette, as swatches. */
  | {
      kind: 'palette';
      id?: string;
      title: string;
      note?: string;
      ramp: { hex: string; step: string }[];
      semantic: { hex: string; name: string }[];
    }
  /** What was handed over. */
  | { kind: 'delivered'; id?: string; title: string; items: { label: string; sub: string }[] }
  /**
   * Scrollytelling. The image column stays put while the steps scroll past it,
   * swapping to whichever step is in view — the pattern for showing one product
   * change at a time without making the reader hold six screens in their head.
   */
  | {
      kind: 'scrollytell';
      id?: string;
      title: string;
      steps: { title: string; body: string; image: ReportImage }[];
    }
  /**
   * A gallery that runs sideways. Dragged or scrolled, it presents a set as a
   * sequence rather than a grid — right for work that is itself a tour.
   */
  | { kind: 'hscroll'; id?: string; title: string; note?: string; images: ReportImage[] }
  /** A dated run — chapters, milestones, a recovery. */
  | {
      kind: 'timeline';
      id?: string;
      title: string;
      entries: { mark: string; title: string; body: string; image?: ReportImage }[];
    }
  /**
   * Screens behind tabs — a set the reader flips rather than scrolls.
   *
   * A tab carries either a capture or a drawn screen. Amblitz Design has no
   * captures at all (the studio site was built from nothing and never
   * photographed for this), so its screens are the inline-SVG artwork; a
   * project with real captures passes `image` instead.
   */
  | {
      kind: 'tabs';
      id?: string;
      title: string;
      tabs: { label: string; caption: string; image?: ReportImage; node?: ReactNode }[];
    }
  /** A drawn figure — a diagram or an SVG screen, with a caption. */
  | { kind: 'figure'; id?: string; title?: string; caption?: string; node: ReactNode }
  /**
   * The feature grid — what the slide format called a bento. Cards carry an
   * tag, a claim and the reasoning; `wide` spans two columns, which is what
   * stops a grid of equal boxes reading as a spec sheet.
   */
  | {
      kind: 'features';
      id?: string;
      title: string;
      cards: { eye: string; title: string; desc: string; wide?: boolean }[];
    }
  /** A running band of short facts. */
  | { kind: 'ticker'; id?: string; items: string[] };

/**
 * Which visual language the report is set in.
 *
 * Not decoration: each is matched to the client it carries. `report` is the
 * default light document (NiHTEK); `prospectus` is dark and institutional;
 * `tour` is image-forward and architectural; `chapter` is an editorial book;
 * `lookbook` is dark luxury. The renderer is the same — the theme changes type,
 * ground and rhythm, and each report leans on different blocks.
 */
export type ReportTheme = 'report' | 'prospectus' | 'tour' | 'chapter' | 'lookbook';

export type Report = {
  slug: string;
  /** Defaults to `report` when absent. */
  theme?: ReportTheme;
  /** Shown in the sticky rail and the browser tab. */
  label: string;
  client: string;
  title: string;
  tagline: string;
  role: string;
  meta: { k: string; v: string }[];
  chips: string[];
  /** The client's own colour, used for the insight mark, audience marks and the phone panel. */
  accent: string;
  /** A deeper cut of the accent, for text that has to pass contrast. */
  accentInk: string;
  /**
   * The band behind the masthead.
   *
   * Optional, because not every project has one: Amblitz Design was built from
   * nothing and never captured, and borrowing another client's screenshot to
   * fill the space would be a lie about whose work it is. Without it the
   * masthead is a plain ground and the type carries the page.
   */
  hero?: ReportImage;
  /** Section jump-links, matched to block `id`s. */
  nav: { id: string; label: string }[];
  blocks: ReportBlock[];
};
