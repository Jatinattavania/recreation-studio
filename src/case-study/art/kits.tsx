import { useState, type CSSProperties, type ReactNode } from 'react';
import { ASAS } from './asas';
import { KGRE } from './kgre';
import { NGY } from './notGoneYet';
import { NIHTEK } from './nihtek';
import { FACE, type Palette } from './primitives';
import k from './kits.module.css';

/**
 * Working pieces of four client interfaces, rebuilt from the shipped pages in
 * the client's own colours and type: the actions, the proof, and one control
 * that can be pressed, as it can on the live site. (Unicorn's are in
 * `unicornKit.tsx`.)
 *
 * Copy is the client's own, read from their live site, except ASAS's service
 * lists, which come from the site architecture.
 */

type Buttons = { bg: string; ink: string; r: string; alt: string; altInk: string; altLine?: string };

function Kit({ p, b, on, onInk = '#ffffff', fact, children }: { p: Palette; b: Buttons; on: string; onInk?: string; fact?: string; children: ReactNode }) {
  const vars = {
    '--k-ink': p.ink,
    '--k-body': p.body,
    '--k-accent': p.accent,
    '--k-accent-deep': p.accentDeep,
    '--k-ground': p.ground,
    '--k-paper': p.paper,
    '--k-line': p.line,
    '--k-night': p.night,
    '--k-display': FACE[p.display],
    '--k-ui': FACE[p.ui],
    '--k-r': b.r,
    '--k-btn': b.bg,
    '--k-btn-ink': b.ink,
    '--k-alt': b.alt,
    '--k-alt-ink': b.altInk,
    '--k-alt-line': b.altLine ?? 'transparent',
    '--k-on': on,
    '--k-on-ink': onInk,
    '--k-fact': fact ?? p.ink,
  } as CSSProperties;
  return (
    <div className={k.kit} style={vars}>
      {children}
    </div>
  );
}

function Cell({ cap, wide, night, children }: { cap: string; wide?: boolean; night?: boolean; children: ReactNode }) {
  return (
    <div className={[k.cell, wide && k.wide].filter(Boolean).join(' ')} data-night={night ? '' : undefined}>
      <p className={k.cap}>{cap}</p>
      {children}
    </div>
  );
}

function Actions({ main, alt }: { main: string; alt: string }) {
  return (
    <div className={k.row}>
      <span className={k.button}>{main}</span>
      <span className={k.button} data-alt="">
        {alt}
      </span>
    </div>
  );
}

function Tabs({ label, items }: { label: string; items: { title: string; body: ReactNode }[] }) {
  const [on, setOn] = useState(0);
  return (
    <>
      <div className={k.tabs} role="group" aria-label={label}>
        {items.map((it, i) => (
          <button key={it.title} type="button" aria-pressed={i === on} onClick={() => setOn(i)}>
            {it.title}
          </button>
        ))}
      </div>
      <div className={k.panel} aria-live="polite">
        {items[on].body}
      </div>
    </>
  );
}

function Facts({ items }: { items: [string, string][] }) {
  return (
    <ul className={k.facts}>
      {items.map(([v, l]) => (
        <li key={l}>
          <b>{v}</b>
          {l}
        </li>
      ))}
    </ul>
  );
}

export function AsasKit() {
  return (
    <Kit p={ASAS} b={{ bg: ASAS.ink, ink: '#ffffff', r: '999px', alt: ASAS.accent, altInk: ASAS.ink }} on={ASAS.ink}>
      <Cell cap="Actions">
        <Actions main="Contact Us" alt="About Us" />
      </Cell>
      <Cell cap="Regulators">
        <Facts
          items={[
            ['DFSA', 'Dubai Financial Services Authority'],
            ['CMA', 'Capital Market Authority, Saudi Arabia'],
            ['SEBI', 'Securities and Exchange Board of India'],
          ]}
        />
      </Cell>
      <Cell cap="One door for each mandate" wide>
        <Tabs
          label="Mandates"
          items={[
            { title: 'Corporates', body: 'Capital raising, M&A advisory, IPO readiness, debt and structured finance.' },
            { title: 'Family Office', body: 'Wealth structuring, the Eton Solutions platform, succession and governance, consolidated reporting.' },
            { title: 'Private Wealth', body: 'Discretionary portfolios, advisory mandates, multi-bank reporting.' },
          ]}
        />
      </Cell>
    </Kit>
  );
}

