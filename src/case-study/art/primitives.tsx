import { createContext, useContext, useId, type ReactNode } from 'react';

/**
 * The shared drawing kit every case study's artwork is built from.
 *
 * Each project supplies a `Palette` lifted from its own live stylesheet; the
 * primitives below read it from context so a screen never hardcodes a colour.
 * Everything is inline SVG — the site takes no raster assets.
 */

export type Face = 'serif' | 'sans' | 'montserrat';

export type Palette = {
  /** Headlines and primary CTAs. */
  ink: string;
  /** Body copy. */
  body: string;
  /** The brand accent, as the client uses it. */
  accent: string;
  /** The accent deepened enough to read at small sizes. */
  accentDeep: string;
  /** Warm or tinted section ground. */
  ground: string;
  /** Card and page white. */
  paper: string;
  /** Hairlines and card borders. */
  line: string;
  /** Dark sections and stages. */
  night: string;
  /** Faces the client actually ships. */
  display: Face;
  ui: Face;
};

const FACE: Record<Face, string> = {
  serif: "'Playfair Display',serif",
  sans: "'Poppins',sans-serif",
  montserrat: "'Montserrat',sans-serif",
};

const FALLBACK: Palette = {
  ink: '#1a1a1a',
  body: '#505050',
  accent: '#888888',
  accentDeep: '#555555',
  ground: '#f5f5f5',
  paper: '#ffffff',
  line: '#ececec',
  night: '#101014',
  display: 'sans',
  ui: 'sans',
};

const PaletteContext = createContext<Palette>(FALLBACK);

export function usePalette() {
  return useContext(PaletteContext);
}

/** An SVG canvas that publishes its project's palette to everything inside it. */
export function Screen({
  palette,
  viewBox,
  children,
  slice = false,
}: {
  palette: Palette;
  viewBox: string;
  children: ReactNode;
  slice?: boolean;
}) {
  return (
    <PaletteContext.Provider value={palette}>
      <svg
        viewBox={viewBox}
        preserveAspectRatio={slice ? 'xMidYMid slice' : undefined}
        xmlns="http://www.w3.org/2000/svg"
      >
        {children}
      </svg>
    </PaletteContext.Provider>
  );
}

/* ------------------------------------------------------------------- atoms */

type TextProps = {
  x: number;
  y: number;
  children: string;
  size?: number;
  weight?: number;
  fill?: string;
  anchor?: 'start' | 'middle' | 'end';
  /** `display` uses the client's headline face, `ui` its interface face. */
  face?: 'display' | 'ui';
  spacing?: number;
  italic?: boolean;
  opacity?: number;
};

export function T({
  x,
  y,
  children,
  size = 10,
  weight = 400,
  fill,
  anchor = 'start',
  face = 'ui',
  spacing,
  italic = false,
  opacity,
}: TextProps) {
  const p = usePalette();
  return (
    <text
      x={x}
      y={y}
      fontFamily={FACE[face === 'display' ? p.display : p.ui]}
      fontSize={size}
      fontWeight={weight}
      fontStyle={italic ? 'italic' : undefined}
      fill={fill ?? p.ink}
      fillOpacity={opacity}
      textAnchor={anchor}
      letterSpacing={spacing}
    >
      {children}
    </text>
  );
}

/** A neutral placeholder run of text. */
export function Bar({
  x,
  y,
  w,
  h = 6,
  fill,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  fill?: string;
}) {
  const p = usePalette();
  return <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill ?? p.line} />;
}

export function Box({
  x,
  y,
  w,
  h,
  r = 10,
  fill,
  stroke,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  r?: number;
  fill?: string;
  stroke?: string;
}) {
  const p = usePalette();
  return (
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx={r}
      fill={fill ?? p.paper}
      stroke={stroke ?? p.line}
      strokeWidth="1"
    />
  );
}

