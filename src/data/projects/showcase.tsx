import {
  ThumbAmblitzDesign,
  ThumbAsasCapital,
  ThumbKrypton,
  ThumbNihtek,
  ThumbNotGoneYet,
  ThumbUnicornMediSpa,
} from '../../works/thumbnails';
import type { CaseStudyProject } from '../../types/project';

/**
 * The 5 real client projects. Each card opens its full case study at
 * /projects/:slug — the slugs must match the keys in `src/data/case-studies`.
 * Card gradients are pulled from each client's own palette, so the card and the
 * case study it opens read as the same brand.
 *
 * All five are websites, so all five are discipline 'web' at span 12 / 21:8.
 * Graphic and video projects use narrower spans — see src/types/project.ts.
 */
export const showcaseProjects: CaseStudyProject[] = [
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'unicorn-medi-spa',
    cat: 'UI Design · Healthcare · Web',
    title: 'Unicorn Medi Spa',
    sub: 'Medical Weight Loss & Aesthetics · Las Vegas · unicornmedispa.com',
    bg: 'linear-gradient(135deg,#120a0e 0%,#2a1620 40%,#0a0507 100%)',
    thumb: <ThumbUnicornMediSpa />,
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'asas-capital',
    cat: 'Web Design · Finance · Investment Advisory',
    title: 'ASAS Capital',
    sub: 'Wealth Management · Dubai, UAE · asascapital.com',
    bg: 'linear-gradient(135deg,#0A1219 0%,#243645 55%,#0A1219 100%)',
    thumb: <ThumbAsasCapital />,
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'krypton-global-re',
    cat: 'Web Design · Real Estate · Immigration Advisory',
    title: 'Krypton Global RE',
    sub: 'International Real Estate & Citizenship Solutions · Dubai · kgre.co',
    bg: 'linear-gradient(135deg,#0C1424 0%,#22314F 55%,#0C1424 100%)',
    thumb: <ThumbKrypton />,
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'amblitz-design',
    cat: 'Web Design · Build · Luxury Interiors',
    title: 'Amblitz Design',
    sub: 'Luxury Interior Design · New York · Studio site, designed and built',
    /* The studio's own gold over its near-black, from the live stylesheet. */
    bg: 'linear-gradient(135deg,#0A0A0A 0%,#241E10 52%,#0A0A0A 100%)',
    thumb: <ThumbAmblitzDesign />,
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'not-gone-yet',
    cat: 'Book Website · Memoir · Stroke Recovery',
    title: 'Not Gone Yet',
    sub: 'Dr Bobby Chaggar · Stroke Survival Memoir · Australia · notgoneyet.au',
    bg: 'linear-gradient(135deg,#080C12 0%,#1B2333 55%,#080C12 100%)',
    thumb: <ThumbNotGoneYet />,
    span: 'wide',
    ratio: '21:8',
  },
  {
    kind: 'case-study',
    discipline: 'web',
    slug: 'nihtek',
    cat: 'Web Design · Nutrition Science · Ingredient Branding',
    title: 'NiHTEK®',
    sub: 'Branded Ingredient Technology · B2B Nutrition Science · nihtek.com',
    bg: 'linear-gradient(135deg,#001A42 0%,#002D72 55%,#001129 100%)',
    thumb: <ThumbNihtek />,
    span: 'wide',
    ratio: '21:8',
  },
];
