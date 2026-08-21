import type { ComponentPropsWithoutRef, ElementType, ReactNode, Ref } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import styles from './Reveal.module.css';

type RevealOwnProps<E extends ElementType> = {
  as?: E;
  delay?: 1 | 2 | 3 | 4;
  children: ReactNode;
};

type RevealProps<E extends ElementType> = RevealOwnProps<E> &
  Omit<ComponentPropsWithoutRef<E>, keyof RevealOwnProps<E>>;

/**
 * Fades and lifts its children in the first time they come into view — the one
 * arrival pattern on the site, now that the intro splash and the route-change
 * animation are both gone.
 *
 * Stagger siblings with `cycleDelay(index, period)` (`src/lib/cycleDelay.ts`)
 * rather than hand-writing delay indices.
 */
export function Reveal<E extends ElementType = 'div'>({
  as,
  delay,
  className,
  children,
  ...rest
}: RevealProps<E>) {
  const Tag = (as ?? 'div') as ElementType;
  const { ref, visible } = useScrollReveal<HTMLElement>();
  const delayClass = delay ? styles[`delay${delay}`] : '';
  const cls = [styles.reveal, visible ? styles.visible : '', delayClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref as Ref<Element>} className={cls} {...rest}>
      {children}
    </Tag>
  );
}
