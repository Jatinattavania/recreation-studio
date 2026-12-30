import type { Study } from '../../types/study';
import { asasStudy } from './asas';
import { kgreStudy } from './kgre';
import { nihtekStudy } from './nihtek';
import { ngyStudy } from './notGoneYet';
import { unicornStudy } from './unicorn';

/**
 * Slug → case study in the v5 format (`project/study/StudyView`).
 *
 * Five of the six are here. Amblitz Design is still a long-form report in
 * `data/reports/`, at the owner's request, until its screens are on file.
 */
export const studies: Record<string, Study> = Object.fromEntries(
  [unicornStudy, asasStudy, kgreStudy, ngyStudy, nihtekStudy].map((s) => [s.slug, s]),
);
