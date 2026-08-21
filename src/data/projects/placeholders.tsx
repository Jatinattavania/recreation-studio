/*
 * ============================================================================
 * PLACEHOLDER PROJECTS — NOT REAL CLIENT WORK.
 *
 * These exist so the multi-discipline grid can be seen working before the real
 * graphic and video projects are added: they fill the 4:5, 16:9 and 9:16 card
 * shapes and switch on the Graphic Design and Video filter pills.
 *
 * To remove them, set SHOW_PLACEHOLDERS to false in ./index.ts — or delete
 * this file, `src/works/placeholderThumbs.tsx` and `public/work/placeholder/`.
 *
 * Every one carries "Placeholder" in its subtitle on purpose. The brands are
 * invented, the artwork is abstract, and the videos point at Blender's
 * Creative Commons "Big Buck Bunny" so nothing here can be mistaken for
 * shipped work.
 * ============================================================================
 */
import { ThumbFilm, ThumbPoster, ThumbReel } from '../../works/placeholderThumbs';
import type { Project } from '../../types/project';

const AURORA = { ground: '#2a0a1c', accent: '#ff26b8', ink: '#f6eaf1' };
const MERIDIAN = { ground: '#101c0b', accent: '#8fd694', ink: '#eef6ec' };
const TYPESET = { ground: '#1e1307', accent: '#f68a1e', ink: '#f7efe4' };
const FILM = { ground: '#061428', accent: '#2e7bff', ink: '#e8f0ff' };
const REEL = { ground: '#241033', accent: '#b06cff', ink: '#f2e9ff' };

/** Blender's CC-BY short — a recognisable stand-in, never passed off as ours. */
const DEMO_VIDEO = { provider: 'youtube', id: 'aqz-KE-bpKQ' } as const;

const plates = (name: string, count = 6) =>
  Array.from({ length: count }, (_, i) => ({
    src: `work/placeholder/${name}/${i + 1}.svg`,
    alt: `${name} placeholder plate ${i + 1}`,
    w: 1200,
    h: 1500,
  }));

