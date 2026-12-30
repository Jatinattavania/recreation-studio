import {
  AmbArchitecture,
  AmbFlow,
  AmbHomeScreen,
  AmbPortfolioScreen,
  AmbProofScreen,
  AmbServicesScreen,
  AmbWireframes,
} from '../../case-study/art/amblitz';
import type { Report } from '../../types/report';

/**
 * Amblitz Design, as a lookbook.
 *
 * Black, gold, and as little type as the page can get away with — the idiom of
 * an interiors folio, where the room is the argument and the caption is a
 * courtesy. Its signature block is the tabbed viewer: a lookbook is something
 * you flip, not something you scroll.
 *
 * **This is the one case study with no photography of the live site.** The
 * studio site was built from nothing and never captured for this, so its
 * screens are still the inline-SVG artwork — which is why `tabs` and `figure`
 * take a node. Swap in real captures and nothing else here changes.
 */
export const amblitzReport: Report = {
  slug: 'amblitz-design',
  theme: 'lookbook',
  label: 'Amblitz Design Case study',
  client: 'Amblitz Design',
  title: 'Taste is the product, and it is judged in three seconds',
  tagline: 'Luxury interior design — New York',
  role: 'Design & Front-end Build',
  accent: '#C9A227',
  accentInk: '#E0BB4E',
  meta: [
    { k: 'Role', v: 'Design & front-end build' },
    { k: 'Sector', v: 'Luxury interiors' },
    { k: 'Location', v: 'New York' },
    { k: 'Brief', v: 'No prior digital presence' },
  ],
  chips: ['Interior Design', 'Studio Identity', 'Portfolio Site', 'Editorial Layout', 'Responsive Design'],
  /* No `hero`: the studio site was never captured, and another client's
     screenshot standing in for it would be a lie about whose work it is. The
     masthead falls back to a plain ground. */
  nav: [
    { id: 'challenge', label: 'Challenge' },
    { id: 'research', label: 'Research' },
    { id: 'audience', label: 'Audience' },
    { id: 'strategy', label: 'Strategy' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'design', label: 'Design' },
    { id: 'system', label: 'Design system' },
    { id: 'outcome', label: 'Outcome' },
  ],

  blocks: [
    { kind: 'ticker', items: ['Turnkey projects', 'Bespoke furniture', 'Consultancy', 'Styling', 'New York', 'Playfair Display over Lato'] },

    {
      kind: 'prose',
      id: 'challenge',
      title: 'A studio with no digital presence at all',
      body: [
        'Amblitz Design is a luxury interior studio in New York working across residential and commercial spaces — turnkey projects, bespoke furniture, consultancy and styling.',
        'The studio had no digital presence at all. In interiors, taste is the product, and taste is judged in the first three seconds of looking at a room — so the site had to lead with the work at full bleed and let everything else follow behind it.',
      ],
      aside: [
        { k: 'Services', v: 'Turnkey · Furniture · Consultancy · Styling' },
        { k: 'Clients', v: 'Homeowners and developers' },
        { k: 'Type', v: 'Studio portfolio' },
        { k: 'Faces', v: 'Playfair Display over Lato' },
      ],
    },

    {
      kind: 'pull',
      id: 'research',
      text: 'Nobody commissions an interior designer from a paragraph. They look at rooms, decide whether the taste matches their own, and only then read anything. A studio site that opens with an About section has already lost the visitor it was written for.',
      cite: 'Positioning · how interiors clients actually choose a studio',
    },

    {
      kind: 'cards',
      id: 'audience',
      title: 'Two clients, one standard',
      cards: [
        {
          title: 'Homeowners',
          sub: 'With a house to finish',
          body: 'Choosing on taste, and looking for a studio whose rooms already look like the ones in their head.',
        },
        {
          title: 'Developers',
          sub: 'Fitting out at scale',
          body: 'Choosing on consistency and delivery, but arriving through the same door and judging on the same first three seconds.',
        },
      ],
    },

    {
      kind: 'steps',
      id: 'strategy',
      title: 'Built to look expensive without saying so',
      steps: [
        { title: 'Set the identity first', body: 'Gold on near-black, warm neutrals, generous air — an identity built from scratch because there was nothing to inherit.' },
        { title: 'Led with a room, not a proposition', body: 'The hero is one full-bleed space with a dual call to action. The first three seconds are spent on the work.' },
        { title: 'Put the portfolio above the fold', body: 'Before any explanation of who the studio is or what it charges.' },
        { title: 'Gave four services equal weight', body: 'Turnkey, furniture, consultancy and styling, none of them subordinate to another.' },
        { title: 'Chose a serif that suits the bracket', body: 'Playfair Display over Lato — the type does as much positioning work as the palette.' },
        { title: 'Wired an Instagram feed', body: 'So the site stays current between projects without anyone touching the code.' },
      ],
    },

    {
      kind: 'figure',
      id: 'architecture',
      title: 'Where everything sits',
      caption: 'The information architecture — one route to the work, one to the studio, one to the enquiry.',
      node: <AmbArchitecture />,
    },

    {
      kind: 'figure',
      title: 'And how a visitor moves through it',
      caption: 'The path from a full-bleed room to an enquiry, with the portfolio doing the persuading throughout.',
      node: <AmbFlow />,
    },

    {
      kind: 'figure',
      title: 'Proven at low fidelity first',
      caption: 'The full-bleed hero and the portfolio-first order were settled in wireframe, before a single room was placed.',
      node: <AmbWireframes />,
    },

    {
      kind: 'tabs',
      id: 'design',
      title: 'Flip it, the way a folio is flipped',
      tabs: [
        {
          label: 'Home',
          caption: 'A single full-bleed room above the fold with a dual call to action — view the work, or get in touch. Nothing explains itself before the room has been seen.',
          node: <AmbHomeScreen />,
        },
        {
          label: 'Portfolio',
          caption: 'The work placed before any explanation, at full width. In this category the portfolio is not a section of the site — it is the site.',
          node: <AmbPortfolioScreen />,
        },
        {
          label: 'Services',
          caption: 'Four services stated plainly and at equal weight: turnkey projects, bespoke furniture, consultancy, styling. No packages, no tiers.',
          node: <AmbServicesScreen />,
        },
        {
          label: 'Proof',
          caption: 'A statistics band and client testimonials carrying the proof, placed after the taste question has already been answered.',
          node: <AmbProofScreen />,
        },
      ],
    },

    {
      kind: 'palette',
      id: 'system',
      title: 'Gold on near-black, and warm neutrals between',
      note: 'One accent, used sparingly enough that it still reads as an accent.',
      ramp: [
        { hex: '#0a0a0a', step: '900' },
        { hex: '#161616', step: '800' },
        { hex: '#2a2a2a', step: '700' },
        { hex: '#4a4a4a', step: '600' },
        { hex: '#6f6f6f', step: '500' },
        { hex: '#9a9a9a', step: '400' },
        { hex: '#c4c4c4', step: '300' },
        { hex: '#e4e0d8', step: '200' },
        { hex: '#f3f0e9', step: '100' },
        { hex: '#ffffff', step: '50' },
      ],
      semantic: [
        { hex: '#AA8901', name: 'Amblitz gold' },
        { hex: '#6E5800', name: 'Gold, deepened' },
        { hex: '#0A0A0A', name: 'Studio black' },
      ],
    },

    {
      kind: 'features',
      id: 'outcome',
      title: 'What the build actually does',
      cards: [
        {
          eye: 'Visual Strategy',
          title: "The room does the talking",
          desc: "The hero is a single interior at full bleed with the type sitting over it. Nobody hires an interior designer from a paragraph — they decide whether they would want to live in the room, and everything else is read afterwards.",
          wide: true,
        },
        {
          eye: 'Portfolio',
          title: "Work above the fold",
          desc: "Three featured projects are visible before the first scroll, with the full grid and its filters one click away.",
        },
        {
          eye: 'Services',
          title: "Four offers, equal weight",
          desc: "Turnkey, bespoke furniture, consultancy and styling are given identical cards, so the studio reads as full-service rather than as one product with add-ons.",
        },
        {
          eye: 'Trust',
          title: "Proof before the ask",
          desc: "A statistics band and three client testimonials answer “have they done this before, and did it go well?” — the two questions standing between a visitor and an enquiry.",
          wide: true,
        },
        {
          eye: 'Typography',
          title: "A serif that suits the bracket",
          desc: "Playfair Display over Lato. The contrast in the serif is what puts the studio in the right price bracket before a number is mentioned.",
        },
        {
          eye: 'Currency',
          title: "An Instagram feed, so it stays alive",
          desc: "The site keeps moving between projects without anyone editing a page.",
        },
      ],
    },

    {
      kind: 'metrics',
      title: 'What shipped',
      metrics: [
        { v: '01', l: 'Studio presence, built from nothing' },
        { v: '04', l: 'Services, stated at equal weight' },
        { v: '00', l: 'Templates adapted' },
        { v: '03s', l: 'The window the whole design is built for' },
      ],
    },

    {
      kind: 'delivered',
      title: 'Delivered',
      items: [
        { label: 'Website', sub: 'Design and front-end build' },
        { label: 'Identity', sub: 'Gold on near-black' },
        { label: 'Portfolio', sub: 'Full-bleed, above the fold' },
        { label: 'Services', sub: 'Four, equal weight' },
        { label: 'Proof', sub: 'Stats and testimonials' },
        { label: 'Instagram', sub: 'Live feed' },
      ],
    },
  ],
};
