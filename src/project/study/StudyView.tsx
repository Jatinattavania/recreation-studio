import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import { CountUp } from '../../components/CountUp';
import { Glide } from '../../components/Glide';
import { Icon } from '../../components/Icon';
import { Img } from '../../components/Img';
import { Reveal } from '../../components/Reveal';
import { SplitText } from '../../components/SplitText';
import { loadArtworkFonts } from '../../lib/artworkFonts';
import { useParallax } from '../../motion/hooks';
import { useMedia, useReducedMotion } from '../../motion/prefs';
import { ScrollTrigger, refreshScroll } from '../../motion/scroll';
import type { Figure, Quote, Statement, Study, StudyImage } from '../../types/study';
import { inkOn, pad2 } from '../ink';
import { ChapterNav } from '../report/ChapterNav';
import { jumpTo } from '../report/jump';
import styles from './Study.module.css';

/**
 * A UI/UX case study, told the way a design lead would present it: the
 * problem, the answer at a glance, the research behind it, the people, the
 * blueprint, the decisions one by one, the finished screens, the system, and
 * what the work is built to move. Every answer links to its decision, every
 * decision to the research, every figure to its source.
 */

const CHAPTERS = [
  { id: 'ch-problem', label: 'The problem' },
  { id: 'ch-answer', label: 'The answer' },
  { id: 'ch-research', label: 'Research' },
  { id: 'ch-people', label: 'People' },
  { id: 'ch-blueprint', label: 'Blueprint' },
  { id: 'ch-decisions', label: 'Decisions' },
  { id: 'ch-screens', label: 'Final screens' },
  { id: 'ch-style', label: 'Style guide' },
  { id: 'ch-outcome', label: 'Outcome' },
  { id: 'ch-sources', label: 'Sources' },
] as const;

type ChapterId = (typeof CHAPTERS)[number]['id'];

const isPhone = (img: StudyImage) => (img.h ?? 0) > (img.w ?? 0);
const on = (b: boolean) => (b ? '' : undefined);

export function StudyView({ study }: { study: Study }) {
  const root = useRef<HTMLDivElement>(null);
  const vars = { '--accent': study.accent, '--accent-ink': study.accentInk } as CSSProperties;
  const decNo = (id: string) => study.decisions.items.findIndex((d) => d.id === id) + 1;

  /* The diagrams, specimens and rebuilt components are set in the client's own faces. */
  useEffect(() => {
    loadArtworkFonts();
  }, []);

  /* Opening a persona or a diagram changes the page's height; re-measure the
     scroll positions below it once it settles, so chapters and the answer
     stage keep their timing. */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let h = el.offsetHeight;
    let t = 0;
    const ro = new ResizeObserver(() => {
      if (Math.abs(el.offsetHeight - h) < 2) return;
      h = el.offsetHeight;
      window.clearTimeout(t);
      t = window.setTimeout(refreshScroll, 200);
    });
    ro.observe(el);
    return () => {
      ro.disconnect();
      window.clearTimeout(t);
    };
  }, []);

  return (
    <div ref={root} className={styles.study} style={vars} data-theme="light">
      <Cover c={study.cover} />
      <Problem p={study.problem} />
      <Answer a={study.answers} decNo={decNo} />
      <Research r={study.research} decNo={decNo} />
      <People p={study.people} />
      <Blueprint b={study.blueprint} />
      <Decisions d={study.decisions} />
      <Screens s={study.screens} />
      <Style s={study.style} />
      <Outcome o={study.outcome} />
      <Sources s={study.sources} />
      <ChapterNav chapters={[...CHAPTERS]} root={root} />
    </div>
  );
}

/* ------------------------------------------------------------------ frame */