export const placeholderProjects: Project[] = [
  // ---------------------------------------------------------------- video 16:9
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'placeholder-brand-film',
    cat: 'Brand Film · Editing · Colour',
    title: 'Aurora Coffee — Brand Film',
    sub: 'Placeholder · Edit · Grade · Sound mix',
    bg: 'linear-gradient(140deg,#061428 0%,#0d2549 55%,#040d1c 100%)',
    thumb: <ThumbFilm palette={FILM} />,
    span: 'half',
    ratio: '16:9',
    video: { ...DEMO_VIDEO, duration: '2:14' },
    poster: 'work/placeholder/aurora/1.svg',
    credits: ['Editor', 'Colour'],
    brief: { client: 'Placeholder client', ranOn: 'YouTube · LinkedIn', year: 2025 },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'placeholder-explainer',
    cat: 'Explainer · Motion Graphics',
    title: 'Meridian — Launch Explainer',
    sub: 'Placeholder · After Effects · Storyboard to final',
    bg: 'linear-gradient(140deg,#0b1226 0%,#182a4c 55%,#070d19 100%)',
    thumb: <ThumbFilm palette={{ ...FILM, accent: '#5fa8ff' }} />,
    span: 'half',
    ratio: '16:9',
    video: { ...DEMO_VIDEO, duration: '0:48' },
    poster: 'work/placeholder/meridian/1.svg',
    credits: ['Motion', 'Edit'],
    brief: { client: 'Placeholder client', ranOn: 'Website · YouTube', year: 2025 },
  },

  // ----------------------------------------------------------------- graphic 4:5
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'placeholder-identity',
    cat: 'Brand Identity · Logo System',
    title: 'Aurora Coffee — Identity',
    sub: 'Placeholder · Logomark · Type · Guidelines',
    bg: 'linear-gradient(160deg,#2d0a1e 0%,#571238 50%,#19040f 100%)',
    thumb: <ThumbPoster palette={AURORA} mark="A" />,
    span: 'third',
    ratio: '4:5',
    brief: {
      client: 'Placeholder client',
      deliverable: 'Identity system',
      tools: ['Illustrator', 'Figma'],
      year: 2025,
    },
    images: plates('aurora'),
  },
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'placeholder-packaging',
    cat: 'Packaging · Print',
    title: 'Meridian — Packaging',
    sub: 'Placeholder · Carton · Label · Dieline',
    bg: 'linear-gradient(160deg,#101c0b 0%,#263b1c 50%,#0a1206 100%)',
    thumb: <ThumbPoster palette={MERIDIAN} mark="M" />,
    span: 'third',
    ratio: '4:5',
    brief: {
      client: 'Placeholder client',
      deliverable: 'Packaging system',
      tools: ['Illustrator', 'Photoshop'],
      year: 2024,
    },
    images: plates('meridian'),
  },
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'placeholder-posters',
    cat: 'Poster Series · Typography',
    title: 'Typeset — Poster Series',
    sub: 'Placeholder · Six-poster set · Print',
    bg: 'linear-gradient(160deg,#1e1307 0%,#402a11 50%,#130b03 100%)',
    thumb: <ThumbPoster palette={TYPESET} mark="T" />,
    span: 'third',
    ratio: '4:5',
    brief: {
      client: 'Placeholder client',
      deliverable: 'Poster series',
      tools: ['InDesign'],
      year: 2024,
    },
    images: plates('typeset'),
  },

  // ------------------------------------------------------------------ reels 9:16
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'placeholder-reel-a',
    cat: 'Social Reel',
    title: 'Aurora — Treatment Reel',
    sub: 'Placeholder · Instagram · Vertical',
    bg: 'linear-gradient(180deg,#261133 0%,#451d59 55%,#150a1d 100%)',
    thumb: <ThumbReel palette={REEL} />,
    span: 'quarter',
    ratio: '9:16',
    video: { ...DEMO_VIDEO, duration: '0:22' },
    poster: 'work/placeholder/aurora/4.svg',
    credits: ['Editor'],
    brief: { client: 'Placeholder client', ranOn: 'Instagram Reels', year: 2025 },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'placeholder-reel-b',
    cat: 'Social Reel',
    title: 'Meridian — Product Tour',
    sub: 'Placeholder · Instagram · Vertical',
    bg: 'linear-gradient(180deg,#0c2733 0%,#12475b 55%,#06161d 100%)',
    thumb: <ThumbReel palette={{ ground: '#0c2733', accent: '#3fc4d6', ink: '#e6f7fa' }} />,
    span: 'quarter',
    ratio: '9:16',
    video: { ...DEMO_VIDEO, duration: '0:15' },
    poster: 'work/placeholder/meridian/4.svg',
    credits: ['Editor', 'Sound'],
    brief: { client: 'Placeholder client', ranOn: 'Instagram Reels', year: 2025 },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'placeholder-reel-c',
    cat: 'Social Reel',
    title: 'Typeset — Launch Teaser',
    sub: 'Placeholder · Reels · Vertical',
    bg: 'linear-gradient(180deg,#341b07 0%,#5c310c 55%,#1d0f04 100%)',
    thumb: <ThumbReel palette={{ ground: '#341b07', accent: '#ffa53d', ink: '#fdf0e2' }} />,
    span: 'quarter',
    ratio: '9:16',
    video: { ...DEMO_VIDEO, duration: '0:30' },
    poster: 'work/placeholder/typeset/4.svg',
    credits: ['Editor'],
    brief: { client: 'Placeholder client', ranOn: 'Instagram Reels', year: 2024 },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'placeholder-reel-d',
    cat: 'Social Reel',
    title: 'Aurora — Campaign Cut',
    sub: 'Placeholder · LinkedIn · Vertical',
    bg: 'linear-gradient(180deg,#111a2c 0%,#20304f 55%,#080d16 100%)',
    thumb: <ThumbReel palette={{ ground: '#111a2c', accent: '#7aa7ff', ink: '#eaf0ff' }} />,
    span: 'quarter',
    ratio: '9:16',
    video: { ...DEMO_VIDEO, duration: '0:18' },
    poster: 'work/placeholder/aurora/6.svg',
    credits: ['Editor', 'Colour'],
    brief: { client: 'Placeholder client', ranOn: 'LinkedIn', year: 2025 },
  },
];
