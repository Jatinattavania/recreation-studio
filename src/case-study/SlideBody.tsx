import { Fragment, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import type {
  AudienceSlide,
  BentoSlide,
  CaseStudySlide,
  DeliveriesSlide,
  HeroSlide,
  OverviewSlide,
  PanelsSlide,
  Persona,
  PersonasSlide,
  QuoteSlide,
  RoleSlide,
  StatsSlide,
  SystemSlide,
  ThankYouSlide,
} from '../types/caseStudy';
import styles from './CaseStudy.module.css';

/** Paints the accent on the exact substrings a role statement wants emphasised. */
function highlight(text: string, parts: string[]): ReactNode {
  if (!parts.length) return text;
  const escaped = parts.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const pattern = new RegExp(`(${escaped.join('|')})`, 'g');
  return text.split(pattern).map((chunk, i) =>
    parts.includes(chunk) ? (
      <span key={i} className={styles.hl}>
        {chunk}
      </span>
    ) : (
      chunk
    ),
  );
}

function Heading({ children }: { children: string }) {
  return (
    <div>
      <div className={styles.rulerLine} />
      <h3 className={styles.eyebrow}>{children}</h3>
    </div>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function Chips({ items }: { items: string[] }) {
  return (
    <div className={styles.chips}>
      {items.map((item) => (
        <span key={item} className={styles.chip}>
          {item}
        </span>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ bodies */

function Hero({ titleLines, tagline, chips, meta, art }: HeroSlide) {
  return (
    <div className={styles.hero}>
      <div>
        <h1 className={styles.heroTitle}>
          {titleLines.map((line, i) => (
            <div key={line}>
              {line}
              {i === titleLines.length - 1 && <span className={styles.dot}>.</span>}
            </div>
          ))}
        </h1>
        <p className={styles.heroTagline}>{tagline}</p>
        <div className={styles.heroChips}>
          <Chips items={chips} />
        </div>
        <div className={styles.heroMeta}>
          {meta.map((m) => (
            <div key={m.k}>
              <div className={styles.metaK}>{m.k}</div>
              <div className={styles.metaV}>{m.v}</div>
            </div>
          ))}
        </div>
      </div>
      <div className={styles.heroArt}>{art}</div>
    </div>
  );
}

function Overview({
  skills,
  about,
  achieved,
  responsibilities,
  info,
  live,
  art,
}: OverviewSlide) {
  return (
    <div className={styles.overview}>
      <div className={styles.overviewCol}>
        <div>
          <Heading>Skills in Use</Heading>
          <Chips items={skills} />
        </div>
        <div>
          <Heading>About the Project</Heading>
          {about.map((p) => (
            <p key={p} className={styles.copy}>
              {p}
            </p>
          ))}
        </div>
      </div>

      <div className={styles.overviewCol}>
        <div>
          <Heading>Achieved</Heading>
          <Bullets items={achieved} />
        </div>
        <div>
          <Heading>My Role</Heading>
          <Bullets items={responsibilities} />
        </div>
      </div>

      <div className={styles.overviewCol}>
        <div>
          {info.map((row) => (
            <div key={row.k} className={styles.infoRow}>
              <span className={styles.infoK}>{row.k}</span>
              <span className={styles.infoV}>{row.v}</span>
            </div>
          ))}
        </div>
        {art}
        {live && (
          <div className={styles.liveCard}>
            <div>
              <div className={styles.liveLabel}>{live.label}</div>
              <div className={styles.liveNote}>{live.note}</div>
              <a
                className={styles.liveUrl}
                href={`https://${live.url}`}
                target="_blank"
                rel="noreferrer"
                data-cursor="view"
              >
                {live.url} ↗
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Role({ statement, highlights, bullets, art }: RoleSlide) {
  return (
    <div className={styles.role}>
      <div>
        <p className={styles.roleStatement}>{highlight(statement, highlights)}</p>
        <Bullets items={bullets} />
      </div>
      <div>{art}</div>
    </div>
  );
}

function Quote({ quote, art }: QuoteSlide) {
  return (
    <div className={styles.quoteWrap}>
      <div className={styles.quoteArt}>{art}</div>
      <div className={styles.quoteInner}>
        <p className={styles.quoteText}>“{quote}”</p>
      </div>
    </div>
  );
}

function Audience({ left, center, right, art }: AudienceSlide) {
  return (
    <div className={styles.audienceWrap}>
      <div className={styles.quoteArt}>{art}</div>
      <div className={styles.venn}>
        <div className={styles.vennCircle}>{left}</div>
        <div className={`${styles.vennCircle} ${styles.vennMid}`}>{center}</div>
        <div className={styles.vennCircle}>{right}</div>
      </div>
    </div>
  );
}

function PersonaCard({ persona, tilt }: { persona: Persona; tilt: string }) {
  const cells: [string, string][] = [
    ['Thinks', persona.thinks],
    ['Does', persona.does],
    ['Feels', persona.feels],
    ['Pain point', persona.pain],
  ];
  return (
    <div className={`${styles.personaCard} ${tilt}`}>
      <div className={styles.personaName}>{persona.name}</div>
      <div className={styles.personaRole}>{persona.role}</div>
      <p className={styles.copy}>{persona.about}</p>
      <div className={styles.personaGrid}>
        {cells.map(([k, v]) => (
          <div key={k} className={styles.personaCell}>
            <div className={styles.personaCellK}>{k}</div>
            <div className={styles.personaCellV}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Two persona cards flanking the research note that produced them. */
function Personas({ note, personas }: PersonasSlide) {
  const [first, second] = personas;
  return (
    <div className={styles.personas}>
      <PersonaCard persona={first} tilt={styles.personaTilt1} />
      <p className={styles.personaNote}>“{note}”</p>
      <PersonaCard persona={second} tilt={styles.personaTilt2} />
    </div>
  );
}

function Panels({ panels }: PanelsSlide) {
  return (
    <div className={styles.panels}>
      {panels.map((p) => (
        <div key={p.label} className={styles.panel}>
          <div className={styles.panelArt}>{p.art}</div>
          <div className={styles.panelLabel}>{p.label}</div>
        </div>
      ))}
    </div>
  );
}

const SPECIMEN_FACE: Record<SystemSlide['specimenFace'], string> = {
  serif: "'Playfair Display', serif",
  sans: 'var(--font-head)',
  montserrat: "'Montserrat', sans-serif",
};

function System({ note, ramp, semantic, type, specimen, specimenFace }: SystemSlide) {
  return (
    <div className={styles.system}>
      <div>
        <div className={styles.swatchCard}>
          <div className={styles.ramp}>
            {ramp.map((s) => (
              <div key={s.step}>
                <div className={styles.swatch} style={{ background: s.hex }} />
                <div className={styles.swatchStep}>{s.step}</div>
              </div>
            ))}
          </div>
          <div className={styles.semantic}>
            {semantic.map((s) => (
              <div key={s.name}>
                <div className={styles.swatch} style={{ background: s.hex }} />
                <div className={styles.semanticName}>{s.name}</div>
              </div>
            ))}
          </div>
        </div>
        <p className={styles.systemNote}>“{note}”</p>
      </div>

      <div className={styles.typeCard}>
        {type.map((t) => (
          <div key={t.name} className={styles.typeRow}>
            <span className={styles.typeName}>{t.name}</span>
            <span style={{ fontFamily: 'var(--font-head)', fontSize: t.size, fontWeight: 700 }}>
              {t.size}
            </span>
          </div>
        ))}
        <div className={styles.specimen} style={{ fontFamily: SPECIMEN_FACE[specimenFace] }}>
          {specimen.map((row, i) => (
            <div key={row} style={{ fontSize: `${13 + i * 7}px`, fontWeight: 500 + i * 100 }}>
              {row}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Bento({ cards }: BentoSlide) {
  return (
    <div className={styles.bento}>
      {cards.map((c) => (
        <div key={c.title} className={`${styles.bentoCard} ${c.wide ? styles.bentoWide : ''}`}>
          <span className={styles.bentoEye}>{c.eye}</span>
          <h3 className={styles.bentoTitle}>{c.title}</h3>
          <p className={styles.bentoDesc}>{c.desc}</p>
        </div>
      ))}
    </div>
  );
}

function Deliveries({ items }: DeliveriesSlide) {
  return (
    <div className={styles.deliveries}>
      {items.map((item, i) => (
        <Fragment key={item.label}>
          {i > 0 && <span className={styles.plus}>+</span>}
          <div className={styles.delivery}>
            {item.art}
            <div>
              <div className={styles.deliveryLabel}>{item.label}</div>
              <div className={styles.deliverySub}>{item.sub}</div>
            </div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Stats({ stats }: StatsSlide) {
  return (
    <div className={styles.stats}>
      {stats.map((s) => (
        <div key={s.lbl} className={styles.stat}>
          <div className={styles.statVal}>{s.val}</div>
          <div className={styles.statLbl}>{s.lbl}</div>
        </div>
      ))}
    </div>
  );
}

function ThankYou({ metas, links }: ThankYouSlide) {
  return (
    <div className={styles.thanks}>
      <div className={styles.thanksMeta}>
        {metas.map((m) => (
          <div key={m}>{m}</div>
        ))}
      </div>
      <div className={styles.thanksLinks}>
        {links.map((l) => {
          const cls = l.variant === 'primary' ? styles.linkPrimary : styles.linkGhost;
          return l.href.startsWith('http') ? (
            <a
              key={l.label}
              className={cls}
              href={l.href}
              target="_blank"
              rel="noreferrer"
              data-cursor="view"
            >
              {l.label}
            </a>
          ) : (
            <Link key={l.label} className={cls} to={l.href} data-cursor="click">
              {l.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/** Maps a slide's `kind` to its body. Title-only dividers render nothing here. */
export function SlideBody(slide: CaseStudySlide): ReactNode {
  switch (slide.kind) {
    case 'hero':
      return <Hero {...slide} />;
    case 'overview':
      return <Overview {...slide} />;
    case 'role':
      return <Role {...slide} />;
    case 'quote':
      return <Quote {...slide} />;
    case 'audience':
      return <Audience {...slide} />;
    case 'personas':
      return <Personas {...slide} />;
    case 'panels':
      return <Panels {...slide} />;
    case 'system':
      return <System {...slide} />;
    case 'bento':
      return <Bento {...slide} />;
    case 'deliveries':
      return <Deliveries {...slide} />;
    case 'stats':
      return <Stats {...slide} />;
    case 'thankYou':
      return <ThankYou {...slide} />;
    case 'art':
      return (
        <>
          <div className={styles.art}>{slide.art}</div>
          {slide.note && <p className={styles.artNote}>{slide.note}</p>}
        </>
      );
    case 'title':
      return null;
  }
}