function Chapter({
  id,
  statement,
  intro,
  dark,
  children,
}: {
  id: ChapterId;
  statement: Statement;
  intro?: string;
  dark?: boolean;
  children: ReactNode;
}) {
  const n = CHAPTERS.findIndex((c) => c.id === id) + 1;
  const label = CHAPTERS[n - 1].label;
  return (
    <section id={id} className={styles.chapter} data-theme={dark ? 'dark' : undefined} aria-labelledby={`${id}-label`}>
      <div className={styles.wrap}>
        <header className={styles.head}>
          <h2 id={`${id}-label`} className={styles.label}>
            <span className={styles.num}>{pad2(n)}</span>
            {label}
          </h2>
          <SplitText as="p" className={styles.statement} text={statement.ink} tail={statement.dim} tailClassName={styles.dim} />
          {intro && (
            <Reveal as="p" className={styles.intro} delay={120}>
              {intro}
            </Reveal>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Reveal className={styles.row}>
      <h3 className={styles.rowLabel}>{label}</h3>
      <div className={styles.rowBody}>{children}</div>
    </Reveal>
  );
}

/** What only the owner can supply. The dev server shows it; the build leaves it out. */
function Gap({ items }: { items?: string[] }) {
  if (!import.meta.env.DEV || !items?.length) return null;
  return (
    <aside className={styles.gap} aria-label="Needs your input">
      <p className={styles.gapLabel}>Needs your input</p>
      <ul>
        {items.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </aside>
  );
}

function RefMark({ n }: { n?: number }) {
  if (!n) return null;
  return (
    <sup className={styles.ref}>
      <button type="button" onClick={() => jumpTo(`src-${n}`)} aria-label={`Source ${n}`}>
        {n}
      </button>
    </sup>
  );
}

/** A sentence and its source number, which never wraps onto a line alone. */
function Cited({ text, n }: { text: string; n?: number }) {
  if (!n) return <>{text}</>;
  const cut = text.lastIndexOf(' ') + 1;
  return (
    <>
      {text.slice(0, cut)}
      <span className={styles.nowrap}>
        {text.slice(cut)}
        <RefMark n={n} />
      </span>
    </>
  );
}

function DecisionLink({ id, n, className }: { id: string; n: number; className?: string }) {
  return (
    <button type="button" className={[styles.decLink, className].filter(Boolean).join(' ')} onClick={() => jumpTo(id)}>
      Decision D.{pad2(n)}
      <Icon name="arrow-down" size={14} />
    </button>
  );
}

function QuoteBlock({ q, className }: { q: Quote; className?: string }) {
  return (
    <blockquote className={className}>
      <p>{q.plain ? q.text : `“${q.text}”`}</p>
      <footer>{q.who}</footer>
    </blockquote>
  );
}

/** A disclosure row. Opened by pointer it eases open; from the keyboard it simply opens. */
function Expand({ title, meta, open: initial = false, children }: { title: string; meta?: string; open?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(initial);
  const [instant, setInstant] = useState(false);
  const id = useId();
  const toggle = (e: MouseEvent) => {
    setInstant(e.detail === 0);
    setOpen((o) => !o);
  };
  return (
    <div className={styles.expand} data-open={on(open)} data-instant={on(instant)}>
      <h4 className={styles.expandHead}>
        <button type="button" className={styles.expandButton} aria-expanded={open} aria-controls={id} onClick={toggle}>
          <span className={styles.expandTitle}>{title}</span>
          {meta && <span className={styles.expandMeta}>{meta}</span>}
          <span className={styles.expandIcon} aria-hidden="true">
            <Icon name="plus" size={18} />
          </span>
        </button>
      </h4>
      <div id={id} className={styles.expandBody} role="region" aria-label={title}>
        <div className={styles.expandInner}>
          <div className={styles.expandPad}>{children}</div>
        </div>
      </div>
    </div>
  );
}

/** A paragraph that inks in, word by word, as it is read. Under reduced motion it is simply ink. */
function Ink({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduced) {
      el.style.setProperty('--p', '1');
      return;
    }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      end: 'bottom 42%',
      onUpdate: (s) => el.style.setProperty('--p', s.progress.toFixed(3)),
    });
    return () => st.kill();
  }, [reduced]);
  const words = text.split(' ');
  return (
    <p ref={ref} className={[styles.ink, className].filter(Boolean).join(' ')}>
      {words.map((w, i) => (
        <span key={i} style={{ '--k': (i / words.length).toFixed(3) } as CSSProperties}>
          {w}
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </p>
  );
}

function Figures({ items, tone }: { items: Figure[]; tone: 'dark' | 'light' }) {
  return (
    <Reveal className={styles.band} data-theme={tone === 'dark' ? 'dark' : undefined} data-tone={tone}>
      <ul>
        {items.map((f) => (
          <li key={f.l}>
            <strong>
              <CountUp value={f.v} />
            </strong>
            <span>{f.l}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ cover */

function Cover({ c }: { c: Study['cover'] }) {
  const phone = useRef<HTMLDivElement>(null);
  const facts = useRef<HTMLUListElement>(null);
  useParallax(phone, 9);
  useParallax(facts, -14);
  return (
    <section className={styles.cover} aria-labelledby="study-title">
      <div className={styles.wrap}>
        <Reveal as="p" className={styles.meta}>
          {c.meta.join(' · ')}
        </Reveal>
        <SplitText
          as="h2"
          id="study-title"
          className={styles.coverTitle}
          text={c.statement.ink}
          tail={c.statement.dim}
          tailClassName={styles.dim}
          delay={80}
        />
        <div className={styles.coverGrid}>
          <Reveal className={styles.coverSide} delay={120}>
            <p className={styles.summary}>{c.summary}</p>
            <div className={styles.role}>
              <h3>{c.role.title}</h3>
              <p>{c.role.body}</p>
            </div>
          </Reveal>
          <Ink text={c.lead} className={styles.lead} />
        </div>
        <Reveal className={styles.coverStage} y={48}>
          <div className={styles.coverScreen}>
            <Img src={c.screen.src} alt={c.screen.alt} w={c.screen.w} h={c.screen.h} sizes="(max-width: 767px) 92vw, 62vw" />
          </div>
          {c.phone && (
            <div ref={phone} className={styles.coverPhone}>
              <Img src={c.phone.src} alt={c.phone.alt} w={c.phone.w} h={c.phone.h} />
            </div>
          )}
          <ul ref={facts} className={styles.facts}>
            {c.facts.map((f) => (
              <li key={f.l}>
                <strong>{f.v}</strong>
                <span>{f.l}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ 01 problem */

function Problem({ p }: { p: Study['problem'] }) {
  return (
    <Chapter id="ch-problem" statement={p.statement} intro={p.intro}>
      <ul className={styles.points}>
        {p.points.map((pt) => (
          <Reveal as="li" key={pt.title} className={styles.point}>
            <h3 className={styles.pointTitle}>{pt.title}</h3>
            <p className={styles.pointBody}>{pt.body}</p>
            {pt.quote && <QuoteBlock q={pt.quote} className={styles.pointQuote} />}
          </Reveal>
        ))}
      </ul>
      <Figures items={p.numbers} tone="dark" />
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 02 answer */

function Answer({ a, decNo }: { a: Study['answers']; decNo: (id: string) => number }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const narrow = useMedia('(max-width: 899px)');

  useEffect(() => {
    const el = list.current;
    if (!el || narrow) return;
    const triggers = Array.from(el.children).map((item, i) =>
      ScrollTrigger.create({
        trigger: item,
        start: 'top 55%',
        end: 'bottom 55%',
        onToggle: (s) => s.isActive && setActive(i),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, [narrow, a]);

  return (
    <Chapter id="ch-answer" statement={a.statement} intro={a.intro}>
      <div className={styles.answers}>
        <div className={styles.answersStage}>
          {a.items.map((it, i) => (
            <div key={it.title} className={styles.answersShot} data-on={on(i === active)} data-phone={on(isPhone(it.image))}>
              <Img src={it.image.src} alt={it.image.alt} w={it.image.w} h={it.image.h} sizes="45vw" />
            </div>
          ))}
        </div>
        <ol ref={list} className={styles.answersList}>
          {a.items.map((it, i) => (
            <li key={it.title} className={styles.answer} data-on={on(narrow || i === active)}>
              <div className={styles.answerInline} data-phone={on(isPhone(it.image))}>
                <Img src={it.image.src} alt={it.image.alt} w={it.image.w} h={it.image.h} sizes="92vw" />
              </div>
              <p className={styles.answerTag}>{it.answers ? `Answers “${it.answers}”` : `Fixes: ${it.fixes}`}</p>
              <h3 className={styles.answerTitle}>{it.title}</h3>
              <p className={styles.answerBody}>{it.body}</p>
              {it.decision && <DecisionLink id={it.decision} n={decNo(it.decision)} />}
            </li>
          ))}
        </ol>
      </div>
      <Row label="At a glance">
        <dl className={styles.glance}>
          {a.glance.map((g) => (
            <div key={g.k}>
              <dt>{g.k}</dt>
              <dd>{g.v}</dd>
            </div>
          ))}
        </dl>
      </Row>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 03 research */

function Research({ r, decNo }: { r: Study['research']; decNo: (id: string) => number }) {
  return (
    <Chapter id="ch-research" statement={r.statement} intro={r.intro}>
      <Row label="Methods">
        <ul className={styles.methods}>
          {r.methods.map((m) => (
            <li key={m.title}>
              <h4>{m.title}</h4>
              <p>{m.body}</p>
            </li>
          ))}
        </ul>
        <Gap items={r.todo} />
      </Row>
      <Row label={r.questionsLabel ?? 'What visitors asked'}>
        <ul className={styles.questions}>
          {r.questions.map((q) => (
            <li key={q.who}>
              <p>“{q.text}”</p>
              <span>{q.who}</span>
            </li>
          ))}
        </ul>
      </Row>
      <Row label="From finding to design">
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">What we found</th>
              <th scope="col">What we designed</th>
              <th scope="col">Decision</th>
            </tr>
          </thead>
          <tbody>
            {r.findings.map((f) => (
              <tr key={f.insight}>
                <td>
                  <Cited text={f.insight} n={f.ref} />
                </td>
                <td data-label="What we designed">{f.response}</td>
                <td data-label="Decision">
                  {f.decision ? (
                    <DecisionLink id={f.decision} n={decNo(f.decision)} className={styles.tableLink} />
                  ) : (
                    <span className={styles.dimText}>Site-wide</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Row>
      <Reveal className={[styles.row, styles.synthesis].join(' ')}>
        <p>
          <span className={styles.dimText}>{r.synthesis[0]}</span>
          {r.synthesis[1]}
          <span className={styles.dimText}>{r.synthesis[2]}</span>
        </p>
      </Reveal>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 04 people */

function People({ p }: { p: Study['people'] }) {
  return (
    <Chapter id="ch-people" statement={p.statement}>
      <Row label="Who it serves">
        <p className={styles.personaAbout}>{p.note}</p>
        <ul className={styles.segments}>
          {p.segments.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </Row>
      <Row label="Personas">
        {p.personas.map((pe, i) => (
          <Expand key={pe.name} title={pe.name} meta={pe.role} open={i === 0}>
            <div className={styles.persona}>
              <div>
                <p className={styles.personaAbout}>{pe.about}</p>
                <blockquote className={styles.personaQuote}>
                  <p>“{pe.thinks}”</p>
                  <footer>What {pe.name.split(',')[0]} thinks</footer>
                </blockquote>
              </div>
              <dl className={styles.personaMap}>
                <div>
                  <dt>Does</dt>
                  <dd>{pe.does}</dd>
                </div>
                <div>
                  <dt>Feels</dt>
                  <dd>{pe.feels}</dd>
                </div>
                <div data-pain="">
                  <dt>Pain</dt>
                  <dd>{pe.pain}</dd>
                </div>
              </dl>
            </div>
          </Expand>
        ))}
      </Row>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 05 blueprint */

function Blueprint({ b }: { b: Study['blueprint'] }) {
  return (
    <Chapter id="ch-blueprint" statement={b.statement}>
      <Row label="What we made">
        <ul className={styles.deliverables}>
          {b.deliverables.map((d) => (
            <li key={d.label}>
              <strong>{d.label}</strong>
              <span>{d.sub}</span>
            </li>
          ))}
        </ul>
      </Row>
      <Row label="The working">
        {b.rows.map((r) => (
          <Expand key={r.title} title={r.title} meta={r.count} open={r.open}>
            {r.node && <div className={styles.board}>{r.node}</div>}
            {r.image && (
              <div className={[styles.board, styles.boardImage].join(' ')}>
                <Img src={r.image.src} alt={r.image.alt} w={r.image.w} h={r.image.h} sizes="(max-width: 899px) 92vw, 70vw" />
              </div>
            )}
            {r.images && (
              <ul className={styles.versions}>
                {r.images.map((im) => (
                  <li key={im.src}>
                    <figure>
                      <Img src={im.src} alt={im.alt} w={im.w} h={im.h} sizes="(max-width: 899px) 92vw, 34vw" />
                      {im.label && <figcaption>{im.label}</figcaption>}
                    </figure>
                  </li>
                ))}
              </ul>
            )}
            {r.caption && <p className={styles.caption}>{r.caption}</p>}
          </Expand>
        ))}
        <Gap items={b.todo} />
      </Row>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 06 decisions */

function Decisions({ d }: { d: Study['decisions'] }) {
  return (
    <Chapter id="ch-decisions" statement={d.statement}>
      <Row label="Index">
        <ol className={styles.decIndex}>
          {d.items.map((it, i) => (
            <li key={it.id}>
              <button type="button" onClick={() => jumpTo(it.id)}>
                <span className={styles.decNo}>D.{pad2(i + 1)}</span>
                <span className={styles.decIndexTitle}>{it.title}</span>
                <span className={styles.decIndexTag}>{it.tag}</span>
                <Icon name="arrow-down" size={18} />
              </button>
            </li>
          ))}
        </ol>
        <Gap items={d.todo} />
      </Row>
      {d.items.map((it, i) => (
        <Decision key={it.id} it={it} n={i + 1} />
      ))}
    </Chapter>
  );
}

function Decision({ it, n }: { it: Study['decisions']['items'][number]; n: number }) {
  const phones = it.images.filter(isPhone);
  const pair = phones.length === it.images.length ? 'phones' : phones.length ? 'mixed' : 'desktop';
  const showTrade = Boolean(it.tradeoff) || import.meta.env.DEV;
  return (
    <article id={it.id} className={styles.decision} aria-labelledby={`${it.id}-title`}>
      <div className={styles.decTop}>
        <Reveal className={styles.decHead}>
          <p className={styles.decTag}>
            <span>D.{pad2(n)}</span>
            {it.tag}
          </p>
          <h3 id={`${it.id}-title`} className={styles.decTitle}>
            {it.title}
          </h3>
          <p className={styles.small}>The call</p>
          <p className={styles.decCall}>{it.call}</p>
        </Reveal>
        <Reveal as="figure" className={styles.decFigure} delay={100}>
          <div className={styles.decStage} data-pair={pair}>
            {it.images.map((img) => (
              <div key={img.src} className={styles.decShot} data-phone={on(isPhone(img))}>
                <Img src={img.src} alt={img.alt} w={img.w} h={img.h} sizes={isPhone(img) ? '240px' : '(max-width: 899px) 92vw, 56vw'} />
              </div>
            ))}
          </div>
          {it.images[0].label && <figcaption>{it.images[0].label}</figcaption>}
        </Reveal>
      </div>
      <Reveal className={styles.decWhy}>
        <div className={styles.decFriction}>
          <p className={styles.small}>The friction</p>
          <QuoteBlock q={it.friction} className={styles.decQuote} />
        </div>
        <div className={styles.decEvidence} data-wide={on(!showTrade)}>
          <p className={styles.small}>Why it works</p>
          <ol>
            {it.why.map((w) => (
              <li key={w.text}>
                <Cited text={w.text} n={w.ref} />
              </li>
            ))}
          </ol>
        </div>
        {it.tradeoff ? (
          <aside className={styles.decTrade} data-filled="">
            <p className={styles.small}>The trade-off</p>
            <p>{it.tradeoff}</p>
          </aside>
        ) : (
          showTrade && (
            <div className={styles.decTrade}>
              <Gap items={['The trade-off: what else did you weigh here, and why not that?']} />
            </div>
          )
        )}
      </Reveal>
    </article>
  );
}

/* ------------------------------------------------------------------ 07 screens */

function Screens({ s }: { s: Study['screens'] }) {
  const [g, setG] = useState(0);
  const [i, setI] = useState(0);
  const [instant, setInstant] = useState(false);
  const tabsId = useId();
  const list = s.groups[g].images;
  const current = list[i];

  const go = (next: number, fromKeys: boolean) => {
    setInstant(fromKeys);
    setI((next + list.length) % list.length);
  };
  const pick = (next: number, e: MouseEvent) => {
    setInstant(e.detail === 0);
    setG(next);
    setI(0);
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(i + 1, true);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(i - 1, true);
    }
  };

  return (
    <Chapter id="ch-screens" statement={s.statement} dark>
      <Reveal className={styles.viewer}>
        <div className={styles.viewerBar}>
          <Glide
            items={s.groups.map((gr, gi) => ({ key: String(gi), label: gr.label }))}
            active={String(g)}
            className={styles.viewerTabs}
            role="tablist"
            aria-label="Screens"
          >
            {(it, props) => {
              const gi = Number(it.key);
              return (
                <button
                  key={it.key}
                  type="button"
                  role="tab"
                  id={`${tabsId}-tab-${gi}`}
                  aria-selected={gi === g}
                  aria-controls={`${tabsId}-panel`}
                  tabIndex={gi === g ? 0 : -1}
                  onClick={(e) => pick(gi, e)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
                      e.preventDefault();
                      const next = (gi + (e.key === 'ArrowRight' ? 1 : -1) + s.groups.length) % s.groups.length;
                      setInstant(true);
                      setG(next);
                      setI(0);
                      document.getElementById(`${tabsId}-tab-${next}`)?.focus();
                    }
                  }}
                  {...props}
                >
                  {it.label}
                </button>
              );
            }}
          </Glide>
          <div className={styles.viewerStep}>
            <button type="button" aria-label="Previous screen" onClick={(e) => go(i - 1, e.detail === 0)}>
              <Icon name="arrow-left" size={18} />
            </button>
            <button type="button" aria-label="Next screen" onClick={(e) => go(i + 1, e.detail === 0)}>
              <Icon name="arrow-right" size={18} />
            </button>
          </div>
        </div>
        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-tab-${g}`}
          className={styles.viewerPanel}
          data-instant={on(instant)}
          tabIndex={0}
          onKeyDown={onKey}
        >
          <div className={styles.viewerStage}>
            {list.map((img, k) => (
              <div key={img.src} className={styles.viewerShot} data-on={on(k === i)} data-phone={on(isPhone(img))} aria-hidden={k !== i}>
                <Img src={img.src} alt={img.alt} w={img.w} h={img.h} sizes="(max-width: 899px) 92vw, 80vw" />
              </div>
            ))}
          </div>
          <p className={styles.viewerCaption} aria-live="polite">
            {current.label ?? current.alt}
            <span>
              {i + 1} of {list.length}
            </span>
          </p>
        </div>
        <div className={styles.thumbs}>
          {list.map((img, k) => (
            <button
              key={img.src}
              type="button"
              aria-label={`Show ${img.label ?? img.alt}`}
              aria-current={k === i ? 'true' : undefined}
              onClick={(e) => go(k, e.detail === 0)}
            >
              <Img src={img.src} alt="" w={img.w} h={img.h} sizes="140px" />
            </button>
          ))}
        </div>
      </Reveal>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 08 style guide */

function Style({ s }: { s: Study['style'] }) {
  return (
    <Chapter id="ch-style" statement={s.statement} intro={s.note}>
      <Row label="Colour">
        <ul className={styles.ramp}>
          {s.ramp.map((c) => (
            <li key={c.hex}>
              <span className={styles.swatch} style={{ background: c.hex }} />
              <b>{c.step}</b>
              <code>{c.hex.toUpperCase()}</code>
            </li>
          ))}
        </ul>
        <ul className={styles.semantic}>
          {s.semantic.map((c) => (
            <li key={c.name}>
              <span className={styles.chipSwatch} style={{ background: c.hex }} data-ink={inkOn(c.hex)}>
                {c.name}
              </span>
              <code>{c.hex.toUpperCase()}</code>
            </li>
          ))}
        </ul>
      </Row>
      <Row label="Type">
        <ul className={styles.typeList}>
          {s.type.map((t) => (
            <li key={t.name}>
              <span className={styles.typeSample} data-face={t.face} style={{ fontWeight: t.weight, fontSize: `min(${t.px}px, 9vw)` }}>
                {t.sample}
              </span>
              <span className={styles.typeMeta}>
                <b>{t.name}</b>
                {t.use}
              </span>
            </li>
          ))}
        </ul>
      </Row>
      {s.kit && (
        <Row label="Components">
          <div className={styles.board}>{s.kit}</div>
          {s.kitNote && <p className={styles.caption}>{s.kitNote}</p>}
        </Row>
      )}
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 09 outcome */

function Outcome({ o }: { o: Study['outcome'] }) {
  return (
    <Chapter id="ch-outcome" statement={o.statement}>
      <Row label="Where it stands">
        <p className={styles.status}>{o.status}</p>
        {o.link && (
          <a className={styles.extLink} href={o.link.href} target="_blank" rel="noreferrer" data-cursor="open">
            {o.link.label}
            <Icon name="arrow-up-right" size={16} />
          </a>
        )}
      </Row>
      <Row label="Delivered">
        <ul className={styles.deliverables}>
          {o.delivered.map((d) => (
            <li key={d.label}>
              <strong>{d.label}</strong>
              <span>{d.sub}</span>
            </li>
          ))}
        </ul>
      </Row>
      <Row label="What it carries">
        <Figures items={o.carried} tone="light" />
      </Row>
      <Row label="What we will measure">
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">{o.tellsLabel}</th>
            </tr>
          </thead>
          <tbody>
            {o.measures.map((m) => (
              <tr key={m.metric}>
                <td>{m.metric}</td>
                <td data-label={o.tellsLabel}>{m.tells}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.note}>{o.measuresNote}</p>
        <Gap items={o.todo} />
      </Row>
    </Chapter>
  );
}

/* ------------------------------------------------------------------ 10 sources */

function Sources({ s }: { s: Study['sources'] }) {
  return (
    <Chapter id="ch-sources" statement={{ ink: 'Where the facts', dim: 'come from.' }}>
      <Row label="Sources">
        <ol className={styles.sources}>
          {s.items.map((t, i) => (
            <li key={t} id={`src-${i + 1}`} tabIndex={-1}>
              <span>{i + 1}</span>
              {t}
            </li>
          ))}
        </ol>
        <Gap items={s.todo} />
      </Row>
    </Chapter>
  );
}
