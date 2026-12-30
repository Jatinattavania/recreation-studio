import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type HTMLAttributes,
  type PointerEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import styles from './Glide.module.css';

export type GlideItem = { key: string; label: ReactNode };

/** What the caller spreads on the real link, button or tab for each item. */
export type GlideItemProps = { className: string; 'data-glide': string };

type Props<T extends GlideItem> = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  items: T[];
  /** The item the pill rests on, or null when none is current. */
  active: string | null;
  /** The pill also follows the pointer, and comes back to rest when it leaves. */
  follow?: boolean;
  itemClassName?: string;
  children: (item: T, props: GlideItemProps) => ReactElement;
};

/**
 * A row of links, filters or tabs with one pill that glides between them.
 *
 * The pill is a second copy of the row, in the reversed colours, with all but
 * one item clipped away. Moving the clip moves the pill, so a label changes
 * colour exactly where the pill's edge crosses it. The edge in front leads and
 * the one behind catches up, which gives the glide its stretch.
 *
 * From the keyboard, and under reduced motion, the pill is simply there.
 */
export function Glide<T extends GlideItem>({
  items,
  active,
  follow,
  className,
  itemClassName,
  children,
  ...rest
}: Props<T>) {
  const row = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const keys = useRef(false);
  const at = useRef<number | null>(null);
  const item = [styles.item, itemClassName].filter(Boolean).join(' ');

  const place = useCallback((key: string | null, still = false) => {
    const box = row.current;
    const p = pill.current;
    if (!box || !p) return;
    const el = key === null ? null : box.querySelector<HTMLElement>(`[data-glide="${CSS.escape(key)}"]`);
    if (!el) {
      p.style.opacity = '0';
      at.current = null;
      return;
    }
    const b = box.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    /* rects include any scale on an ancestor; offsets inside the row do not */
    const k = b.width ? box.offsetWidth / b.width : 1;
    const left = (r.left - b.left) * k;
    const right = (b.right - r.right) * k;
    /* the first appearance fades in where it belongs instead of flying in */
    const jump = still || at.current === null || keys.current;
    p.dataset.dir = jump ? 'none' : left > at.current! ? 'right' : 'left';
    p.style.setProperty('--gl', `${left}px`);
    p.style.setProperty('--gr', `${right}px`);
    p.style.opacity = '1';
    at.current = left;
  }, []);

  const rest_ = useCallback((still = false) => place(active, still), [active, place]);

  useLayoutEffect(() => rest_(), [rest_, items.length]);

  useEffect(() => {
    const settle = () => rest_(true);
    const ro = new ResizeObserver(settle);
    if (row.current) ro.observe(row.current);
    document.fonts?.ready.then(settle).catch(() => {});
    return () => ro.disconnect();
  }, [rest_]);

  useEffect(() => {
    const down = () => {
      keys.current = true;
    };
    const point = () => {
      keys.current = false;
    };
    window.addEventListener('keydown', down, true);
    window.addEventListener('pointerdown', point, true);
    window.addEventListener('pointermove', point, { capture: true, passive: true });
    return () => {
      window.removeEventListener('keydown', down, true);
      window.removeEventListener('pointerdown', point, true);
      window.removeEventListener('pointermove', point, true);
    };
  }, []);

  const over = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const el = (e.target as Element).closest<HTMLElement>('[data-glide]');
    if (el) place(el.dataset.glide ?? null);
  };

  return (
    <div
      {...rest}
      ref={row}
      className={[styles.row, className].filter(Boolean).join(' ')}
      onPointerOver={follow ? over : undefined}
      onPointerLeave={follow ? () => rest_() : undefined}
    >
      {items.map((it) => children(it, { className: item, 'data-glide': it.key }))}
      <div ref={pill} className={styles.pill} aria-hidden="true">
        {items.map((it) => (
          <span key={it.key} className={item}>
            {it.label}
          </span>
        ))}
      </div>
    </div>
  );
}
