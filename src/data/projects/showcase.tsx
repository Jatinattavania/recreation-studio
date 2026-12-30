import type { CaseStudyProject } from '../../types/project';

/**
 * The six real client websites. Each card opens its full case study at
 * /projects/:slug — the slugs must match the studies in `src/data/studies`
 * (or, for Amblitz, the report in `src/data/reports`).
 * Card gradients are pulled from each client's own palette, so the card and the
 * case study it opens read as the same brand.
 * `phone` is the same site on a phone; the card sets it beside the desktop
 * screenshot. Amblitz has no screenshots yet, so its card shows a drawing.
 */
export const showcaseProjects: CaseStudyProject[] = [
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'unicorn-medi-spa',
    cat: 'UI Design · Healthcare · Web',
    title: 'Unicorn Medi Spa',
    before: 'Twenty treatments, no way in.',
    sub: 'Medical Weight Loss & Aesthetics · Las Vegas · unicornmedispa.com',
    bg: 'linear-gradient(135deg,#120a0e 0%,#2a1620 40%,#0a0507 100%)',
    ground: '#EA8BBA',
    cover: { src: 'work/case-studies/unicorn-medi-spa/d01.webp', w: 1600, h: 834, alt: 'The Unicorn Medi Spa homepage' },
    phone: { src: 'work/case-studies/unicorn-medi-spa/m01.webp', w: 219, h: 478, alt: 'The Unicorn Medi Spa homepage on a phone' },
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'asas-capital',
    cat: 'Web Design · Finance · Investment Advisory',
    title: 'ASAS Capital',
    before: 'Sixteen years of standing, none of it on the screen.',
    sub: 'Wealth Management · Dubai, UAE · asascapital.com',
    bg: 'linear-gradient(135deg,#0A1219 0%,#243645 55%,#0A1219 100%)',
    ground: '#243645',
    cover: { src: 'work/case-studies/asas-capital/s-hero.webp', w: 1600, h: 980, alt: 'The ASAS Capital homepage' },
    phone: { src: 'work/case-studies/asas-capital/sm-hero.webp', w: 560, h: 1200, alt: 'The ASAS Capital homepage on a phone' },
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'krypton-global-re',
    cat: 'Web Design · Real Estate · Immigration Advisory',
    title: 'Krypton Global RE',
    before: 'One decision, sold as two.',
    sub: 'International Real Estate & Citizenship Solutions · Dubai · kgre.co',
    bg: 'linear-gradient(135deg,#0C1424 0%,#22314F 55%,#0C1424 100%)',
    ground: '#22314F',
    cover: { src: 'work/case-studies/krypton-global-re/d01.webp', w: 1600, h: 838, alt: 'The Krypton Global RE homepage' },
    phone: { src: 'work/case-studies/krypton-global-re/m01.webp', w: 214, h: 476, alt: 'The Krypton Global RE homepage on a phone' },
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'amblitz-design',
    cat: 'Web Design · Build · Luxury Interiors',
    title: 'Amblitz Design',
    before: 'A studio with no website at all.',
    sub: 'Luxury Interior Design · New York · Studio site, designed and built',
    /* The studio's own gold over its near-black, from the live stylesheet. */
    bg: 'linear-gradient(135deg,#0A0A0A 0%,#241E10 52%,#0A0A0A 100%)',
    ground: '#C9A227',
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'not-gone-yet',
    cat: 'Book Website · Memoir · Stroke Recovery',
    title: 'Not Gone Yet',
    before: 'Would a stranger believe it?',
    sub: 'Dr Bobby Chaggar · Stroke Survival Memoir · Australia · notgoneyet.au',
    bg: 'linear-gradient(135deg,#080C12 0%,#1B2333 55%,#080C12 100%)',
    ground: '#FBD457',
    cover: { src: 'work/case-studies/not-gone-yet/d01.webp', w: 1600, h: 832, alt: 'The Not Gone Yet homepage, with the book cover' },
    phone: { src: 'work/case-studies/not-gone-yet/m01.webp', w: 211, h: 472, alt: 'The Not Gone Yet homepage on a phone' },
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'nihtek',
    cat: 'Web Design · Nutrition Science · Ingredient Branding',
    title: 'NiHTEK®',
    before: 'Real science that read like a supplement ad.',
    sub: 'Branded Ingredient Technology · B2B Nutrition Science · nihtek.com',
    bg: 'linear-gradient(135deg,#001A42 0%,#002D72 55%,#001129 100%)',
    ground: '#0A3A8C',
    cover: { src: 'work/case-studies/nihtek/d01.webp', w: 1600, h: 798, alt: 'The NiHTEK homepage' },
    phone: { src: 'work/case-studies/nihtek/m01.webp', w: 211, h: 478, alt: 'The NiHTEK homepage on a phone' },
    span: 'wide',
    ratio: '21:8',
  },
];
