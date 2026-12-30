import type { GalleryProject } from '../../types/project';

/**
 * The graphic-design work.
 *
 * Every client name here was read off the artwork itself — the Samoa IBFC
 * lockup, the DFSA line under ASAS Capital's mark, the Realtrium and Domus
 * wordmarks — so none of it is guessed. What isn't on the artwork isn't here:
 * no years, no tool lists, because `brief` renders only the rows it's given and
 * a portfolio that invents a date is worse than one that omits it.
 *
 * The boards are held locally in `public/work/<slug>/` rather than linked. They
 * had to be: Behance renders its project pages client-side, so nothing but the
 * cover is reachable from the embed endpoint — the full gallery page is where
 * the module list is actually served. Framing the live Behance project was
 * tried first and thrown out; it scaled a single board to the window width and
 * pinned Behance's footer across it.
 *
 * Each board carries a strip-sized `thumb` beside it. The presentation alone is
 * 24 boards, and a rail that pulled the full copy of each would spend megabytes
 * on images drawn 90px wide.
 *
 * Card shape follows the medium, and all four of these are landscape: a bi-fold
 * spread, a 16:9 deck, and two horizontal lockups. Forcing any of them into a
 * 4:5 plate would letterbox the work rather than present it.
 */
const BEHANCE = 'https://www.behance.net/gallery';

