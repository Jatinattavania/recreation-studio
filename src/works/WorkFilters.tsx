import { disciplines } from '../data/disciplines';
import type { Discipline } from '../types/project';
import styles from './WorkFilters.module.css';

export type WorkFilter = Discipline | 'all';

type WorkFiltersProps = {
  active: WorkFilter;
  counts: Record<Discipline, number>;
  total: number;
  onChange: (filter: WorkFilter) => void;
};

export function WorkFilters({ active, counts, total, onChange }: WorkFiltersProps) {
  /*
   * Only disciplines that actually have work get a pill — an empty
   * "Video 0" advertises the gap rather than the portfolio. New pills appear
   * on their own as soon as projects land in `src/data/projects`.
   */
  const present = disciplines.filter((d) => counts[d.id] > 0);

  return (
    <div className={styles.bar} role="group" aria-label="Filter work by discipline">
      <Pill id="all" label="All" count={total} active={active === 'all'} onChange={onChange} />
      {present.map((d) => (
        <Pill
          key={d.id}
          id={d.id}
          label={d.label}
          count={counts[d.id]}
          active={active === d.id}
          onChange={onChange}
        />
      ))}
    </div>
  );
}

type PillProps = {
  id: WorkFilter;
  label: string;
  count: number;
  active: boolean;
  onChange: (filter: WorkFilter) => void;
};

function Pill({ id, label, count, active, onChange }: PillProps) {
  return (
    <button
      type="button"
      className={`${styles.pill} ${active ? styles.active : ''}`}
      data-discipline={id}
      data-cursor="click"
      aria-pressed={active}
      onClick={() => onChange(id)}
    >
      <span className={styles.dot} />
      {label}
      <span className={styles.count}>{count}</span>
    </button>
  );
}