export function Pill({
  x,
  y,
  w,
  h = 26,
  label,
  fill,
  color = '#fff',
  size = 9,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  fill?: string;
  color?: string;
  size?: number;
}) {
  const p = usePalette();
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={fill ?? p.ink} />
      <T x={x + w / 2} y={y + h / 2 + size / 2.6} size={size} weight={600} fill={color} anchor="middle">
        {label}
      </T>
    </>
  );
}

/** A tick in a soft accent disc — the "included / verified" mark. */
export function Check({ cx, cy, r = 7 }: { cx: number; cy: number; r?: number }) {
  const p = usePalette();
  return (
    <>
      <circle cx={cx} cy={cy} r={r} fill={p.accent} opacity="0.3" />
      <path
        d={`M${cx - 3.4} ${cy} l2.6 2.8 l4.6 -5.4`}
        stroke={p.ink}
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}

/* ---------------------------------------------------------------- browser UI */

export function SiteNav({
  brand,
  items,
  cta,
  w = 1200,
  brandMark = true,
}: {
  brand: string;
  items: string[];
  cta: string;
  w?: number;
  brandMark?: boolean;
}) {
  const p = usePalette();
  const gap = Math.min(92, (w - 420) / items.length);
  return (
    <>
      <rect x="0" y="0" width={w} height="54" fill={p.paper} />
      <line x1="0" y1="54" x2={w} y2="54" stroke={p.line} strokeWidth="1" />
      {brandMark && <circle cx="46" cy="27" r="11" fill={p.accent} opacity="0.3" />}
      <T x={brandMark ? 64 : 40} y={32} size={13} weight={700} face="display">
        {brand}
      </T>
      {items.map((item, i) => (
        <T key={item} x={250 + i * gap} y={31} size={9.5} fill={p.body}>
          {item}
        </T>
      ))}
      <Pill x={w - 160} y={14} w={134} h={26} label={cta} />
    </>
  );
}

export function MobileChrome({ brand, title }: { brand: string; title: string }) {
  const p = usePalette();
  return (
    <>
      <rect x="0" y="0" width="320" height="690" fill={p.paper} />
      <T x={22} y={26} size={8} weight={500} fill={p.body}>
        9:41
      </T>
      <Bar x={268} y={20} w={30} h={7} />
      <circle cx={30} cy={62} r={9} fill={p.accent} opacity="0.3" />
      <T x={44} y={67} size={11} weight={700} face="display">
        {brand}
      </T>
      <rect x={266} y={52} width={32} height={20} rx={5} fill={p.ground} />
      <rect x={273} y={59} width={18} height={1.6} rx={1} fill={p.body} />
      <rect x={273} y={63} width={18} height={1.6} rx={1} fill={p.body} />
      <T x={160} y={92} size={7.5} fill={p.body} anchor="middle">
        {title}
      </T>
      <line x1="0" y1="82" x2="320" y2="82" stroke={p.line} />
    </>
  );
}

export function MobileTabBar({ tabs }: { tabs: string[] }) {
  const p = usePalette();
  return (
    <>
      <rect x="0" y="632" width="320" height="58" fill={p.paper} />
      <line x1="0" y1="632" x2="320" y2="632" stroke={p.line} />
      {tabs.map((t, i) => (
        <g key={t}>
          <rect
            x={38 + i * 68}
            y={648}
            width={14}
            height={14}
            rx={4}
            fill={i === 0 ? p.ink : p.line}
          />
          <T x={45 + i * 68} y={676} size={7} anchor="middle" fill={i === 0 ? p.ink : p.body}>
            {t}
          </T>
        </g>
      ))}
    </>
  );
}

/* -------------------------------------------------------------- diagram kit */

type NodeVariant = 'root' | 'branch' | 'leaf' | 'end';

export function Node({
  x,
  y,
  w,
  h,
  label,
  variant = 'leaf',
  size = 9,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  variant?: NodeVariant;
  size?: number;
}) {
  const p = usePalette();
  const fill =
    variant === 'root'
      ? p.ink
      : variant === 'branch'
        ? p.ground
        : variant === 'end'
          ? p.accent
          : p.paper;
  const fillOpacity = variant === 'end' ? 0.22 : 1;
  const stroke = variant === 'root' ? p.ink : variant === 'end' ? p.accentDeep : p.line;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={6}
        fill={fill}
        fillOpacity={fillOpacity}
        stroke={stroke}
        strokeOpacity={variant === 'end' ? 0.4 : 1}
        strokeWidth="1"
      />
      <T
        x={x + w / 2}
        y={y + h / 2 + size / 3}
        size={size}
        weight={variant === 'root' || variant === 'branch' ? 600 : 400}
        fill={variant === 'root' ? p.paper : p.ink}
        anchor="middle"
        face={variant === 'root' ? 'display' : 'ui'}
      >
        {label}
      </T>
    </g>
  );
}

