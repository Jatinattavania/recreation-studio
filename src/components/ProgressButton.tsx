import { Icon } from './Icon';
import styles from './ProgressButton.module.css';

export type ProgressState = 'idle' | 'busy' | 'done';

/**
 * A submit button that becomes its own progress bar. Pressed, the pill closes
 * down to a line that fills while the request is away; when it lands, the line
 * opens into a round tick. The shape is one clip on one element, so nothing
 * around it moves, and it can turn back from any point if the request fails.
 *
 * The fill eases toward 90% and waits there: the browser cannot say how far a
 * request has got, so the last tenth is only ever drawn when it has arrived.
 */
export function ProgressButton({
  children,
  state,
  busyLabel,
  doneLabel,
}: {
  children: string;
  state: ProgressState;
  busyLabel: string;
  doneLabel: string;
}) {
  return (
    <button
      type="submit"
      className={styles.button}
      data-state={state}
      /* stays focusable while it works, so the keyboard does not lose its place */
      aria-disabled={state !== 'idle' || undefined}
      onClick={(e) => {
        if (state !== 'idle') e.preventDefault();
      }}
    >
      <span className={styles.shell}>
        <span className={styles.fill} />
        <span className={styles.label} aria-hidden={state !== 'idle' || undefined}>
          {children}
          <Icon name="arrow-right" size={16} />
        </span>
        <svg className={styles.tick} viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
          <path d="m5 12.5 4.6 4.5L19 7.5" pathLength={1} />
        </svg>
      </span>
      <span className={styles.still} aria-hidden="true">
        {state === 'busy' ? busyLabel : doneLabel}
      </span>
      <span className="sr-only" role="status">
        {state === 'busy' ? busyLabel : state === 'done' ? doneLabel : ''}
      </span>
    </button>
  );
}
