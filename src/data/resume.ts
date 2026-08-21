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
  links: [
    { label: 'jatinattavania@gmail.com', href: 'mailto:jatinattavania@gmail.com' },
    { label: 'linkedin.com/in/jatinattavania', href: 'https://linkedin.com/in/jatinattavania' },
    { label: 'behance.net/jatinattavania1', href: 'https://behance.net/jatinattavania1' },
  ],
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