/** Elbow connector from the right edge of one node to the left edge of another. */
export function Elbow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const p = usePalette();
  const mid = x1 + (x2 - x1) / 2;
  return (
    <path d={`M${x1} ${y1} H${mid} V${y2} H${x2}`} fill="none" stroke={p.line} strokeWidth="1" />
  );
}

function Dots() {
  const p = usePalette();
  const id = useId();
  return (
    <>
      <defs>
        <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill={p.line} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </>
  );
}

export type IaGroup = { branch: string; leaves: string[] };

/**
 * The site-architecture tree: one root, N category branches, their pages, and
 * the conversion surfaces every branch funnels into. Sized so the whole thing
 * fits a single slide without the height clamp shrinking the labels.
 */
export function ArchitectureDiagram({
  root,
  groups,
  endpoints,
  note,
  palette,
}: {
  root: string;
  groups: IaGroup[];
  endpoints: string[];
  note: string;
  palette: Palette;
}) {
  const leafH = 18;
  const pitch = 22;
  const groupGap = 14;
  const leafX = 720;
  const leafW = 300;
  const branchX = 340;
  const branchW = 240;
  const branchH = 30;
  const endX = 1080;
  const endW = 210;

  let cursor = 20;
  const laid = groups.map((g) => {
    const top = cursor;
    const height = g.leaves.length * pitch - (pitch - leafH);
    cursor += height + groupGap;
    return { ...g, top, height, center: top + height / 2 };
  });
  const total = cursor + 26;
  const rootCenter = total / 2;
  const spread = 96;
  const first = -((endpoints.length - 1) / 2) * spread;

  return (
    <Screen palette={palette} viewBox={`0 0 1320 ${total}`}>
      <Dots />
      <Node x={40} y={rootCenter - 24} w={240} h={48} label={root} variant="root" size={11} />

      {laid.map((g) => (
        <g key={g.branch}>
          <Elbow x1={280} y1={rootCenter} x2={branchX} y2={g.center} />
          <Node
            x={branchX}
            y={g.center - branchH / 2}
            w={branchW}
            h={branchH}
            label={g.branch}
            variant="branch"
            size={9.5}
          />
          {g.leaves.map((leaf, i) => {
            const y = g.top + i * pitch;
            return (
              <g key={leaf}>
                <Elbow x1={branchX + branchW} y1={g.center} x2={leafX} y2={y + leafH / 2} />
                <Node x={leafX} y={y} w={leafW} h={leafH} label={leaf} size={8.5} />
              </g>
            );
          })}
        </g>
      ))}

      {endpoints.map((label, i) => {
        const y = rootCenter + first + i * spread;
        return (
          <g key={label}>
            <path
              d={`M${leafX + leafW} ${rootCenter} H${endX - 30} V${y} H${endX}`}
              fill="none"
              stroke={palette.accentDeep}
              strokeOpacity="0.35"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <Node x={endX} y={y - 14} w={endW} h={28} label={label} variant="end" size={9.5} />
          </g>
        );
      })}

      <T x={40} y={total - 12} size={9} fill={palette.body}>
        {note}
      </T>
    </Screen>
  );
}

export type FlowColumn = { title: string; items: string[] };

