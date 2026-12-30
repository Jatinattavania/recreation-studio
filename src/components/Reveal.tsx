import { useRef, type CSSProperties, type ElementType, type ReactNode } from 'react';
import { useInView } from '../motion/hooks';
import styles from './Reveal.module.css';

type Props = {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Distance travelled, in px. */
  y?: number;
  start?: boolean;
  id?: string;
  style?: CSSProperties;
  /** Data attributes pass through to the element, for layout hooks. */
  [data: `data-${string}`]: string | number | undefined;
};

/** Fades a block up into place the first time it scrolls into view. */
export function Reveal({ children, as: Tag = 'div', className, delay = 0, y = 32, start = true, id, style, ...data }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  return (
    <Tag
      ref={ref}
      id={id}
      className={[styles.reveal, inView && start ? styles.in : '', className].filter(Boolean).join(' ')}
      style={{ ...style, '--d': `${delay}ms`, '--y': `${y}px` } as CSSProperties}
      {...data}
    >
      {children}
    </Tag>
  );
}
