import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
} from 'react';
import { CountUp } from '../../components/CountUp';
import { Glide } from '../../components/Glide';
import { Icon } from '../../components/Icon';
import { Img } from '../../components/Img';
import { Marquee } from '../../components/Marquee';
import { Reveal } from '../../components/Reveal';
import { SplitText } from '../../components/SplitText';
import { loadArtworkFonts } from '../../lib/artworkFonts';
import { useParallax } from '../../motion/hooks';
import { prefersReducedMotion, useMedia, useReducedMotion } from '../../motion/prefs';
import { ScrollTrigger, scrollToY } from '../../motion/scroll';
import type { Report, ReportBlock, ReportImage } from '../../types/report';
import { inkOn, pad2 } from '../ink';
import { ChapterNav } from './ChapterNav';
import { jumpTo } from './jump';
import styles from './Report.module.css';

type K = ReportBlock['kind'];
type B<T extends K> = Extract<ReportBlock, { kind: T }>;
type Chapter = { id: string; label: string; blocks: ReportBlock[] };

/**
 * A website case study, laid out the way a UX case study is read: an overview
 * of the engagement (role, scope, deliverables), then the work in the order it
 * happened, one chapter per stage: challenge, research, audience, strategy,
 * architecture, design, system, responsive, outcome. A contents rail holds
 * beside the chapters on wide screens and marks where the reader is; narrower
 * screens get the floating chapter bar instead.
 *
 * Chapters come from the report's `nav`: a block whose id is in it opens that
 * chapter, and the blocks after it belong to it until the next one opens.
 */
export function ReportView({ report }: { report: Report }) {
  const root = useRef<HTMLDivElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const vars = { '--accent': report.accent, '--accent-ink': report.accentInk } as CSSProperties;
  const { lead, chapters } = group(report);
  const delivered = report.blocks.find((b): b is B<'delivered'> => b.kind === 'delivered');

  /* The diagrams are drawn in each client's own typefaces. */
  useEffect(() => {
    if (report.blocks.some((b) => b.kind === 'figure' || b.kind === 'tabs')) loadArtworkFonts();
  }, [report]);

  return (
    <div ref={root} className={styles.report} style={vars} data-theme="light">
      <Overview report={report} delivered={delivered} />
      {lead.map((b, i) => (
        <Block key={`lead-${i}`} b={b} />
      ))}
      <div className={styles.body}>
        <Contents chapters={chapters} main={main} />
        <div ref={main} className={styles.main}>
          {chapters.map((c) => (
            <section key={c.id} id={c.id} data-chapter="" className={styles.chapter} aria-labelledby={`${c.id}-title`}>
              <SplitText as="h2" id={`${c.id}-title`} className={styles.chapterTitle} text={c.label} />
              {c.blocks.map((b, i) => (
                <Block key={`${c.id}-${b.kind}-${i}`} b={b} />
              ))}
            </section>
          ))}
        </div>
      </div>
      <ChapterNav chapters={chapters.map(({ id, label }) => ({ id, label }))} root={root} />
    </div>
  );
}

function group(report: Report): { lead: ReportBlock[]; chapters: Chapter[] } {
  const labels = new Map(report.nav.map((n) => [n.id, n.label]));
  const lead: ReportBlock[] = [];
  const chapters: Chapter[] = [];
  for (const b of report.blocks) {
    const label = b.id ? labels.get(b.id) : undefined;
    if (b.id && label) chapters.push({ id: b.id, label, blocks: [b] });
    else if (chapters.length) chapters[chapters.length - 1].blocks.push(b);
    else lead.push(b);
  }
  return { lead, chapters };
}

/* ------------------------------------------------------------------ overview */

