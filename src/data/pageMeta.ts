/**
 * Per-route browser-tab titles and descriptions.
 *
 * Every page used to inherit the one title baked into `index.html`, so three
 * open tabs of this site were indistinguishable. Titles lead with the page and
 * end with the studio, because a tab strip truncates from the right — putting
 * the brand first makes every tab read "ReCreation Stud…".
 *
 * The description is what a search result shows under the title; it is not
 * used for social cards, which are set once in `index.html`.
 */
export type PageMeta = { title: string; description: string };

const SUFFIX = 'ReCreation Studio';

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: `${SUFFIX} — Branding · Design · Web · UI/UX · Video`,
    description:
      'A creative studio building every brand, website and visual experience from scratch. No templates.',
  },
  '/services': {
    title: `Services — ${SUFFIX}`,
    description:
      'Brand identity, web design and development, UI/UX, motion and video, packaging and print, and social creative.',
  },
  '/projects': {
    title: `Projects — ${SUFFIX}`,
    description:
      'Selected client work with a full case study behind each project — Unicorn Medi Spa, ASAS Capital, Krypton Global RE, Amblitz Design, Not Gone Yet and NiHTEK.',
  },
  '/process': {
    title: `Process — ${SUFFIX}`,
    description:
      'Discover, strategise, create, launch — a transparent four-stage process with named deliverables at every step.',
  },
  '/about': {
    title: `About — ${SUFFIX}`,
    description:
      'Why the studio exists, how it works, and the designer behind it. Résumé included.',
  },
  '/contact': {
    title: `Contact — ${SUFFIX}`,
    description:
      'Tell us about your project. A creative director reads every brief personally and replies within 24 hours.',
  },
};

/** Anything unrouted — the 404. */
export const notFoundMeta: PageMeta = {
  title: `Page not found — ${SUFFIX}`,
  description: 'That address does not match anything in the studio.',
};
