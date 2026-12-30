import { Fragment, useLayoutEffect, useRef, type CSSProperties, type ElementType } from 'react';
import { useInView } from '../motion/hooks';
import styles from './SplitText.module.css';

type Props = {
  text: string;
  /**
   * A second half set in `tailClassName` (the grey half of a statement
   * headline). It rises with the first, in the same lines. Start it with `\n`
   * to put it on a line of its own.
   */
  tail?: string;
  tailClassName?: string;
  as?: ElementType;
  className?: string;
  /** Extra delay in ms before the first line. */
  delay?: number;
  /** External gate (the page reveal); the text also waits to be in view. */
  start?: boolean;
  id?: string;
};

/**
 * A heading whose lines rise out of a mask, one after another. Words are
 * wrapped individually and grouped into lines after layout, so the stagger
 * follows the real line breaks. `\n` forces a break. Screen readers get the
 * plain sentence.
 */
export function SplitText({ text, tail, tailClassName, as: Tag = 'h2', className, delay = 0, start = true, id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: '0px 0px -8% 0px' });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const words = el.querySelectorAll<HTMLElement>('[data-w]');
      let line = -1;
      let top = -Infinity;
      words.forEach((w) => {
        const t = w.offsetTop;
        if (t > top + 2) {
          line += 1;
          top = t;
        }
        w.style.setProperty('--i', String(line));
      });
    };
    measure();
    document.fonts?.ready.then(measure).catch(() => {});
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [text, tail]);

  const plain = [text, tail?.trim()].filter(Boolean).join(' ').replace(/\n/g, ' ');

  return (
    <Tag
      ref={ref}
      id={id}
      className={[styles.split, inView && start ? styles.in : '', className].filter(Boolean).join(' ')}
      style={{ '--d': `${delay}ms` } as CSSProperties}
    >
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        <Words text={text} />
        {tail && (
          <>
            {tail.startsWith('\n') ? null : ' '}
            <Words text={tail} lead={tail.startsWith('\n')} className={tailClassName} />
          </>
        )}
      </span>
    </Tag>
  );
}

function Words({ text, className, lead }: { text: string; className?: string; lead?: boolean }) {
  const lines = (lead ? text.slice(1) : text).split('\n');
  return (
    <>
      {lead && <br />}
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(' ').map((word, wi, arr) => (
            <Fragment key={wi}>
              <span className={[styles.w, className].filter(Boolean).join(' ')} data-w="">
                <span className={styles.wi}>{word}</span>
              </span>
              {wi < arr.length - 1 ? ' ' : null}
            </Fragment>
          ))}
        </Fragment>
      ))}
    </>
  );
}
