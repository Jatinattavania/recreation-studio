import { STUDIO_EMAIL } from './contact';

/* The résumé's own address. The claude.ai preview build swaps in the studio
   address here, at build time, so a personal address never ships inside it. */
const EMAIL = import.meta.env.VITE_TARGET === 'artifact' ? STUDIO_EMAIL : 'jatinattavania@gmail.com';

/**
 * The résumé, as data.
 *
 * Same rule as the rest of `src/data` — the component maps over this and holds
 * no copy of its own. Editing a role means editing this file.
 *
 * `slug` on an engagement is the one thing a printed CV can't do: it points at
 * that client's case study on this site, so a claim about the work is one click
 * from the work. Every slug here must exist in `src/data/case-studies`.
 */

export type Engagement = {
  client: string;
  place: string;
  /** Used to count distinct markets — see `resumeStats`. */
  country: string;
  /** Case study slug on this site. Omit if there's no case study yet. */
  slug?: string;
  detail: string;
};

export type Role = {
  org: string;
  title: string;
  note?: string;
  from: string;
  to: string;
  bullets?: string[];
  engagements?: Engagement[];
};

export const resumeProfile = {
  first: 'Jatin',
  last: 'Attavania',
  title: 'UI/UX Designer & Project Lead',
  summary:
    'UI/UX designer with four years across product, web and brand. Leads the design side of client engagements from first brief through to launch — directing a small team, presenting to stakeholders and owning delivery timelines. Works fluently across research, interface design and the full Adobe suite.',
  /* `label` is the address as the printed résumé sets it; `name` is the short
     form the /resume page puts on a button. Email stays first — the page makes
     it the primary action. */
  links: [
    { name: 'Email', label: EMAIL, href: `mailto:${EMAIL}` },
    {
      name: 'LinkedIn',
      label: 'linkedin.com/in/jatinattavania',
      href: 'https://linkedin.com/in/jatinattavania',
    },
    { name: 'Behance', label: 'behance.net/jatinattavania1', href: 'https://behance.net/jatinattavania1' },
  ],
};

/**
 * The status on `/resume`. A claim about right now, so it's one switch: set
 * `open` to false when booked up and the line disappears rather than saying
 * something untrue.
 */
export const resumeAvailability = {
  open: true,
  label: 'Available for new projects',
};

/**
 * The words around the résumé on `/resume`, which is set as an issue of a
 * magazine — cover, editor's letter, a chapter per role, back cover. The
 * claims themselves all come from the profile and roles below; these are the
 * labels and the framing.
 */
export const resumePage = {
  masthead: 'The Résumé Issue',
  volume: 'Vol. 01 — 2026',
  /* The clock shows the *reader's* time, wherever they open the page — the
     footer already carries the studio's. */
  clockLabel: 'Your time',
  coverLines: {
    years: 'years across product, web & brand',
    now: 'Now',
    clients: (countries: string) => `named clients in ${countries} countries`,
  },
  readCue: 'Read the issue',
  letterLabel: "Editor's letter",
  contentsLabel: 'In this issue',
  caseStudyCta: 'Read the case study',
  toolkitTitle: 'The',
  toolkitAccent: 'toolkit',
  educationLabel: 'Education',
  backTitle: "Let's make the",
  backAccent: 'next one',
  backTitleEnd: 'together.',
  emailCta: 'Email me',
  contactCta: 'Start a project',
  printLabel: 'Printable version',
};

/** The words around the résumé where other pages point to it (home, About). */
export const resumeTeaser = {
  lede: 'ReCreation Studio is led by Jatin Attavania, a UI/UX designer and project lead with four years across product, web and brand. The résumé sets out every role, client and tool, and links each client to its case study.',
};

/*
 * Order, wording and grouping all follow the résumé PDF exactly. This is the
 * author's document — the site renders it, it doesn't edit it.
 */