/** Left-to-right conversion flow: entry → landing → qualify → decide → outcome. */
export function FlowDiagram({
  columns,
  note,
  palette,
}: {
  columns: FlowColumn[];
  note: string;
  palette: Palette;
}) {
  const colW = 206;
  const gap = 36;
  const itemH = 30;
  const pitch = 40;
  const headY = 26;
  const topY = 56;
  const maxItems = Math.max(...columns.map((c) => c.items.length));
  const height = topY + maxItems * pitch + 40;
  const width = columns.length * colW + (columns.length - 1) * gap;

  return (
    <Screen palette={palette} viewBox={`0 0 ${width} ${height}`}>
      <Dots />
      {columns.map((col, ci) => {
        const x = ci * (colW + gap);
        const isEnd = ci === columns.length - 1;
        return (
          <g key={col.title}>
            <rect x={x} y={headY - 14} width={colW} height={22} rx={11} fill={palette.accent} opacity="0.2" />
            <T
              x={x + colW / 2}
              y={headY + 1}
              size={9}
              weight={600}
              fill={palette.accentDeep}
              anchor="middle"
              spacing={1.6}
            >
              {col.title.toUpperCase()}
            </T>
            {col.items.map((item, i) => {
              const y = topY + i * pitch;
              return (
                <g key={item}>
                  <Node
                    x={x}
                    y={y}
                    w={colW}
                    h={itemH}
                    label={item}
                    variant={isEnd ? 'end' : ci === 0 ? 'branch' : 'leaf'}
                    size={9}
                  />
                  {ci < columns.length - 1 && (
                    <Elbow
                      x1={x + colW}
                      y1={y + itemH / 2}
                      x2={x + colW + gap}
                      y2={topY + Math.min(i, columns[ci + 1].items.length - 1) * pitch + itemH / 2}
                    />
                  )}
                </g>
              );
            })}
          </g>
        );
      })}
      <T x={0} y={height - 12} size={9} fill={palette.body}>
        {note}
      </T>
    </Screen>
  );
}

/* --------------------------------------------------------------- wireframes */

type WireKind = 'phone' | 'desk';

function Wire({
  x,
  y,
  w,
  h,
  kind,
  caption,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: WireKind;
  caption: string;
}) {
  const p = usePalette();
  const grey = (o: number) => `rgba(120,120,120,${o})`;
  const pad = 10;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={kind === 'phone' ? 12 : 6}
        fill="#fff"
        stroke={grey(0.32)}
        strokeWidth="1.2"
      />
      {kind === 'phone' && (
        <rect x={x + w / 2 - 14} y={y + 6} width={28} height={4} rx={2} fill={grey(0.25)} />
      )}
      <rect
        x={x + pad}
        y={y + (kind === 'phone' ? 22 : 14)}
        width={w - pad * 2}
        height={h * 0.22}
        rx={4}
        fill={grey(0.08)}
        stroke={grey(0.22)}
        strokeDasharray="3 3"
      />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={x + pad}
          y={y + h * 0.32 + i * 12}
          width={(w - pad * 2) * (i === 2 ? 0.6 : 1)}
          height={5}
          rx={2.5}
          fill={grey(0.18)}
        />
      ))}
      {kind === 'desk'
        ? [0, 1, 2].map((i) => (
            <rect
              key={i}
              x={x + pad + i * ((w - pad * 2) / 3)}
              y={y + h * 0.56}
              width={(w - pad * 2) / 3 - 8}
              height={h * 0.24}
              rx={4}
              fill={grey(0.07)}
              stroke={grey(0.22)}
            />
          ))
        : [0, 1].map((i) => (
            <rect
              key={i}
              x={x + pad}
              y={y + h * 0.56 + i * 30}
              width={w - pad * 2}
              height={24}
              rx={5}
              fill={grey(0.07)}
              stroke={grey(0.22)}
            />
          ))}
      <rect x={x + pad} y={y + h - 26} width={w - pad * 2} height={16} rx={8} fill={grey(0.14)} stroke={grey(0.26)} />
      <T x={x + w / 2} y={y + h + 16} size={8.5} fill={p.body} anchor="middle">
        {caption}
      </T>
    </g>
  );
}

