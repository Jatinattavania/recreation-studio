/**
 * Per-route browser-tab titles and descriptions.
 *
 * Every page used to inherit the one title baked into `index.html`, so three
 * open tabs of this site were indistinguishable. Titles lead with the page and
 * end with the studio, because a tab strip truncates from the right — putting
 * the brand first makes every tab read "ReCreation Stud…". Home is the one
 * exception: it leads with the name, because that tab *is* the brand.
 *
 * The description is what a search result shows under the title; it is not
 * used for social cards, which are set once in `index.html`.
 */
export type PageMeta = { title: string; description: string };

const SUFFIX = 'ReCreation Studio';

export const pageMeta: Record<string, PageMeta> = {
  '/': {
    title: `${SUFFIX} — Brands, websites & films`,
    description:
      'A designer-led studio for brand identity, websites and film. Four years and 80+ projects for clients in the UAE, the USA and Australia, every one made from scratch.',
  },
  '/services': {
    title: `Services — ${SUFFIX}`,
    description:
      'Brand identity, web design and development, UI/UX, motion and video, packaging and print, and social media creative.',
  },
  '/projects': {
    title: `Work — ${SUFFIX}`,
    description:
      'Websites, identities, print and film for clients in the UAE, the USA and Australia, including Unicorn Medi Spa, ASAS Capital and Krypton Global RE.',
  },
  '/process': {
    title: `Process — ${SUFFIX}`,
    description:
      'A four-stage process — discover, strategize, create, launch — with a defined outcome at every stage.',
  },
  '/about': {
    title: `About — ${SUFFIX}`,
    description: 'Why the studio exists, how it works, and who leads every project.',
  },
  '/resume': {
    title: `Résumé — ${SUFFIX}`,
    description:
      'Jatin Attavania — UI/UX designer and project lead. Four years across product, web and brand, with client work in the UAE, the USA and Australia.',
  },
  '/contact': {
    title: `Contact — ${SUFFIX}`,
    description:
      'Get in touch to discuss a project. A creative director responds personally within 24 hours.',
  },
};

/** Anything unrouted — the 404. */
export const notFoundMeta: PageMeta = {
  title: `Page Not Found — ${SUFFIX}`,
  description: "The page you're looking for doesn't exist.",
};
