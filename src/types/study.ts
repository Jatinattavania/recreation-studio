/**
 * The case-study format, v5: one story shape for every UI/UX project.
 *
 * A report (`Report`) is a free list of blocks. A study is opinionated: the
 * same chapters in the same order for every project, the way a senior UX
 * designer writes one up. Problem, answer, research, people, blueprint,
 * decisions, final screens, style guide, outcome, sources. The threads run
 * through it: each answer names the visitor question it answers and the
 * decision behind it, each decision names the friction it removes and the
 * research that supports it, and the sources say where each claim came from.
 *
 * Nothing here may be invented (see PRODUCT.md). Where a chapter needs a fact
 * only the owner has (interview counts, trade-offs, post-launch numbers), the
 * data carries a `todo`: the dev server shows it as a marked gap, and the
 * production build leaves it out.
 */

import type { ReactNode } from 'react';
import type { ReportImage } from './report';

export type StudyImage = ReportImage;

/** A statement headline: the claim in full ink, then a second half in grey. `\n` breaks a line. */
export type Statement = { ink: string; dim?: string };

/** A footnote, counted from 1, pointing at an entry in `sources`. */
export type Ref = number;

/**
 * Words a visitor brought to the site, with who said them. `plain` drops the
 * quote marks, for a pain point or an audit finding nobody said out loud.
 */
export type Quote = { who: string; text: string; plain?: boolean };

/** A typeface a specimen is set in (`FACE` in `case-study/art/primitives.tsx`). */
export type StudyFace = 'serif' | 'sans' | 'montserrat' | 'caps' | 'hind' | 'general';

/** Something only the owner can supply. Shown on the dev server only. */
export type Todo = string[];

/** A headline number. No footnote mark: at this size it reads as part of the figure. */
export type Figure = { v: string; l: string };

export type Study = {
  slug: string;
  /** The client's own colours, for the stages screens sit on. */
  accent: string;
  accentInk: string;

  cover: {
    meta: string[];
    statement: Statement;
    /** Inks word by word as it is read. */
    lead: string;
    summary: string;
    role: { title: string; body: string };
    screen: StudyImage;
    phone?: StudyImage;
    facts: Figure[];
  };

  problem: {
    statement: Statement;
    intro?: string;
    points: { title: string; body: string; quote?: Quote }[];
    numbers: Figure[];
  };

  /** The solution at a glance: one answer per question, each linked to its decision. */
  answers: {
    statement: Statement;
    intro?: string;
    /** `answers` quotes the question this settles; `fixes` names the problem instead, unquoted. */
    items: { title: string; body: string; answers?: string; fixes?: string; decision?: string; image: StudyImage }[];
    glance: { k: string; v: string }[];
  };

  research: {
    statement: Statement;
    intro: string;
    methods: { title: string; body: string }[];
    counts?: Figure[];
    /** The row's heading; "What visitors asked" unless the study says otherwise. */
    questionsLabel?: string;
    questions: Quote[];
    findings: { insight: string; response: string; decision?: string; ref?: Ref }[];
    /** [lead-in, the key phrase, close] */
    synthesis: [string, string, string];
    todo?: Todo;
  };

  people: {
    statement: Statement;
    note: string;
    segments: string[];
    personas: {
      name: string;
      role: string;
      about: string;
      thinks: string;
      feels: string;
      does: string;
      pain: string;
    }[];
  };

  blueprint: {
    statement: Statement;
    deliverables: { label: string; sub: string }[];
    rows: {
      title: string;
      count: string;
      caption?: string;
      open?: boolean;
      /** A drawn diagram, in the client's palette and type. */
      node?: ReactNode;
      image?: StudyImage;
      /** Working versions side by side. */
      images?: StudyImage[];
    }[];
    todo?: Todo;
  };

  decisions: {
    statement: Statement;
    items: {
      /** Anchor id, also what answers and findings link to. */
      id: string;
      tag: string;
      title: string;
      call: string;
      /** One or two captures: a desktop page, then the phone. */
      images: StudyImage[];
      friction: Quote;
      why: { text: string; ref?: Ref }[];
      tradeoff?: string;
    }[];
    todo?: Todo;
  };

  screens: {
    statement: Statement;
    groups: { label: string; images: StudyImage[] }[];
  };

  style: {
    statement: Statement;
    note: string;
    ramp: { hex: string; step: string }[];
    semantic: { hex: string; name: string }[];
    /** Set at `px` (capped on small screens); `use` says where the face is used and at what size. */
    type: { face: StudyFace; weight: number; name: string; use: string; px: number; sample: string }[];
    /** Components rebuilt in the client's system, so they can be pressed. */
    kit?: ReactNode;
    /** What the kit was rebuilt from, and which part can be pressed. */
    kitNote?: string;
  };

  outcome: {
    statement: Statement;
    status: string;
    link?: { label: string; href: string };
    delivered: { label: string; sub: string }[];
    carried: Figure[];
    /** The table's second heading, e.g. "What it tells the clinic". */
    tellsLabel: string;
    measures: { metric: string; tells: string }[];
    measuresNote: string;
    todo?: Todo;
  };

  sources: { items: string[]; todo?: Todo };
};