/**
 * Four phones and four desktop frames at low fidelity. Captions are the only
 * per-project part — the layout is deliberately the same everywhere, because
 * it's showing a process step, not a design.
 */
export function WireframeScatter({
  captions,
  palette,
}: {
  captions: [string, string, string, string, string, string, string, string];
  palette: Palette;
}) {
  return (
    <Screen palette={palette} viewBox="0 0 1180 470">
      <Wire x={20} y={40} w={130} h={250} kind="phone" caption={captions[0]} />
      <Wire x={176} y={90} w={130} h={250} kind="phone" caption={captions[1]} />
      <Wire x={332} y={40} w={130} h={250} kind="phone" caption={captions[2]} />
      <Wire x={488} y={90} w={130} h={250} kind="phone" caption={captions[3]} />
      <Wire x={648} y={56} w={240} h={200} kind="desk" caption={captions[4]} />
      <Wire x={648} y={296} w={240} h={140} kind="desk" caption={captions[5]} />
      <Wire x={914} y={56} w={246} h={200} kind="desk" caption={captions[6]} />
      <Wire x={914} y={296} w={246} h={140} kind="desk" caption={captions[7]} />
    </Screen>
  );
}

/* ---------------------------------------------------------------- backdrops */

/** Atmospheric dark panel behind the research quote. */
export function ResearchBackdrop({ palette }: { palette: Palette }) {
  const id = useId().replace(/:/g, '');
  return (
    <Screen palette={palette} viewBox="0 0 1200 620" slice>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={palette.night} />
          <stop offset="55%" stopColor={palette.accentDeep} stopOpacity="0.42" />
          <stop offset="100%" stopColor={palette.night} />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.38" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}grid`} width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="rgba(255,255,255,.05)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="1200" height="620" fill={palette.night} />
      <rect width="1200" height="620" fill={`url(#${id}bg)`} />
      <rect width="1200" height="620" fill={`url(#${id}grid)`} />
      <ellipse cx="240" cy="140" rx="380" ry="280" fill={`url(#${id}glow)`} />
      <ellipse cx="980" cy="520" rx="360" ry="260" fill={palette.accentDeep} opacity="0.16" />
      <path d="M0 500 L420 180 L840 560 L1200 260" fill="none" stroke="rgba(255,255,255,.08)" />
      <path d="M0 300 L340 620" fill="none" stroke="rgba(255,255,255,.06)" />
      <path d="M900 0 L1200 420" fill="none" stroke="rgba(255,255,255,.06)" />
    </Screen>
  );
}