function Overview({ report, delivered }: { report: Report; delivered?: B<'delivered'> }) {
  return (
    <section className={styles.overview} aria-labelledby="overview-title">
      <div className={styles.ovHead}>
        <SplitText as="h2" id="overview-title" className={styles.ovTitle} text={report.title} />
        <Reveal className={styles.ovTagline} delay={160}>
          <p>{report.tagline}</p>
        </Reveal>
      </div>
      <Reveal className={styles.ovPanel} y={28}>
        <dl className={styles.ovMeta}>
          {report.meta.map((m) => (
            <div key={m.k}>
              <dt>{m.k}</dt>
              <dd>{m.v}</dd>
            </div>
          ))}
        </dl>
        <div className={styles.ovRow}>
          <h3 className={styles.ovLabel}>Scope</h3>
          <ul className={styles.chips}>
            {report.chips.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
        {delivered && (
          <div className={styles.ovRow}>
            <h3 className={styles.ovLabel}>Deliverables</h3>
            <ul className={styles.ovDeliver}>
              {delivered.items.map((it) => (
                <li key={it.label}>
                  <span className={styles.ovCheck} aria-hidden="true">
                    <Icon name="check" size={14} />
                  </span>
                  <span className={styles.ovDelLabel}>{it.label}</span>
                  <span className={styles.ovDelSub}>{it.sub}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Reveal>
    </section>
  );
}

/* ------------------------------------------------------------------ contents */

/**
 * The chapters, held beside the reading on wide screens. The chapter in view
 * is marked, a line fills as the study is read, and each name jumps to its
 * chapter.
 */
function Contents({ chapters, main }: { chapters: Chapter[]; main: RefObject<HTMLDivElement> }) {
  const [active, setActive] = useState(0);
  const line = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = main.current;
    if (!el) return;
    const triggers = chapters.flatMap((c, i) => {
      const target = document.getElementById(c.id);
      if (!target) return [];
      return [
        ScrollTrigger.create({
          trigger: target,
          start: 'top 50%',
          end: 'bottom 50%',
          onToggle: (s) => s.isActive && setActive(i),
        }),
      ];
    });
    const whole = ScrollTrigger.create({
      trigger: el,
      start: 'top 50%',
      end: 'bottom 50%',
      onUpdate: (s) => {
        if (line.current) line.current.style.transform = `scaleY(${s.progress})`;
      },
    });
    return () => {
      triggers.forEach((t) => t.kill());
      whole.kill();
    };
  }, [chapters, main]);

  return (
    <nav className={styles.toc} aria-label="Case study contents">
      <p className={styles.tocTitle}>In this case study</p>
      <div className={styles.tocList}>
        <span className={styles.tocTrack} aria-hidden="true">
          <span ref={line} className={styles.tocLine} />
        </span>
        <ol>
          {chapters.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className={styles.tocLink}
                aria-current={i === active ? 'true' : undefined}
                onClick={() => jumpTo(c.id)}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ shared */

/** A block's own heading: the claim the block makes, under the chapter's name. */
function Head({ title, children }: { title?: string; children?: ReactNode }) {
  if (!title && !children) return null;
  return (
    <div className={styles.head}>
      {title && <SplitText as="h3" className={styles.h3} text={title} />}
      {children}
    </div>
  );
}

function Part({ className, children, theme }: { className?: string; children: ReactNode; theme?: 'dark' }) {
  return (
    <div data-theme={theme} className={[styles.part, className].filter(Boolean).join(' ')}>
      {children}
    </div>
  );
}

/** A desktop capture in a quiet browser window. */
function Shot({ image, eager, className }: { image: ReportImage; eager?: boolean; className?: string }) {
  return (
    <div className={[styles.shot, className].filter(Boolean).join(' ')}>
      <div className={styles.shotBar} aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <Img src={image.src} alt={image.alt} w={image.w} h={image.h} eager={eager} />
    </div>
  );
}

function Tri() {
  return (
    <svg className={styles.tri} viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 3.6v12.8c0 .7.8 1.1 1.4.7l10-6.4a.8.8 0 0 0 0-1.4l-10-6.4C5.8 2.5 5 2.9 5 3.6Z" fill="currentColor" />
    </svg>
  );
}

const swatchInk = (hex: string) => (inkOn(hex) === 'dark' ? styles.inkDark : styles.inkLight);

/* ------------------------------------------------------------------ blocks */

function Block({ b }: { b: ReportBlock }) {
  switch (b.kind) {
    case 'prose':
      return <Prose b={b} />;
    case 'full':
      return <Full b={b} />;
    case 'split':
      return <Split b={b} />;
    case 'gallery':
      return (
        <Part>
          <Head title={b.title} />
          <div className={styles.gallery}>
            {b.images.map((im, i) => (
              <Reveal as="figure" key={im.src} delay={(i % 2) * 100} className={styles.galleryItem}>
                <Shot image={im} />
                {im.label && <figcaption className={styles.caption}>{im.label}</figcaption>}
              </Reveal>
            ))}
          </div>
        </Part>
      );
    case 'phones':
      return (
        <Part>
          <Head title={b.title}>{b.note && <p className={styles.note}>{b.note}</p>}</Head>
          <div className={styles.phonesPanel}>
            <div className={styles.phones}>
              {b.images.map((im, i) => (
                <Reveal as="figure" key={im.src} delay={i * 70} className={styles.phone} y={48}>
                  <div className={styles.phoneScreen}>
                    <Img src={im.src} alt={im.alt} w={im.w} h={im.h} />
                  </div>
                  {im.label && <figcaption className={styles.phoneLabel}>{im.label}</figcaption>}
                </Reveal>
              ))}
            </div>
          </div>
        </Part>
      );
    case 'pull':
      return (
        <Part className={styles.insight} theme="dark">
          <figure className={styles.insightFigure}>
            <p className={styles.insightLabel}>
              <span className={styles.insightDot} aria-hidden="true" />
              Key insight
            </p>
            <blockquote>
              <SplitText as="p" className={styles.insightText} text={b.text} />
            </blockquote>
            {b.cite && (
              <Reveal as="figcaption" className={styles.cite} delay={200}>
                {b.cite}
              </Reveal>
            )}
          </figure>
        </Part>
      );
    case 'cards':
      return (
        <Part>
          <Head title={b.title} />
          <div className={styles.cards} data-count={b.cards.length}>
            {b.cards.map((c, i) => (
              <Reveal as="article" key={c.title} delay={(i % 3) * 100} className={styles.card}>
                <div className={styles.cardTop}>
                  <span className={styles.cardMark} aria-hidden="true">
                    {initials(c.title)}
                  </span>
                  <div>
                    <h4 className={styles.cardTitle}>{c.title}</h4>
                    {c.sub && <p className={styles.cardSub}>{c.sub}</p>}
                  </div>
                </div>
                <p className={styles.cardBody}>{c.body}</p>
                {c.meta && (
                  <dl className={styles.cardMeta}>
                    {c.meta.map((m) => (
                      <div key={m.k}>
                        <dt>{m.k}</dt>
                        <dd>{m.v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </Reveal>
            ))}
          </div>
        </Part>
      );
    case 'steps':
      return (
        <Part>
          <Head title={b.title} />
          <ol className={styles.steps}>
            {b.steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={80} className={styles.step}>
                <span className={styles.stepNum} aria-hidden="true">
                  {pad2(i + 1)}
                </span>
                <div className={styles.stepText}>
                  <h4 className={styles.stepTitle}>{s.title}</h4>
                  <p className={styles.stepBody}>{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </Part>
      );
    case 'metrics':
      return (
        <Part>
          <Head title={b.title} />
          <dl className={styles.metrics} data-count={b.metrics.length}>
            {b.metrics.map((m, i) => (
              <Reveal key={m.l} delay={i * 90} className={styles.metric}>
                <dt className={styles.metricLabel}>{m.l}</dt>
                <dd className={styles.metricValue}>
                  <CountUp value={m.v} />
                </dd>
              </Reveal>
            ))}
          </dl>
        </Part>
      );
    case 'palette':
      return (
        <Part>
          <Head title={b.title}>{b.note && <p className={styles.note}>{b.note}</p>}</Head>
          <Reveal className={styles.ramp} y={24}>
            {b.ramp.map((r) => (
              <div key={r.step + r.hex} className={`${styles.rampSwatch} ${swatchInk(r.hex)}`} style={{ background: r.hex }}>
                <span>{r.step}</span>
                <span>{r.hex.toUpperCase()}</span>
              </div>
            ))}
          </Reveal>
          <div className={styles.semantic}>
            {b.semantic.map((s, i) => (
              <Reveal key={s.name} delay={i * 80} className={`${styles.semSwatch} ${swatchInk(s.hex)}`} style={{ background: s.hex }}>
                <span className={styles.semName}>{s.name}</span>
                <span>{s.hex.toUpperCase()}</span>
              </Reveal>
            ))}
          </div>
        </Part>
      );
    case 'delivered':
      /* Shown once, in the overview, where a reader looks for the scope. */
      return null;
    case 'scrollytell':
      return <Scrollytell b={b} />;
    case 'hscroll':
      return <HScroll b={b} />;
    case 'timeline':
      return (
        <Part>
          <Head title={b.title} />
          <ol className={styles.timeline}>
            {b.entries.map((e) => (
              <Reveal as="li" key={e.mark + e.title} className={styles.tlItem}>
                <span className={styles.tlMark}>{e.mark}</span>
                <div className={styles.tlBody}>
                  <h4 className={styles.tlTitle}>{e.title}</h4>
                  <p>{e.body}</p>
                  {e.image && <Shot image={e.image} className={styles.tlShot} />}
                </div>
              </Reveal>
            ))}
          </ol>
        </Part>
      );
    case 'tabs':
      return <Tabs b={b} />;
    case 'figure':
      return (
        <Part>
          <Head title={b.title} />
          <Reveal as="figure" className={styles.figure} y={40}>
            <div className={styles.board}>{b.node}</div>
            {b.caption && <figcaption className={styles.caption}>{b.caption}</figcaption>}
          </Reveal>
        </Part>
      );
    case 'features': {
      const fill = lastRowFill(b.cards.map((c) => (c.wide ? 2 : 1)));
      return (
        <Part>
          <Head title={b.title} />
          <div className={styles.features}>
            {b.cards.map((c, i) => (
              <Reveal
                as="article"
                key={c.title}
                delay={(i % 3) * 80}
                className={`${styles.feature} ${c.wide ? styles.featureWide : ''}`}
                data-span3={i === b.cards.length - 1 ? fill : undefined}
              >
                <p className={styles.featureTag}>{c.eye}</p>
                <h4 className={styles.featureTitle}>{c.title}</h4>
                <p className={styles.featureDesc}>{c.desc}</p>
              </Reveal>
            ))}
          </div>
        </Part>
      );
    }
    case 'ticker':
      return (
        <div className={styles.ticker} data-theme="dark">
          <Marquee speed={44} label="Highlights">
            {b.items.map((it) => (
              <span key={it} className={styles.tickItem}>
                {it}
                <Tri />
              </span>
            ))}
          </Marquee>
        </div>
      );
  }
}

/** An audience card's mark: the initials of its first two words, skipping
 *  numbers, so "Family Office" is FO and "Denise, 48" is D. */
function initials(title: string) {
  const words = title
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => /^\p{L}/u.test(w));
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

function Prose({ b }: { b: B<'prose'> }) {
  return (
    <Part>
      <Head title={b.title} />
      <div className={styles.cols} data-aside={b.aside ? '' : undefined}>
        <div className={styles.colMain}>
          {b.body.map((p, i) => (
            <Reveal key={i} delay={i * 80}>
              <p className={i === 0 ? styles.lead : styles.p}>{p}</p>
            </Reveal>
          ))}
        </div>
        {b.aside && (
          <Reveal as="dl" className={styles.facts} delay={160}>
            {b.aside.map((a) => (
              <div key={a.k}>
                <dt>{a.k}</dt>
                <dd>{a.v}</dd>
              </div>
            ))}
          </Reveal>
        )}
      </div>
    </Part>
  );
}

function Full({ b }: { b: B<'full'> }) {
  const inner = useRef<HTMLDivElement>(null);
  useParallax(inner, 4, 1.1);
  return (
    <Part>
      <figure className={styles.full}>
        <div className={styles.fullFrame}>
          <div ref={inner} className={styles.fullInner}>
            <Img src={b.image.src} alt={b.image.alt} w={b.image.w} h={b.image.h} />
          </div>
        </div>
        {b.caption && <figcaption className={styles.caption}>{b.caption}</figcaption>}
      </figure>
    </Part>
  );
}

function Split({ b }: { b: B<'split'> }) {
  return (
    <Part>
      <div className={`${styles.split} ${b.flip ? styles.flip : ''}`}>
        <div className={styles.splitText}>
          <SplitText as="h3" className={styles.h3} text={b.title} />
          {b.body.map((p, i) => (
            <Reveal key={i} delay={100 + i * 80}>
              <p className={styles.p}>{p}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className={styles.splitMedia} y={48}>
          <Shot image={b.image} />
        </Reveal>
      </div>
    </Part>
  );
}

/**
 * The design decisions, one at a time. On wide screens the section pins: the
 * list of decisions on one side, the screen on the other. Each decision gets
 * the same length of scroll, its line fills as it is read, the screen
 * scrolls through the page it shows, and the pin lets go only after the last
 * decision has had its full turn. Each title also jumps straight to its
 * decision. Narrow screens and reduced motion get the decisions stacked, each
 * with its own screen.
 */
function Scrollytell({ b }: { b: B<'scrollytell'> }) {
  const reduced = useReducedMotion();
  const narrow = useMedia('(max-width: 899px)');
  const pinned = !reduced && !narrow;
  const n = b.steps.length;
  const wrap = useRef<HTMLDivElement>(null);
  const shots = useRef<(HTMLDivElement | null)[]>([]);
  const fills = useRef<(HTMLSpanElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!pinned || !el) return;
    const st = ScrollTrigger.create({
      trigger: el,
      start: () => `top ${headerHeight()}px`,
      end: 'bottom bottom',
      invalidateOnRefresh: true,
      onUpdate: (s) => {
        const p = s.progress * n;
        const i = Math.min(n - 1, Math.floor(p));
        const local = Math.min(1, Math.max(0, p - i));
        setActive(i);
        fills.current.forEach((f, k) => {
          if (f) f.style.transform = `scaleY(${k < i ? 1 : k === i ? local : 0})`;
        });
        const img = shots.current[i]?.querySelector('img');
        if (img) img.style.objectPosition = `50% ${(local * 100).toFixed(2)}%`;
      },
    });
    return () => st.kill();
  }, [pinned, n]);

  const go = (i: number) => {
    const el = wrap.current;
    if (!el) return;
    const header = headerHeight();
    const top = el.getBoundingClientRect().top + window.scrollY - header;
    const seg = (el.offsetHeight - (window.innerHeight - header)) / n;
    scrollToY(top + seg * i + 4);
  };

  if (!pinned) {
    return (
      <Part>
        <Head title={b.title} />
        <ol className={styles.decisions}>
          {b.steps.map((s) => (
            <Reveal as="li" key={s.title} className={styles.decision}>
              <h4 className={styles.decisionTitle}>{s.title}</h4>
              <p className={styles.p}>{s.body}</p>
              <Shot image={s.image} className={styles.decisionShot} />
            </Reveal>
          ))}
        </ol>
      </Part>
    );
  }

  return (
    <Part>
      <Head title={b.title} />
      <div ref={wrap} className={styles.scrolly} style={{ '--n': n } as CSSProperties}>
        <div className={styles.scrollyStage}>
          <ol className={styles.scrollyList}>
            {b.steps.map((s, i) => (
              <li
                key={s.title}
                className={styles.scrollyItem}
                data-active={i === active || undefined}
                data-done={i < active || undefined}
              >
                <span className={styles.scrollyRail} aria-hidden="true">
                  <span
                    ref={(el) => {
                      fills.current[i] = el;
                    }}
                    className={styles.scrollyFill}
                  />
                </span>
                <h4 className={styles.scrollyTitle}>
                  <button type="button" aria-current={i === active ? 'step' : undefined} onClick={() => go(i)}>
                    {s.title}
                  </button>
                </h4>
                <div className={styles.scrollyBody}>
                  <div>
                    <p>{s.body}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
          <div className={styles.scrollyMedia}>
            {/* each screen has its own window, sized to its capture: a short
                section shows whole, a long page fills the window and scrolls */}
            <div className={styles.scrollyPanel}>
              {b.steps.map((s, i) => (
                <div
                  key={s.title}
                  ref={(el) => {
                    shots.current[i] = el;
                  }}
                  className={styles.scrollyShot}
                  data-on={i === active || undefined}
                  aria-hidden={i !== active}
                >
                  <div className={styles.scrollyWin}>
                    <div className={styles.shotBar} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <Img
                      className={styles.scrollyImg}
                      src={s.image.src}
                      alt={s.image.alt}
                      w={s.image.w}
                      h={s.image.h}
                      eager={i < 2}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className={styles.scrollyDots} aria-hidden="true">
              {b.steps.map((s, i) => (
                <span key={s.title} data-on={i === active || undefined} data-done={i < active || undefined} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Part>
  );
}

function headerHeight() {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 88;
}

/** A rail dragged (or scrolled) sideways, for work that is itself a tour. */
function HScroll({ b }: { b: B<'hscroll'> }) {
  const rail = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const el = rail.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth > el.scrollWidth - 8);
  };

  const step = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  const down = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !rail.current) return;
    drag.current = { x: e.clientX, left: rail.current.scrollLeft, moved: false };
    rail.current.setPointerCapture(e.pointerId);
  };
  const move = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || !rail.current) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 4) d.moved = true;
    rail.current.scrollLeft = d.left - dx;
  };
  const up = () => {
    drag.current = null;
  };

  return (
    <Part>
      <Head title={b.title}>{b.note && <p className={styles.note}>{b.note}</p>}</Head>
      <div className={styles.hsWrap}>
        <div
          ref={rail}
          className={styles.hs}
          data-cursor="drag"
          onScroll={update}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          tabIndex={0}
          role="region"
          aria-label={`${b.title}: scroll sideways`}
        >
          {b.images.map((im, i) => (
            <figure key={im.src} className={styles.hsItem}>
              <Shot image={im} eager={i < 2} />
              {im.label && <figcaption className={styles.caption}>{im.label}</figcaption>}
            </figure>
          ))}
        </div>
        <div className={styles.hsControls}>
          <button type="button" className={styles.round} onClick={() => step(-1)} disabled={atStart} aria-label="Previous">
            <Icon name="arrow-left" size={18} />
          </button>
          <button type="button" className={styles.round} onClick={() => step(1)} disabled={atEnd} aria-label="Next">
            <Icon name="arrow-right" size={18} />
          </button>
        </div>
      </div>
    </Part>
  );
}

function Tabs({ b }: { b: B<'tabs'> }) {
  const [i, setI] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = b.tabs.length - 1;
    let next = i;
    if (e.key === 'ArrowRight') next = i === last ? 0 : i + 1;
    else if (e.key === 'ArrowLeft') next = i === 0 ? last : i - 1;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = last;
    else return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  const tab = b.tabs[i];
  return (
    <Part>
      <Head title={b.title} />
      <div className={styles.tabList}>
        <Glide
          items={b.tabs.map((t, k) => ({ key: String(k), label: t.label }))}
          active={String(i)}
          role="tablist"
          aria-label={b.title}
        >
          {(it, props) => {
            const k = Number(it.key);
            return (
              <button
                key={it.key}
                ref={(el) => {
                  tabs.current[k] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${k}`}
                aria-selected={k === i}
                aria-controls={`${id}-panel`}
                tabIndex={k === i ? 0 : -1}
                onClick={() => setI(k)}
                onKeyDown={onKey}
                {...props}
              >
                {it.label}
              </button>
            );
          }}
        </Glide>
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${i}`} className={styles.tabPanel}>
        <div key={i} className={styles.tabContent}>
          {tab.image ? <Shot image={tab.image} /> : <div className={styles.board}>{tab.node}</div>}
          <p className={styles.caption}>{tab.caption}</p>
        </div>
      </div>
    </Part>
  );
}

/**
 * The span the last card needs so the bottom row of a three-column grid has no
 * hole: cards flow in order, and one that does not fit starts a new row.
 */
function lastRowFill(spans: number[], cols = 3): number | undefined {
  let col = 0;
  for (const span of spans) {
    if (col + span > cols) col = 0;
    col = (col + span) % cols;
  }
  return col === 0 ? undefined : spans[spans.length - 1] + (cols - col);
}
