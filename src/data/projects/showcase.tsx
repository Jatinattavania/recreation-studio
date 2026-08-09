import {
  ThumbAsasCapital,
  ThumbKrypton,
  ThumbNihtek,
  ThumbNotGoneYet,
  ThumbUnicornMediSpa,
} from '../../works/thumbnails';
import type { CaseStudyProject } from '../../types/project';

/**
 * The 5 real client projects. Each card opens its full case study at
 * /works/:slug — the slugs must match the keys in `src/data/case-studies`.
 * Card gradients are pulled from each client's own palette, so the card and the
 * case study it opens read as the same brand.
 */
export const showcaseProjects: CaseStudyProject[] = [
  {
    kind: 'case-study',
    slug: 'unicorn-medi-spa',
    cat: 'UI Design · Healthcare · Web',
    title: 'Unicorn Medi Spa',
    sub: 'Medical Weight Loss & Aesthetics · Las Vegas · unicornmedispa.com',
    bg: 'linear-gradient(135deg,#120a0e 0%,#2a1620 40%,#0a0507 100%)',
    thumb: <ThumbUnicornMediSpa />,
    span: 'wide',
  },
  {
    kind: 'case-study',
    slug: 'asas-capital',
    cat: 'Web Design · Finance · Investment Advisory',
    title: 'ASAS Capital',
    sub: 'Wealth Management · Dubai, UAE · asascapital.com',
    bg: 'linear-gradient(135deg,#0A1219 0%,#243645 55%,#0A1219 100%)',
    thumb: <ThumbAsasCapital />,
    span: 'wide',
  },
  {
    kind: 'case-study',
    slug: 'krypton-global-re',
    cat: 'Web Design · Real Estate · Immigration Advisory',
    title: 'Krypton Global RE',
    sub: 'International Real Estate & Citizenship Solutions · Dubai · kgre.co',
    bg: 'linear-gradient(135deg,#0C1424 0%,#22314F 55%,#0C1424 100%)',
    thumb: <ThumbKrypton />,
    span: 'wide',
  },
  {
    kind: 'case-study',
    slug: 'not-gone-yet',
    cat: 'Book Website · Memoir · Stroke Recovery',
    title: 'Not Gone Yet',
    sub: 'Dr Bobby Chaggar · Stroke Survival Memoir · Australia · notgoneyet.au',
    bg: 'linear-gradient(135deg,#080C12 0%,#1B2333 55%,#080C12 100%)',
    thumb: <ThumbNotGoneYet />,
    span: 'wide',
  },
  {
    kind: 'case-study',
    slug: 'nihtek',
    cat: 'Web Design · Nutrition Science · Ingredient Branding',
    title: 'NiHTEK®',
    sub: 'Branded Ingredient Technology · B2B Nutrition Science · nihtek.com',
    bg: 'linear-gradient(135deg,#001A42 0%,#002D72 55%,#001129 100%)',
    thumb: <ThumbNihtek />,
    span: 'wide',
  },
];