export function KgreKit() {
  return (
    <Kit p={KGRE} b={{ bg: KGRE.ink, ink: '#ffffff', r: '3px', alt: KGRE.accent, altInk: KGRE.night }} on={KGRE.ink} fact={KGRE.accentDeep}>
      <Cell cap="Actions">
        <Actions main="Schedule a Consultation" alt="WhatsApp" />
      </Cell>
      <Cell cap="Firm figures">
        <Facts
          items={[
            ['17+', 'Years of experience'],
            ['200+', 'Properties sold'],
            ['150+', 'Clients serviced'],
          ]}
        />
      </Cell>
      <Cell cap="Six services, one practice" wide>
        <Tabs
          label="Services"
          items={[
            { title: 'International Real Estate', body: 'Unlock exclusive property investment opportunities worldwide.' },
            { title: 'Immigration Services', body: 'Simplify your relocation process with our comprehensive solutions.' },
            { title: 'Wealth Management', body: 'Secure and grow your wealth with our bespoke wealth management services.' },
            { title: 'Relocation Assistance', body: 'Make your move effortless with our expert relocation assistance.' },
            { title: 'Legal and Financial', body: 'Navigate the complexities of international investments with our legal and financial consultancy.' },
            { title: 'Concierge Services', body: 'Experience unparalleled convenience with our bespoke concierge services.' },
          ]}
        />
      </Cell>
    </Kit>
  );
}

const SIGNS = [
  'You’re tired of slow progress and wondering if you’ll ever feel like yourself again',
  'You’ve lost your identity and don’t know who you are post-stroke',
  'Depression, shame, or fear about your limitations keeps holding you back',
  'You need proof that life can still be joyful and meaningful',
  'You’re a caregiver desperate to know how to truly help your loved one',
];

export function NgyKit() {
  const [yes, setYes] = useState<number[]>([]);
  const toggle = (i: number) => setYes((v) => (v.includes(i) ? v.filter((n) => n !== i) : [...v, i]));
  return (
    <Kit p={NGY} b={{ bg: NGY.accent, ink: NGY.night, r: '4px', alt: 'transparent', altInk: NGY.accent, altLine: NGY.accent }} on={NGY.night} fact={NGY.accent}>
      <Cell cap="Actions" night>
        <Actions main="BUY ON AMAZON" alt="READ BOBBY’S STORY" />
      </Cell>
      <Cell cap="The proof, in three figures" night>
        <Facts
          items={[
            ['6.5 km', 'Walked daily'],
            ['17', 'Days to breakthrough'],
            ['1', 'Dream achieved'],
          ]}
        />
      </Cell>
      <Cell cap="Does any of this sound familiar?" wide>
        <div className={k.checks} role="group" aria-label="Does any of this sound familiar?">
          {SIGNS.map((t, i) => (
            <button key={t} type="button" aria-pressed={yes.includes(i)} onClick={() => toggle(i)}>
              <span className={k.box}>
                <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                  <path d="m3 8.4 3.2 3.2L13 4.8" />
                </svg>
              </span>
              {t}
            </button>
          ))}
        </div>
        <p className={k.panel} aria-live="polite">
          {yes.length ? 'If you answered YES, then Not Gone Yet will show you the way forward.' : 'Tick the ones that sound like you.'}
        </p>
      </Cell>
    </Kit>
  );
}

function Compare({ rows }: { rows: [string, string, string] }) {
  const names = ['Soy protein isolate', 'Whey protein isolate', 'NiHPRO® protein isolate'];
  return (
    <table className={k.compare}>
      <tbody>
        {names.map((n, i) => (
          <tr key={n} data-own={i === 2 ? '' : undefined}>
            <th scope="row">{n}</th>
            <td>{rows[i]}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const FREE_FROM = ['FODMAP Friendly', 'Allergen-Free', 'Lactose-Free', 'Soy-Free', 'Gluten-Free', 'Dairy-Free', 'GMO-Free'];

export function NihtekKit() {
  return (
    <Kit p={NIHTEK} b={{ bg: NIHTEK.ink, ink: '#ffffff', r: '8px', alt: '#ffffff', altInk: NIHTEK.ink, altLine: NIHTEK.line }} on={NIHTEK.ink}>
      <Cell cap="Actions">
        <Actions main="Learn More" alt="Download Brochure" />
      </Cell>
      <Cell cap="Free from all major allergens">
        <ul className={k.chips}>
          {FREE_FROM.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </Cell>
      <Cell cap="Hydrolyzed NiHPRO® isolate protein comparison" wide>
        <Tabs
          label="Compare by"
          items={[
            { title: 'Protein base', body: <Compare rows={['Plant-based protein', 'Animal-based protein', 'Premium new protein category']} /> },
            { title: 'Leucine content', body: <Compare rows={['7%', '11.5%', '10%']} /> },
          ]}
        />
      </Cell>
    </Kit>
  );
}
