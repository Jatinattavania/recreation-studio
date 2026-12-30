import { useEffect, useRef, useState, type RefObject } from 'react';
import { Icon } from '../../components/Icon';
import { ScrollTrigger } from '../../motion/scroll';
import { pad2 } from '../ink';
import { jumpTo } from './jump';
import styles from './ChapterNav.module.css';

/**
 * A pill that floats at the foot of a case study once the reading starts. It
 * names the chapter in view and how far through the study you are, and opens
 * the list of chapters to jump between them.
 */
export function ChapterNav({ chapters, root }: { chapters: { id: string; label: string }[]; root: RefObject<HTMLElement> }) {
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const triggers = chapters.flatMap((c, i) => {
      const target = document.getElementById(c.id);
      if (!target) return [];
      return [
        ScrollTrigger.create({
          trigger: target,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (s) => s.isActive && setActive(i),
        }),
      ];
    });
    const whole = ScrollTrigger.create({
      trigger: el,
      start: 'top 40%',
      end: 'bottom 85%',
      onUpdate: (s) => {
        if (bar.current) bar.current.style.transform = `scaleX(${s.progress})`;
      },
      onToggle: (s) => setShown(s.isActive),
    });
    return () => {
      triggers.forEach((t) => t.kill());
      whole.kill();
    };
  }, [chapters, root]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [open]);

  useEffect(() => {
    if (!shown) setOpen(false);
  }, [shown]);

  if (!chapters.length) return null;

  return (
    <div ref={wrap} className={styles.wrap} data-shown={shown || undefined} data-theme="dark">
      <div className={styles.panel} id="chapter-list" data-open={open || undefined} hidden={!open}>
        <p className={styles.panelTitle}>Chapters</p>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                aria-current={i === active ? 'true' : undefined}
                onClick={() => {
                  setOpen(false);
                  jumpTo(c.id);
                }}
              >
                <span>{pad2(i + 1)}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
      <button
        ref={button}
        type="button"
        className={styles.pill}
        aria-expanded={open}
        aria-controls="chapter-list"
        tabIndex={shown ? 0 : -1}
        onClick={() => setOpen((o) => !o)}
      >
        <span className={styles.count}>
          {pad2(active + 1)}
          <span>/{pad2(chapters.length)}</span>
        </span>
        <span className={styles.label} aria-live="polite">
          {chapters[active]?.label}
        </span>
        <span className={styles.icon} aria-hidden="true">
          <Icon name={open ? 'close' : 'list'} size={16} />
        </span>
        <span className={styles.track} aria-hidden="true">
          <span ref={bar} className={styles.bar} />
        </span>
      </button>
    </div>
  );
}
