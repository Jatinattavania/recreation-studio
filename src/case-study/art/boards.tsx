import { Fragment, type CSSProperties, type ReactNode } from 'react';
import { Icon } from '../../components/Icon';
import type { Roadmap } from '../../data/roadmaps';
import { FACE, Screen, Wire, type Palette } from './primitives';
import styles from './boards.module.css';

/**
 * Roadmap, sitemap, journey and wireframe boards for the v5 case studies.
 *
 * The drawn versions in `primitives.tsx` are single SVGs: they shrink with
 * their column until the labels are 4 to 6px tall. These are built from real
 * text, so labels keep their size and the layout reflows instead. Colours and
 * faces still come from the client's `Palette`.
 */

export type MapGroup = { branch: string; leaves: string[] };
export type FlowStage = { title: string; items: string[] };
export type WireCaptions = [string, string, string, string, string, string, string, string];

function Board({ palette: p, children }: { palette: Palette; children: ReactNode }) {
  const vars = {
    '--c-ink': p.ink,
    '--c-body': p.body,
    '--c-accent': p.accent,
    '--c-ground': p.ground,
    '--c-paper': p.paper,
    '--c-display': FACE[p.display],
    '--c-ui': FACE[p.ui],
  } as CSSProperties;
  return (
    <div className={styles.board} style={vars}>
      {children}
    </div>
  );
}

/** The site as a tree: the home page, its groups, their pages, and where every branch ends. */
export function SiteMap({
  palette,
  root,
  groups,
  endLabel,
  endpoints,
  note,
}: {
  palette: Palette;
  root: string;
  groups: MapGroup[];
  endLabel: string;
  endpoints: string[];
  note: string;
}) {
  return (
    <Board palette={palette}>
      <div>
        <p className={styles.root}>{root}</p>
        <ul>
          {groups.map((g) => (
            <li key={g.branch} className={styles.branch}>
              <strong className={styles.name}>{g.branch}</strong>
              <ul className={styles.items}>
                {g.leaves.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </li>
          ))}
          <li className={styles.branch} data-goal="">
            <strong className={styles.name}>{endLabel}</strong>
            <ul className={styles.items}>
              {endpoints.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </li>
        </ul>
      </div>
      <p className={styles.note}>{note}</p>
    </Board>
  );
}

/** A visit in stages, left to right on a wide screen and top to bottom on a narrow one. */
export function FlowBoard({ palette, stages, note }: { palette: Palette; stages: FlowStage[]; note: string }) {
  return (
    <Board palette={palette}>
      <ol className={styles.stages}>
        {stages.map((s, i) => (
          <li key={s.title} className={styles.stage} data-goal={i === stages.length - 1 ? '' : undefined}>
            <strong className={styles.name}>{s.title}</strong>
            <ul className={styles.items}>
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            {i < stages.length - 1 && (
              <span className={styles.next} aria-hidden="true">
                <Icon name="arrow-right" size={16} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <p className={styles.note}>{note}</p>
    </Board>
  );
}

/**
 * Lets a web address wrap before its ending, so "unicornmedispa.com" fits a
 * narrow box. The name stays whole unless it is wider than the box; then it
 * breaks at the zero-width space in the data.
 */
const breakable = (text: string) =>
  text.split(/([^\s.]+)(?=\.[a-z]{2,}\b)/).map((part, i) =>
    i % 2 ? (
      <Fragment key={i}>
        <span className={styles.host}>{part}</span>
        <wbr />
      </Fragment>
    ) : (
      part
    ),
  );

/** How the project ran: the phases along one line, and what each left behind. The planned phase is dashed. */
export function RoadmapBoard({ palette, roadmap: r }: { palette: Palette; roadmap: Roadmap }) {
  const done = r.phases.filter((p) => !p.planned).length;
  return (
    <Board palette={palette}>
      <div className={styles.road} style={{ '--done': done } as CSSProperties}>
        <p className={styles.span}>{r.total}</p>
        <p className={styles.span} data-planned="">
          {r.after}
        </p>
        <ol className={styles.phases}>
          {r.phases.map((p, i) => (
            <li key={p.title} className={styles.phase} data-planned={p.planned ? '' : undefined} data-last={i === done - 1 ? '' : undefined}>
              <strong className={styles.phaseName}>{p.title}</strong>
              <ul className={styles.did}>
                {p.did.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <p className={styles.out}>{breakable(p.out)}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className={styles.note}>{r.note}</p>
    </Board>
  );
}

/** Four phone and four desktop wireframes, each captioned in text. */
export function WireframeBoard({ palette, captions }: { palette: Palette; captions: WireCaptions }) {
  return (
    <Board palette={palette}>
      <ul className={styles.wires}>
        {captions.map((c, i) => {
          const phone = i < 4;
          const w = phone ? 130 : 240;
          const h = phone ? 250 : 168;
          return (
            <li key={c}>
              <figure className={styles.wire} data-kind={phone ? 'phone' : 'desk'}>
                <Screen palette={palette} viewBox={`-1 -1 ${w + 2} ${h + 2}`}>
                  <Wire x={0} y={0} w={w} h={h} kind={phone ? 'phone' : 'desk'} />
                </Screen>
                <figcaption>{c}</figcaption>
              </figure>
            </li>
          );
        })}
      </ul>
    </Board>
  );
}
