import type { CaseStudy } from '../../types/caseStudy';
import { amblitzDesign } from './amblitz-design';
import { asasCapital } from './asas-capital';
import { kryptonGlobalRe } from './krypton-global-re';
import { nihtek } from './nihtek';
import { notGoneYet } from './not-gone-yet';
import { unicornMediSpa } from './unicorn-medi-spa';

const all: CaseStudy[] = [
  unicornMediSpa,
  asasCapital,
  kryptonGlobalRe,
  amblitzDesign,
  notGoneYet,
  nihtek,
];

/** Slug → case study, keyed for the /projects/:slug route. */
export const caseStudies: Record<string, CaseStudy> = Object.fromEntries(
  all.map((study) => [study.slug, study]),
);