export const graphicProjects: GalleryProject[] = [
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'brochure-design',
    cat: 'Brochure · Print',
    title: 'Samoa IBFC — Brochure',
    sub: 'Bi-fold brochure for the Samoa International Business Finance Centre',
    // The centre's own navy and red, off the cover.
    bg: 'linear-gradient(140deg,#0e1a44 0%,#22346f 52%,#5c1220 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/brochure-design/cover.webp',
    brief: {
      deliverable: 'Bi-fold brochure',
      client: 'Samoa International Business Finance Centre',
    },
    source: `${BEHANCE}/207787793/Brochure-Design`,
    images: [
      {
        src: 'work/brochure-design/01.webp',
        thumb: 'work/brochure-design/01-thumb.webp',
        alt: 'Samoa IBFC brochure — board 1 of 10',
        w: 1400,
        h: 996,
      },
      {
        src: 'work/brochure-design/02.webp',
        thumb: 'work/brochure-design/02-thumb.webp',
        alt: 'Samoa IBFC brochure — board 2 of 10',
        w: 1400,
        h: 981,
      },
      {
        src: 'work/brochure-design/03.webp',
        thumb: 'work/brochure-design/03-thumb.webp',
        alt: 'Samoa IBFC brochure — board 3 of 10',
        w: 1400,
        h: 988,
      },
      {
        src: 'work/brochure-design/04.webp',
        thumb: 'work/brochure-design/04-thumb.webp',
        alt: 'Samoa IBFC brochure — board 4 of 10',
        w: 1400,
        h: 988,
      },
      {
        src: 'work/brochure-design/05.webp',
        thumb: 'work/brochure-design/05-thumb.webp',
        alt: 'Samoa IBFC brochure — board 5 of 10',
        w: 1400,
        h: 991,
      },
      {
        src: 'work/brochure-design/06.webp',
        thumb: 'work/brochure-design/06-thumb.webp',
        alt: 'Samoa IBFC brochure — board 6 of 10',
        w: 1400,
        h: 985,
      },
      {
        src: 'work/brochure-design/07.webp',
        thumb: 'work/brochure-design/07-thumb.webp',
        alt: 'Samoa IBFC brochure — board 7 of 10',
        w: 1400,
        h: 986,
      },
      {
        src: 'work/brochure-design/08.webp',
        thumb: 'work/brochure-design/08-thumb.webp',
        alt: 'Samoa IBFC brochure — board 8 of 10',
        w: 1400,
        h: 988,
      },
      {
        src: 'work/brochure-design/09.webp',
        thumb: 'work/brochure-design/09-thumb.webp',
        alt: 'Samoa IBFC brochure — board 9 of 10',
        w: 1400,
        h: 987,
      },
      {
        src: 'work/brochure-design/10.webp',
        thumb: 'work/brochure-design/10-thumb.webp',
        alt: 'Samoa IBFC brochure — board 10 of 10',
        w: 1400,
        h: 983,
      },
    ],
  },
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'presentation-design',
    cat: 'Presentation · Deck',
    title: 'Office Square — Presentation',
    sub: 'Investment deck for Office Square Business Centres, ASAS Capital',
    // Charcoal and warm stone, from the deck's own photography.
    bg: 'linear-gradient(140deg,#1a1a1d 0%,#3a352f 55%,#0d0d0f 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/presentation-design/cover.webp',
    brief: {
      deliverable: 'Investment presentation',
      client: 'ASAS Capital · Office Square Business Centres',
    },
    source: `${BEHANCE}/207786507/Presentation-Design`,
    images: [
      {
        src: 'work/presentation-design/01.webp',
        thumb: 'work/presentation-design/01-thumb.webp',
        alt: 'Office Square investment deck — board 1 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/02.webp',
        thumb: 'work/presentation-design/02-thumb.webp',
        alt: 'Office Square investment deck — board 2 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/03.webp',
        thumb: 'work/presentation-design/03-thumb.webp',
        alt: 'Office Square investment deck — board 3 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/04.webp',
        thumb: 'work/presentation-design/04-thumb.webp',
        alt: 'Office Square investment deck — board 4 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/05.webp',
        thumb: 'work/presentation-design/05-thumb.webp',
        alt: 'Office Square investment deck — board 5 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/06.webp',
        thumb: 'work/presentation-design/06-thumb.webp',
        alt: 'Office Square investment deck — board 6 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/07.webp',
        thumb: 'work/presentation-design/07-thumb.webp',
        alt: 'Office Square investment deck — board 7 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/08.webp',
        thumb: 'work/presentation-design/08-thumb.webp',
        alt: 'Office Square investment deck — board 8 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/09.webp',
        thumb: 'work/presentation-design/09-thumb.webp',
        alt: 'Office Square investment deck — board 9 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/10.webp',
        thumb: 'work/presentation-design/10-thumb.webp',
        alt: 'Office Square investment deck — board 10 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/11.webp',
        thumb: 'work/presentation-design/11-thumb.webp',
        alt: 'Office Square investment deck — board 11 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/12.webp',
        thumb: 'work/presentation-design/12-thumb.webp',
        alt: 'Office Square investment deck — board 12 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/13.webp',
        thumb: 'work/presentation-design/13-thumb.webp',
        alt: 'Office Square investment deck — board 13 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/14.webp',
        thumb: 'work/presentation-design/14-thumb.webp',
        alt: 'Office Square investment deck — board 14 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/15.webp',
        thumb: 'work/presentation-design/15-thumb.webp',
        alt: 'Office Square investment deck — board 15 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/16.webp',
        thumb: 'work/presentation-design/16-thumb.webp',
        alt: 'Office Square investment deck — board 16 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/17.webp',
        thumb: 'work/presentation-design/17-thumb.webp',
        alt: 'Office Square investment deck — board 17 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/18.webp',
        thumb: 'work/presentation-design/18-thumb.webp',
        alt: 'Office Square investment deck — board 18 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/19.webp',
        thumb: 'work/presentation-design/19-thumb.webp',
        alt: 'Office Square investment deck — board 19 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/20.webp',
        thumb: 'work/presentation-design/20-thumb.webp',
        alt: 'Office Square investment deck — board 20 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/21.webp',
        thumb: 'work/presentation-design/21-thumb.webp',
        alt: 'Office Square investment deck — board 21 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/22.webp',
        thumb: 'work/presentation-design/22-thumb.webp',
        alt: 'Office Square investment deck — board 22 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/23.webp',
        thumb: 'work/presentation-design/23-thumb.webp',
        alt: 'Office Square investment deck — board 23 of 24',
        w: 1400,
        h: 788,
      },
      {
        src: 'work/presentation-design/24.webp',
        thumb: 'work/presentation-design/24-thumb.webp',
        alt: 'Office Square investment deck — board 24 of 24',
        w: 1400,
        h: 788,
      },
    ],
  },
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'logo-design',
    cat: 'Logo · Identity',
    title: 'Realtrium — Logo',
    sub: 'Logo and lockup for Maha Habayeh, Realtrium',
    // The mark's own navy script over its orange roofline.
    bg: 'linear-gradient(140deg,#121c46 0%,#26356e 50%,#8a4a0c 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/logo-design/cover.webp',
    brief: {
      deliverable: 'Logo and lockup',
      client: 'Maha Habayeh — Realtrium',
    },
    source: `${BEHANCE}/206168491/Logo-Design`,
    images: [
      {
        src: 'work/logo-design/01.webp',
        thumb: 'work/logo-design/01-thumb.webp',
        alt: 'Realtrium logo — board 1 of 3',
        w: 1000,
        h: 1000,
      },
      {
        src: 'work/logo-design/02.webp',
        thumb: 'work/logo-design/02-thumb.webp',
        alt: 'Realtrium logo — board 2 of 3',
        w: 1400,
        h: 1400,
      },
      {
        src: 'work/logo-design/03.webp',
        thumb: 'work/logo-design/03-thumb.webp',
        alt: 'Realtrium logo — board 3 of 3',
        w: 1400,
        h: 608,
      },
    ],
  },
  {
    kind: 'gallery',
    discipline: 'graphic',
    slug: 'monogram-designs',
    cat: 'Monogram · Identity',
    title: 'Domus Realty — Monogram',
    sub: 'Monogram mark for Domus Realty Partners',
    // The mark is drawn in line black on white; the card keeps it graphite.
    bg: 'linear-gradient(140deg,#141417 0%,#2e2e33 55%,#0a0a0c 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/monogram-designs/cover.webp',
    brief: {
      deliverable: 'Monogram mark',
      client: 'Domus Realty Partners',
    },
    source: `${BEHANCE}/206241145/Monogram-Designs`,
    images: [
      {
        src: 'work/monogram-designs/01.webp',
        thumb: 'work/monogram-designs/01-thumb.webp',
        alt: 'Domus Realty monogram — board 1 of 2',
        w: 1400,
        h: 902,
      },
      {
        src: 'work/monogram-designs/02.webp',
        thumb: 'work/monogram-designs/02-thumb.webp',
        alt: 'Domus Realty monogram — board 2 of 2',
        w: 1400,
        h: 1400,
      },
    ],
  },
];