/** Backdrop for the target-audience overlap slide. */
export function AudienceBackdrop({ palette }: { palette: Palette }) {
  const id = useId().replace(/:/g, '');
  return (
    <Screen palette={palette} viewBox="0 0 1200 560" slice>
      <defs>
        <linearGradient id={`${id}bg`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor={palette.night} />
          <stop offset="50%" stopColor={palette.accentDeep} stopOpacity="0.34" />
          <stop offset="100%" stopColor={palette.night} />
        </linearGradient>
        <radialGradient id={`${id}glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={palette.accent} stopOpacity="0.26" />
          <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1200" height="560" fill={palette.night} />
      <rect width="1200" height="560" fill={`url(#${id}bg)`} />
      {Array.from({ length: 26 }).map((_, i) => (
        <line
          key={i}
          x1={i * 52 - 200}
          y1="0"
          x2={i * 52}
          y2="560"
          stroke="rgba(255,255,255,.045)"
          strokeWidth="1"
        />
      ))}
      <ellipse cx="600" cy="280" rx="520" ry="330" fill={`url(#${id}glow)`} />
    </Screen>
  );
}

/** Dark stage the responsive device lineup stands on. */
export function DeviceStage({ palette }: { palette: Palette }) {
  const id = useId().replace(/:/g, '');
  return (
    <Screen palette={palette} viewBox="0 0 1200 560" slice>
      <defs>
        <radialGradient id={`${id}g`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor={palette.accentDeep} stopOpacity="0.55" />
          <stop offset="100%" stopColor={palette.night} />
        </radialGradient>
      </defs>
      <rect width="1200" height="560" fill={palette.night} />
      <rect width="1200" height="560" fill={`url(#${id}g)`} />
      <ellipse cx="600" cy="470" rx="440" ry="70" fill="#000" opacity="0.5" />
      <ellipse cx="600" cy="220" rx="420" ry="240" fill={palette.accent} opacity="0.14" />
    </Screen>
  );
}

/* ------------------------------------------------------------ delivery icons */

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.4,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 32 32" width="30" height="30" xmlns="http://www.w3.org/2000/svg">
      {children}
    </svg>
  );
}

export const IconDesktop = () => (
  <Icon>
    <rect x="4" y="6" width="24" height="16" rx="2" {...stroke} />
    <path d="M12 27h8M16 22v5" {...stroke} />
  </Icon>
);

export const IconMobile = () => (
  <Icon>
    <rect x="10" y="4" width="12" height="24" rx="3" {...stroke} />
    <path d="M14 7h4" {...stroke} />
  </Icon>
);

export const IconCalculator = () => (
  <Icon>
    <rect x="7" y="4" width="18" height="24" rx="3" {...stroke} />
    <rect x="11" y="8" width="10" height="5" rx="1" {...stroke} />
    <path d="M12 18h.01M16 18h.01M20 18h.01M12 23h.01M16 23h.01M20 23h.01" {...stroke} />
  </Icon>
);

export const IconCard = () => (
  <Icon>
    <rect x="3" y="7" width="26" height="18" rx="3" {...stroke} />
    <path d="M3 13h26M7 20h5" {...stroke} />
  </Icon>
);

export const IconTeam = () => (
  <Icon>
    <circle cx="12" cy="12" r="4" {...stroke} />
    <circle cx="22" cy="14" r="3" {...stroke} />
    <path d="M5 25c0-4 3.5-6 7-6s7 2 7 6M21 20c3 0 6 1.6 6 5" {...stroke} />
  </Icon>
);

export const IconArticles = () => (
  <Icon>
    <rect x="5" y="5" width="18" height="22" rx="2" {...stroke} />
    <path d="M23 9h4v16a2 2 0 0 1-2 2M9 11h10M9 16h10M9 21h6" {...stroke} />
  </Icon>
);

export const IconShield = () => (
  <Icon>
    <path d="M16 4l10 4v8c0 6-4.4 10-10 12-5.6-2-10-6-10-12V8z" {...stroke} />
    <path d="M11.5 16l3 3 6-6" {...stroke} />
  </Icon>
);

export const IconGlobe = () => (
  <Icon>
    <circle cx="16" cy="16" r="12" {...stroke} />
    <path d="M4 16h24M16 4c3.5 4 3.5 20 0 24M16 4c-3.5 4-3.5 20 0 24" {...stroke} />
  </Icon>
);

export const IconChart = () => (
  <Icon>
    <path d="M5 26V6M5 26h22" {...stroke} />
    <path d="M10 21v-6M16 21v-11M22 21v-8" {...stroke} />
  </Icon>
);

export const IconBook = () => (
  <Icon>
    <path d="M6 5h8a4 4 0 0 1 4 4v18a3 3 0 0 0-3-3H6z" {...stroke} />
    <path d="M26 5h-8a4 4 0 0 0-4 4v18a3 3 0 0 1 3-3h9z" {...stroke} />
  </Icon>
);

export const IconFlask = () => (
  <Icon>
    <path d="M13 4v9L6 25a2 2 0 0 0 1.8 3h16.4A2 2 0 0 0 26 25l-7-12V4" {...stroke} />
    <path d="M11 4h10M9.5 19h13" {...stroke} />
  </Icon>
);

export const IconMail = () => (
  <Icon>
    <rect x="3" y="7" width="26" height="18" rx="3" {...stroke} />
    <path d="M4 9l12 8 12-8" {...stroke} />
  </Icon>
);
