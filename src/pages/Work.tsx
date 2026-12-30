import { useEffect, useRef, useState } from 'react';
import { Glide } from '../components/Glide';
import { Icon } from '../components/Icon';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { projects } from '../data/projects';
import { TLink } from '../layout/transition';
import { useVelocityTilt } from '../motion/hooks';
import { useFinePointer, useMedia } from '../motion/prefs';
import { refreshScroll } from '../motion/scroll';
import { kindLabel, ProjectCardMedia } from '../project/media';
import { ProjectCard } from '../project/ProjectCard';
import type { Project } from '../types/project';
import styles from './Work.module.css';

type Kind = Project['kind'];
type Filter = 'all' | Kind;
type View = 'grid' | 'list';

const GROUPS: { kind: Kind; label: string; note: string }[] = [
  { kind: 'case-study', label: 'Websites', note: 'Each one written up in full: the brief, the research and the build.' },
  { kind: 'gallery', label: 'Graphic', note: 'Identity, print and presentation work, board by board.' },
  { kind: 'reel', label: 'Film', note: 'Product intros, logo stings, ads and edits.' },
];

const count = (k: Filter) => (k === 'all' ? projects.length : projects.filter((p) => p.kind === k).length);

function remembered<T extends string>(key: string, allowed: readonly T[], fallback: T): T {
  try {
    const v = sessionStorage.getItem(key) as T | null;
    return v && allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

export function Work() {
  /* the filter bar is sticky; once it sticks, a fade in the page colour sits behind it */
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const el = sentinel.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 88;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < top), {
      rootMargin: `-${top}px 0px 0px 0px`,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [filter, setFilter] = useState<Filter>(() =>
    remembered('rs-work-filter', ['all', 'case-study', 'gallery', 'reel'] as const, 'all'),
  );
  const [view, setView] = useState<View>(() => remembered('rs-work-view', ['grid', 'list'] as const, 'grid'));
  /* phones always get the grid: the list's preview needs a pointer, and the filters need the room */
  const phone = useMedia('(max-width: 560px)');
  const layout: View = phone ? 'grid' : view;

  useEffect(() => {
    try {
      sessionStorage.setItem('rs-work-filter', filter);
      sessionStorage.setItem('rs-work-view', view);
    } catch {
      /* private mode */
    }
    const id = requestAnimationFrame(() => refreshScroll());
    return () => cancelAnimationFrame(id);
  }, [filter, view]);

  const shown = filter === 'all' ? projects : projects.filter((p) => p.kind === filter);

  return (
    <>
      <PageIntro
        title="Work"
        count={projects.length}
        lede="Websites, identities, print and film for clients in the UAE, the USA and Australia. Every project made from scratch for the business it serves."
      />

      <section className={styles.work} data-theme="dark" data-light="left" aria-label="Projects">
        <div ref={sentinel} className={styles.sentinel} aria-hidden="true" />
        <div className={styles.controls} data-stuck={stuck || undefined}>
          <FilterBar value={filter} onChange={setFilter} />
          <div className={styles.views}>
            <Glide items={VIEWS} active={view} itemClassName={styles.viewBtn} role="group" aria-label="Layout">
              {(v, props) => (
                <button key={v.key} type="button" aria-pressed={view === v.key} onClick={() => setView(v.key)} {...props}>
                  {v.label}
                  <span className="sr-only">{v.text}</span>
                </button>
              )}
            </Glide>
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {shown.length} projects shown
        </p>

        {layout === 'list' ? (
          <List key={filter} items={shown} />
        ) : filter === 'all' ? (
          GROUPS.map((g) => <Group key={g.kind} kind={g.kind} label={g.label} note={g.note} />)
        ) : (
          <Grid key={filter} items={shown} />
        )}
      </section>
    </>
  );
}

const FILTERS = [
  { key: 'all' as Filter, text: 'All' },
  ...GROUPS.map((g) => ({ key: g.kind as Filter, text: g.label })),
].map((o) => ({
  ...o,
  label: (
    <>
      {o.text}
      <sup>{count(o.key)}</sup>
    </>
  ),
}));

const VIEWS: { key: View; text: string; label: JSX.Element }[] = [
  { key: 'grid', text: 'Grid', label: <Icon name="grid" size={18} /> },
  { key: 'list', text: 'List', label: <Icon name="list" size={18} /> },
];

function FilterBar({ value, onChange }: { value: Filter; onChange: (f: Filter) => void }) {
  return (
    <div className={styles.filters}>
      <Glide items={FILTERS} active={value} itemClassName={styles.filter} role="group" aria-label="Filter projects">
        {(o, props) => (
          <button key={o.key} type="button" aria-pressed={value === o.key} onClick={() => onChange(o.key)} {...props}>
            {o.label}
          </button>
        )}
      </Glide>
    </div>
  );
}

function Group({ kind, label, note }: { kind: Kind; label: string; note: string }) {
  const items = projects.filter((p) => p.kind === kind);
  return (
    <div className={styles.group}>
      <div className={styles.groupHead}>
        <h2 className={styles.groupTitle}>
          {label}
          <sup>{items.length}</sup>
        </h2>
        <p className={styles.groupNote}>{note}</p>
      </div>
      <Grid items={items} />
    </div>
  );
}

/* the cards lean into the scroll */
const lean = (t: number) => `perspective(1200px) rotateX(${(t * 8).toFixed(2)}deg)`;

function Grid({ items }: { items: Project[] }) {
  const grid = useRef<HTMLDivElement>(null);
  useVelocityTilt(grid, lean);
  return (
    <div ref={grid} className={styles.grid}>
      {items.map((p, i) => {
        const film = p.kind === 'reel';
        return (
          <Reveal key={p.slug} className={film ? styles.third : styles.half} delay={(i % (film ? 3 : 2)) * 90} y={40}>
            <ProjectCard p={p} ratio={film ? '16 / 10' : p.kind === 'gallery' ? '16 / 11' : '4 / 3'} showKind />
          </Reveal>
        );
      })}
    </div>
  );
}

/** Rows of names; on a mouse, the hovered project's picture follows the pointer. */
function List({ items }: { items: Project[] }) {
  const fine = useFinePointer();
  const [hover, setHover] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fine) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let raf = 0;
    const move = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };
    const loop = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      /* beside the pointer, never over the name being read, and kept on screen */
      const px = Math.min(x + 40, window.innerWidth - 400);
      const py = Math.min(Math.max(y, 150), window.innerHeight - 150);
      if (preview.current) preview.current.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, [fine]);

  return (
    <div className={styles.list} onPointerLeave={() => setHover(null)}>
      {items.map((p, i) => (
        <Reveal key={p.slug} delay={Math.min(i, 8) * 40} y={20}>
          <TLink
            to={`/projects/${p.slug}`}
            className={styles.row}
            onPointerEnter={() => setHover(p.slug)}
            /* a click focuses the row too; only keyboard focus hides the picture */
            onFocus={(e) => {
              if (e.currentTarget.matches(':focus-visible')) setHover(null);
            }}
            expand={() => {
              const el = preview.current?.querySelector<HTMLElement>(`[data-slug="${p.slug}"]`);
              if (!fine || hover !== p.slug || !el) return undefined;
              return { slug: p.slug, rect: el.getBoundingClientRect(), radius: 20 };
            }}
          >
            <span className={styles.rowTitle}>{p.title}</span>
            <span className={styles.rowKind}>{kindLabel[p.kind]}</span>
            <span className={styles.rowCat}>{p.cat}</span>
            <span className={styles.rowArrow} aria-hidden="true">
              <Icon name="arrow-up-right" size={20} />
            </span>
          </TLink>
        </Reveal>
      ))}
      {fine && (
        <div ref={preview} className={styles.preview} data-on={hover ? '' : undefined} aria-hidden="true">
          <div className={styles.previewBox}>
            {items.map((p) => (
              <div key={p.slug} data-slug={p.slug} className={styles.previewItem} data-on={hover === p.slug || undefined}>
                <ProjectCardMedia p={p} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
