import {
  LOCKUP_VIEWBOX,
  MARK_LIGHT,
  MARK_ORANGE,
  MARK_VIEWBOX,
  WORDMARK,
  WORDMARK_TRANSFORM,
  WORDMARK_VIEWBOX,
} from '../brand/logoData';

type Variant = 'lockup' | 'mark' | 'wordmark';

/**
 * The clapperboard logo. The light parts follow `currentColor`, so the mark
 * reads ice on night and night on ice; the play triangle stays orange.
 */
export function Logo({ variant = 'lockup', className, label = 'ReCreation Studio' }: { variant?: Variant; className?: string; label?: string | null }) {
  const viewBox = variant === 'mark' ? MARK_VIEWBOX : variant === 'wordmark' ? WORDMARK_VIEWBOX : LOCKUP_VIEWBOX;
  return (
    <svg
      className={className}
      viewBox={viewBox}
      xmlns="http://www.w3.org/2000/svg"
      role={label ? 'img' : undefined}
      aria-label={label ?? undefined}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      {variant !== 'wordmark' && (
        <>
          <path fill="currentColor" fillRule="evenodd" d={MARK_LIGHT} />
          <path fill="var(--play)" d={MARK_ORANGE} />
        </>
      )}
      {variant !== 'mark' && (
        <g transform={WORDMARK_TRANSFORM} fill="currentColor" fillRule="evenodd">
          {WORDMARK.map((d) => (
            <path key={d.slice(0, 24)} d={d} />
          ))}
        </g>
      )}
    </svg>
  );
}