export const resumeRoles: Role[] = [
  {
    org: 'Epirco Group',
    title: 'UI/UX & Graphic Designer',
    note: 'Design lead on three client engagements; brand, web and video delivery across accounts',
    from: '2022',
    to: '2025',
    engagements: [
      {
        client: 'Krypton Global Real Estate & Immigration',
        place: 'Dubai',
        country: 'UAE',
        slug: 'krypton-global-re',
        detail:
          'Design lead on a full site rebuild for an established firm whose dated presence was costing it credibility with high-value prospects. Directed a small design team over five months and extended the premium visual system into newsletters and campaign imagery.',
      },
      {
        client: 'ASAS Capital',
        place: 'Dubai',
        country: 'UAE',
        slug: 'asas-capital',
        detail:
          "Design lead on the firm's first full website, replacing a single holding page. Ran the design workstream across four to five months and produced the investor-facing system alongside it: presentations, data visualisations and newsletters.",
      },
      {
        client: 'Unicorn Medical Weight Loss & Medi Spa',
        place: 'Las Vegas',
        country: 'USA',
        slug: 'unicorn-medi-spa',
        detail:
          'Led design on a six-month rebuild for a clinic whose prospects hesitated out of unfamiliarity with its treatments. Structured treatment content into tabbed, explanatory sections so visitors understood each procedure before booking.',
      },
    ],
  },
  {
    org: 'Amblitz Design',
    title: 'Designer & Project Manager',
    note: 'Interior design studio',
    from: 'Aug 2025',
    to: 'Present',
    bullets: [
      'Own client relationships end to end, from first brief through to final handover.',
      "Designed and built the studio's website, establishing its digital presence from scratch.",
      "Run the studio's social channels, producing the full content and campaign visual system.",
      "Manage design projects through delivery alongside the studio's interiors work.",
    ],
    engagements: [
      {
        client: 'Amblitz Design',
        place: 'New York',
        country: 'USA',
        slug: 'amblitz-design',
        detail:
          'Designed and built the studio site from nothing — a luxury interiors practice with no digital presence. Led with the work at full bleed, gave the four services equal weight, and set the identity in gold over near-black.',
      },
    ],
  },
  {
    org: 'ReCreation Studio',
    title: 'Freelance UI/UX Designer',
    note: 'Independent UI/UX and web design practice',
    from: '2025',
    to: 'Present',
    /* Verbatim from the résumé. Don't paraphrase these — the wording is the
       author's, not the site's. */
    bullets: [
      "Designing and building the studio's own single-page agency site — custom interactions, particle-driven hero, a modal-based project system and an embedded AI creative consultant. In progress.",
      'Run client work independently across scoping, design and delivery.',
    ],
    engagements: [
      {
        client: 'Not Gone Yet',
        place: 'notgoneyet.au · Australia',
        country: 'Australia',
        slug: 'not-gone-yet',
        detail:
          "Designed and shipped the launch site for an author's memoir on stroke recovery, shaping a single-page narrative that carries a reader from the book's story through to purchase.",
      },
    ],
  },
];

export const resumeSkills = [
  {
    label: 'Design',
    items: [
      'UI/UX',
      'Product & web design',
      'Design systems',
      'Wireframing & prototyping',
      'User research',
    ],
  },
  {
    label: 'Tools',
    items: ['Figma', 'Photoshop', 'Illustrator', 'Premiere Pro', 'After Effects'],
  },
  {
    label: 'Leading',
    items: [
      'Project management',
      'Directing a design team',
      'Client presentation',
      'Delivery ownership',
    ],
  },
];

/**
 * The masthead figures, **counted from the data above** rather than typed in.
 *
 * Deliberate: a hardcoded "5 clients" silently becomes a lie the first time a
 * role is edited, and this site has already had one false claim removed from
 * the about page. The only figure not derivable is the years, which comes from
 * the summary line.
 */
const engagements = resumeRoles.flatMap((role) => role.engagements ?? []);

export const resumeStats = [
  { value: '04', label: 'Years' },
  { value: String(resumeRoles.length).padStart(2, '0'), label: 'Studios' },
  { value: String(engagements.length).padStart(2, '0'), label: 'Named clients' },
  {
    value: String(new Set(engagements.map((item) => item.country)).size).padStart(2, '0'),
    label: 'Countries',
  },
];

export const resumeEducation = {
  school: 'Vivekananda Institute of Professional Studies',
  degree: 'Bachelor of Computer Applications',
  from: '2019',
  to: '2022',
};
