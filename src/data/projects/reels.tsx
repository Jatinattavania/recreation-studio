import type { ReelProject } from '../../types/project';

/**
 * The motion work.
 *
 * Titles, posters and links are all taken from the real Behance projects —
 * nothing here is invented. What's deliberately *absent* is as considered as
 * what's present: no client names, no years, no runtimes, because that data
 * wasn't available and a portfolio that guesses at a client name is worse than
 * one that omits it. `brief` and `credits` are optional on `ReelProject` for
 * exactly this reason; fill them in and the player will render them.
 *
 * Every one is `provider: 'behance'`, and each plays in the window through
 * Adobe's CCV player — the one Behance itself uses — so there's no Behance
 * chrome and nothing to scroll. `player` is that player's id, read off the
 * project page; it can't be derived from the URL. See `lib/behance.ts`.
 *
 * Card shape is measured, not guessed: every project page states its video
 * module's pixel size, so a 0.56 aspect takes `quarter`/`9:16` and a 1.78 takes
 * `half`/`16:9`. The earlier rule — "a Behance title containing 'reel' is
 * vertical" — got ten of eleven right and put Promotional Offer Video, which is
 * vertical and doesn't say so, in a landscape frame.
 */
const BEHANCE = 'https://www.behance.net/gallery';

export const reelProjects: ReelProject[] = [
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'motion-graphic-product-intro',
    cat: 'Motion Graphics · Product',
    title: 'Motion Graphic Product Intro',
    sub: 'Product introduction built in motion graphics',
    bg: 'linear-gradient(135deg,#101014 0%,#241a10 55%,#0d0d0f 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/motion-graphic-product-intro.webp',
    video: {
      provider: 'behance',
      player: 'DaYtSW6t-gs',
      url: `${BEHANCE}/222699565/Motion-Graphic-Product-Intro`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'short-anime-movie',
    typographicPoster: true,
    cat: 'Animation · Short Film',
    title: 'Short Anime Movie',
    sub: 'A short animated film',
    bg: 'linear-gradient(135deg,#0d0f18 0%,#1b2036 55%,#0b0d14 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/short-anime-movie.webp',
    video: {
      provider: 'behance',
      player: 'CJq6qZft3ZE',
      url: `${BEHANCE}/207156941/Short-anime-movie`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'anime-reel',
    typographicPoster: true,
    cat: 'Animation · Reel',
    title: 'Anime Reel',
    sub: 'Edited anime sequence cut as a reel',
    bg: 'linear-gradient(135deg,#120d18 0%,#2a1a33 55%,#0d0a12 100%)',
    thumb: null,
    span: 'quarter',
    ratio: '9:16',
    poster: 'work/reels/anime-reel.webp',
    video: {
      provider: 'behance',
      player: 'CcKBRzSpeXz',
      url: `${BEHANCE}/207154865/Anime-reel`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'logo-animation',
    cat: 'Motion · Logo Animation',
    title: 'Logo Animation',
    sub: 'An animated identity sting',
    bg: 'linear-gradient(135deg,#0b0d16 0%,#141c33 55%,#0a0c14 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/logo-animation.webp',
    video: {
      provider: 'behance',
      player: 'KATNeEm_7xm',
      url: `${BEHANCE}/207153307/Logo-animation`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'promotional-offer-video',
    cat: 'Motion · Promotional',
    title: 'Promotional Offer Video',
    sub: 'A promotional offer, cut for social',
    bg: 'linear-gradient(135deg,#150f0a 0%,#33200f 55%,#100c08 100%)',
    thumb: null,
    span: 'quarter',
    ratio: '9:16',
    poster: 'work/reels/promotional-offer-video.webp',
    posterVertical: { src: 'work/reels/promotional-offer-video-reel.webp', w: 431, h: 758 },
    video: {
      provider: 'behance',
      player: 'BHJ9Poavv65',
      url: `${BEHANCE}/206792107/Promotional-Offer-video`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'product-introduction-video',
    cat: 'Motion · Product',
    title: 'Product Introduction Video',
    sub: 'Landscape product introduction',
    bg: 'linear-gradient(135deg,#0d1014 0%,#182430 55%,#0b0e12 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/product-introduction-video.webp',
    video: {
      provider: 'behance',
      player: 'HnzrnMTrKXY',
      url: `${BEHANCE}/206715093/Product-Introduction-video`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'product-introduction-reel',
    cat: 'Motion · Vertical Reel',
    title: 'Product Introduction Reel',
    sub: 'The same product, cut vertical',
    bg: 'linear-gradient(135deg,#0a0d1a 0%,#111e42 55%,#080a14 100%)',
    thumb: null,
    span: 'quarter',
    ratio: '9:16',
    poster: 'work/reels/product-introduction-reel.webp',
    posterVertical: { src: 'work/reels/product-introduction-reel-vertical.webp', w: 430, h: 741 },
    video: {
      provider: 'behance',
      player: 'EFEMD6UUfm9',
      url: `${BEHANCE}/206713883/Product-Introduction-reel`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'protein-product-intro',
    cat: 'Motion · Product',
    title: 'Protein Product Intro',
    sub: 'Intro product video for a protein company',
    bg: 'linear-gradient(135deg,#120f0a 0%,#2e2312 55%,#0e0b07 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/protein-product-intro.webp',
    video: {
      provider: 'behance',
      player: 'JRnIdh_bW5A',
      url: `${BEHANCE}/206249613/Creating-and-Intro-product-video-for-protein-company`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'beauty-of-nature',
    cat: 'Film · Edit',
    title: 'Showing the Beauty of Nature',
    sub: 'A nature edit',
    bg: 'linear-gradient(135deg,#0a1210 0%,#123026 55%,#080f0c 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/beauty-of-nature.webp',
    video: {
      provider: 'behance',
      player: '3CGjZIFv9i-',
      url: `${BEHANCE}/206249375/Showing-the-beauty-of-nature`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'fitness-education-youtube-ad',
    cat: 'Advertising · YouTube',
    title: 'YouTube Ad — Fitness Education',
    sub: 'A YouTube advert for a fitness education brand',
    bg: 'linear-gradient(135deg,#0a0f1c 0%,#12306b 55%,#080b14 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/fitness-education-youtube-ad.webp',
    video: {
      provider: 'behance',
      player: 'VF3gHzS9aej',
      url: `${BEHANCE}/206242033/Youtube-Ad-for-fitness-Education`,
    },
  },
  {
    kind: 'reel',
    discipline: 'video',
    slug: 'beauty-of-anime',
    typographicPoster: true,
    cat: 'Animation · Edit',
    title: 'Showcasing the Beauty of Anime',
    sub: 'An anime edit',
    bg: 'linear-gradient(135deg,#120a16 0%,#2c1338 55%,#0d0812 100%)',
    thumb: null,
    span: 'half',
    ratio: '16:9',
    poster: 'work/reels/beauty-of-anime.webp',
    video: {
      provider: 'behance',
      player: 'NSYUAaSEPMU',
      url: `${BEHANCE}/206248557/Show-casing-beauty-of-anime`,
    },
  },
];
