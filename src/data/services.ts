/**
 * The shape of the thing we actually hand over. Same idea as the works grid's
 * `ratio` — a poster is not a widescreen frame — and the same set the hero's
 * artboards already draw, so the studio speaks one language about format.
 */
export type Deliverable = 'poster' | 'browser' | 'phone' | 'film' | 'reel';

export type Service = {
  icon: string;
  /** What the stage shows while this service is up. */
  format: Deliverable;
  /** The claim, in one line, for display type. */
  line: string;
  /** Accent token for the index, rules and hover border. */
  accent: string;
  /** The same hue at glow strength, for the pointer-tracked light. */
  glow: string;
  /** …and at wash strength, for the icon tile. */
  tint: string;
  name: string;
  desc: string;
  tags: string[];
  /**
   * Columns out of 12. The grid is deliberately uneven — six equal boxes is
   * exactly what this section used to look like. Rows must still total 12:
   * today 7+5, 5+7, 6+6. Adding a service means re-balancing a row, not
   * appending to a rigid 3-up.
   */
  span: 5 | 6 | 7;
};

export const services: Service[] = [
  {
    icon: '🎨',
    format: 'poster',
    line: 'A mark they can’t mistake for anyone else.',
    accent: 'var(--orange)',
    glow: 'rgba(246,138,30,0.20)',
    tint: 'rgba(246,138,30,0.10)',
    name: 'Brand Identity',
    desc: 'Logo systems, visual identity, brand guidelines, and messaging architecture — everything a brand needs to be unmistakable.',
    tags: ['Logo Design', 'Brand Guide', 'Typography', 'Color Systems'],
    span: 7,
  },
  {
    icon: '🖥️',
    format: 'browser',
    line: 'Built from scratch. Loads fast. Looks like nobody else.',
    accent: 'var(--pink)',
    glow: 'rgba(255,38,184,0.20)',
    tint: 'rgba(255,38,184,0.10)',
    name: 'Web Design & Dev',
    desc: 'Custom websites built from scratch with Next.js, React, and modern animation — fast, accessible, and visually exceptional.',
    tags: ['Next.js', 'React', 'Three.js', 'GSAP'],
    span: 5,
  },
  {
    icon: '📱',
    format: 'phone',
    line: 'Interfaces designed around what people actually do.',
    accent: 'var(--purple)',
    glow: 'rgba(122,60,255,0.20)',
    tint: 'rgba(122,60,255,0.10)',
    name: 'UI/UX Design',
    desc: 'Product interfaces designed around real user behavior — wireframes, prototypes, and design systems that work beautifully.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
    span: 5,
  },
  {
    icon: '🎬',
    format: 'film',
    line: 'Say it in six seconds. Be remembered for six years.',
    accent: 'var(--blue)',
    glow: 'rgba(46,123,255,0.20)',
    tint: 'rgba(46,123,255,0.10)',
    name: 'Motion & Video',
    desc: 'Brand films, animated logos, explainers, and social reels that communicate your message in seconds and stay memorable for years.',
    tags: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
    span: 7,
  },
  {
    icon: '📦',
    format: 'poster',
    line: 'The one touchpoint they hold in their hands.',
    accent: 'var(--yellow)',
    glow: 'rgba(255,193,7,0.18)',
    tint: 'rgba(255,193,7,0.10)',
    name: 'Packaging & Print',
    desc: 'Physical brand touchpoints — packaging, stationery, signage, and collateral — designed to create impact at first sight.',
    tags: ['Packaging', 'Stationery', 'Signage'],
    span: 6,
  },
  {
    icon: '📣',
    format: 'reel',
    line: 'Made to be stopped on, not scrolled past.',
    accent: 'var(--pink)',
    glow: 'rgba(255,38,184,0.18)',
    tint: 'rgba(255,38,184,0.09)',
    name: 'Social Media Creative',
    desc: 'Platform-specific creative strategy, post design, reels, and campaigns that grow audiences and convert followers into customers.',
    tags: ['Instagram', 'LinkedIn', 'Campaigns'],
    span: 6,
  },
];
