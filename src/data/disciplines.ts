import type { Discipline } from '../types/project';

export type DisciplineFilter = {
  id: Discipline;
  label: string;
};

/**
 * Filter-bar order and labels. Each discipline's accent colour lives in
 * `WorksGrid.module.css` alongside the card styles that use it — this file is
 * copy only, same rule as the rest of `src/data`.
 */
export const disciplines: DisciplineFilter[] = [
  { id: 'web', label: 'Web & UI/UX' },
  { id: 'graphic', label: 'Graphic Design' },
  { id: 'video', label: 'Video' },
];
