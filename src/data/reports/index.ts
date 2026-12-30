import type { Report } from '../../types/report';
import { amblitzReport } from './amblitz';

/**
 * Slug → long-form report, the case-study format before v5.
 *
 * Only Amblitz Design is still told this way. The other five moved to
 * `data/studies/` on 2026-12-22; their reports are in
 * `archive/v4-unused/src/data/reports/`.
 */
export const reports: Record<string, Report> = {
  [amblitzReport.slug]: amblitzReport,
};
