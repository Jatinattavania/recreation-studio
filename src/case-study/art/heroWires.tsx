import type { ReactNode } from 'react';
import styles from './heroWires.module.css';

/*
 * The six homepages as wireframes, for the "before" side of the case-study
 * heroes. Each one is traced from the finished page's own screenshot, at the
 * screenshot's own size, so every block stands exactly where the real one
 * does and the two line up as the divider crosses them. They are drawings of
 * the shipped layout, not the project's early files, and the page says so.
 */

const INK = '#0a0a0a';
const SOFT = '#8a8a88';
const FILL = '#ececea';

type BoxProps = { x: number; y: number; w: number; h: number; r?: number };

/** A picture: a grey field with its diagonals, and what it shows. */
function Pic({ x, y, w, h, r = 0, note, at }: BoxProps & { note?: string; at?: [number, number] }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={FILL} stroke={INK} />
      <path d={`M${x + r * 0.3} ${y + r * 0.3} ${x + w - r * 0.3} ${y + h - r * 0.3}M${x + w - r * 0.3} ${y + r * 0.3} ${x + r * 0.3} ${y + h - r * 0.3}`} stroke={SOFT} />
      {note && <Note x={at?.[0] ?? x + w / 2} y={at?.[1] ?? y + h / 2}>{note}</Note>}
    </g>
  );
}

/** What a block is for, on a paper chip so the diagonals pass behind it. Hidden on phones. */
function Note({ x, y, children }: { x: number; y: number; children: string }) {
  const w = children.length * 11.4 + 32;
  return (
    <g className={styles.note}>
      <rect x={x - w / 2} y={y - 21} width={w} height={42} rx={21} fill="#fff" stroke={INK} />
      <text x={x} y={y + 7} textAnchor="middle" fontSize={21}>
        {children}
      </text>
    </g>
  );
}

/** Running text as bars, one per line. */
function Lines({ x, y, w, gap = 24, h = 9, center }: { x: number; y: number; w: number[]; gap?: number; h?: number; center?: boolean }) {
  return (
    <g fill="#c9c9c6">
      {w.map((n, i) => (
        <rect key={i} x={center ? x - n / 2 : x} y={y + i * gap} width={n} height={h} rx={h / 2} />
      ))}
    </g>
  );
}

/** The page's own headline, in plain type at its real size. */
function Head({ x, y, size, lines, gap, center, w }: { x: number; y: number; size: number; lines: string[]; gap: number; center?: boolean; w?: number[] }) {
  return (
    <g fontSize={size} fontWeight={500} fill={INK} textAnchor={center ? 'middle' : 'start'}>
      {lines.map((l, i) => (
        <text key={l} x={x} y={y + i * gap} textLength={w?.[i]} lengthAdjust="spacingAndGlyphs">
          {l}
        </text>
      ))}
    </g>
  );
}

function Btn({ x, y, w, h, r = 4, solid }: BoxProps & { solid?: boolean }) {
  const bw = w * 0.56;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={solid ? INK : '#fff'} stroke={INK} />
      <rect x={x + (w - bw) / 2} y={y + h / 2 - 4} width={bw} height={8} rx={4} fill={solid ? '#fff' : INK} />
    </g>
  );
}

/** Menu items as short bars: [x, width]. */
const Nav = ({ y, items }: { y: number; items: [number, number][] }) => (
  <g fill={INK}>
    {items.map(([x, w]) => (
      <rect key={x} x={x} y={y - 4} width={w} height={8} rx={4} />
    ))}
  </g>
);

const Logo = ({ x, y, w, h }: BoxProps) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={4} fill="#fff" stroke={INK} />
    <rect x={x + 14} y={y + h / 2 - 5} width={w - 28} height={10} rx={5} fill={INK} />
  </g>
);

const Dot = ({ x, y, r }: { x: number; y: number; r: number }) => <circle cx={x} cy={y} r={r} fill="#fff" stroke={INK} />;

const WIRES: Record<string, { h: number; w?: number; page: ReactNode }> = {
  'unicorn-medi-spa': {
    h: 834,
    page: (
      <>
        <Logo x={180} y={18} w={154} h={42} />
        <Nav y={38} items={[[669, 40], [726, 83], [830, 70], [921, 59], [1001, 66], [1084, 40], [1140, 123]]} />
        <Btn x={1288} y={14} w={134} h={48} r={24} solid />
        <Head x={221} y={119} size={42} gap={49} lines={['Look Better. Feel Better.', 'Trusted Since 1993']} w={[430, 347]} />
        <Lines x={221} y={203} w={[477, 308]} gap={25} />
        <path d="M285 275h148q64 0 64 64v148q0 44-46 52l-154 33q-76 12-76-56V339q0-64 64-64Z" fill={FILL} stroke={INK} />
        <path d="M571 275h148q64 0 64 64v148q0 44-46 52l-154 33q-76 12-76-56V339q0-64 64-64Z" fill={FILL} stroke={INK} />
        <path d="m267 584 154-37q76-12 76 56v168q0 62-62 62H285q-64 0-64-64V642q0-46 46-58Z" fill={FILL} stroke={INK} />
        <path d="m553 584 154-37q76-12 76 56v168q0 62-62 62H571q-64 0-64-64V642q0-46 46-58Z" fill={FILL} stroke={INK} />
        <path d="M240 294 478 520M478 294 240 556M526 294 764 520M764 294 526 556M240 610 478 816M478 566 240 816M526 610 764 816M764 566 526 816" stroke={SOFT} />
        <Note x={502} y={556}>Four treatments, in pictures</Note>
        <rect x={873} y={198} width={450} height={525} rx={20} fill="#fff" stroke={INK} />
        <Head x={1098} y={242} size={32} gap={0} center lines={['Book Your Consultation']} w={[313]} />
        <Lines x={1098} y={272} w={[383, 158]} gap={20} h={8} center />
        <Lines x={911} y={352} w={[72]} h={8} />
        <Lines x={911} y={401} w={[70]} h={8} />
        <Lines x={911} y={450} w={[70]} h={8} />
        <Lines x={1040} y={450} w={[24]} h={8} />
        <Lines x={911} y={498} w={[40]} h={8} />
        <Lines x={911} y={548} w={[100]} h={8} />
        <Lines x={911} y={597} w={[74]} h={8} />
        <path d="M899 373h400M899 422h400M899 470h120M1026 470h273M899 519h400M899 568h400M899 638h400" stroke={INK} />
        <Btn x={1003} y={669} w={191} h={35} solid />
        {[332, 365, 398, 432, 466, 499].map((y) => <Dot key={y} x={17} y={y} r={9} />)}
        <Dot x={1556} y={770} r={17} />
      </>
    ),
  },
  'asas-capital': {
    h: 980,
    page: (
      <>
        <Pic x={0} y={0} w={1600} h={900} note="One film, full width" at={[1366, 300]} />
        <path d="M0 625h1600" stroke={SOFT} />
        <path d="M803 625V290h6V200h10v-95l13-30 12 30v95h2v90h6v335Z" fill="#fff" stroke={INK} />
        <Logo x={84} y={12} w={160} h={58} />
        <Nav y={37} items={[[626, 79], [745, 90], [889, 94]]} />
        <Btn x={1389} y={17} w={128} h={41} r={20} solid />
        <Head x={85} y={428} size={70} gap={80} lines={['Building Wealth.', 'Preserving Legacy.']} w={[505, 573]} />
        <rect x={1385} y={743} width={208} height={94} rx={8} fill="#fff" stroke={INK} />
        <Lines x={1398} y={768} w={[134, 153, 30]} gap={20} h={8} />
        <Dot x={1568} y={868} r={25} />
      </>
    ),
  },
  'krypton-global-re': {
    h: 838,
    page: (
      <>
        <Pic x={0} y={0} w={1600} h={748} note="One interior, full width" at={[1340, 150]} />
        <Logo x={214} y={10} w={228} h={40} />
        <Nav y={29} items={[[823, 38], [896, 41], [971, 60], [1065, 115], [1214, 51], [1299, 72]]} />
        <Lines x={800} y={178} w={[190]} h={8} center />
        <rect x={300} y={206} width={1000} height={284} fill={FILL} />
        <Head
          x={800}
          y={255}
          size={40}
          gap={57}
          center
          lines={['YOUR TRUSTED PARTNER FOR INTERNATIONAL', 'REAL ESTATE AND GLOBAL LIFESTYLE SOLUTIONS']}
          w={[906, 940]}
        />
        <Lines x={800} y={346} w={[780, 793, 815, 828, 814, 752]} gap={23} center />
        {[
          { x: 409, a: '01 | GLOBAL REAL ESTATE', b: 'EXCELLENCE', aw: 212, bw: 109, l: [224, 234, 40] },
          { x: 674, a: '02 | SEAMLESS', b: 'IMMIGRATION SOLUTIONS', aw: 120, bw: 231, l: [218, 225, 139] },
          { x: 941, a: '03 | STRATEGIC INVESTMENT', b: 'OPPORTUNITIES', aw: 248, bw: 139, l: [204, 208, 233, 73] },
        ].map((c) => (
          <g key={c.x}>
            <rect x={c.x - 14} y={568} width={264} height={146} rx={6} fill="#fff" stroke={INK} />
            <Head x={c.x} y={596} size={18} gap={20} lines={[c.a, c.b]} w={[c.aw, c.bw]} />
            <Lines x={c.x} y={629} w={c.l} gap={20} h={8} />
          </g>
        ))}
        <Pic x={0} y={790} w={800} h={60} />
        <Dot x={1553} y={794} r={23} />
      </>
    ),
  },
  'amblitz-design': {
    w: 1200,
    h: 760,
    page: (
      <>
        <Pic x={0} y={0} w={1200} h={620} note="One room, full width" at={[1010, 190]} />
        <Logo x={60} y={20} w={150} h={36} />
        <Nav y={38} items={[[520, 44], [592, 52], [674, 60], [764, 62], [856, 54]]} />
        <Btn x={1020} y={18} w={124} h={38} r={3} solid />
        <rect x={300} y={226} width={600} height={180} fill={FILL} />
        <Head x={600} y={288} size={58} gap={64} center lines={['Crafting Luxurious', 'Living Spaces']} />
        <Lines x={600} y={388} w={[380]} h={8} center />
        <Btn x={452} y={440} w={148} h={40} solid />
        <Btn x={616} y={440} w={148} h={40} />
        <Lines x={80} y={670} w={[190]} h={8} />
        {[0, 1, 2].map((i) => <Pic key={i} x={80 + i * 356} y={696} w={330} h={90} />)}
      </>
    ),
  },
  'not-gone-yet': {
    h: 832,
    page: (
      <>
        <Head x={301} y={38} size={17} gap={0} lines={['Not Gone Yet']} w={[110]} />
        <Nav y={32} items={[[872, 40], [938, 89], [1053, 86]]} />
        <Btn x={1165} y={18} w={125} h={27} solid />
        <Lines x={301} y={144} w={[114]} h={8} />
        <Head x={301} y={255} size={94} gap={94} lines={['Not Gone', 'Yet']} w={[437, 157]} />
        <Lines x={301} y={391} w={[548, 132]} gap={27} h={12} />
        <Lines x={301} y={458} w={[408, 392, 58]} gap={24} />
        <Lines x={301} y={562} w={[420, 390, 100]} gap={19} h={7} />
        <Btn x={301} y={648} w={159} h={44} solid />
        <Btn x={474} y={648} w={188} h={44} />
        <path d="M1101 68 1544 105 1538 730 1102 768Z" fill={FILL} stroke={INK} />
        <path d="M1101 68 1538 730M1544 105 1102 768" stroke={SOFT} />
        <Note x={1322} y={418}>The book, face on</Note>
        <path d="M805 790v14m-5-5 5 5 5-5" fill="none" stroke={INK} />
        <Dot x={1560} y={799} r={15} />
      </>
    ),
  },
  nihtek: {
    h: 798,
    page: (
      <>
        <Pic x={0} y={0} w={1600} h={610} note="A film of the science at work" at={[1346, 300]} />
        <Logo x={219} y={8} w={62} h={50} />
        <Btn x={1092} y={13} w={177} h={40} r={6} solid />
        <path d="M1292 26h21M1292 32h21M1292 39h21" stroke={INK} />
        <Dot x={1355} y={33} r={9} />
        <rect x={590} y={236} width={390} height={88} fill={FILL} />
        <Head x={785} y={300} size={68} gap={0} center lines={['The Hydra']} w={[342]} />
        <rect x={0} y={610} width={1600} height={188} fill="#fff" stroke={INK} />
        <Head x={797} y={709} size={42} gap={0} center lines={['Our Branded Ingredients']} w={[511]} />
        <Lines x={797} y={743} w={[1030, 940, 100]} gap={23} center />
      </>
    ),
  },
};

/** The homepage of a case study as a wireframe, the same size and shape as its screenshot. */
export function HeroWire({ slug, title }: { slug: string; title: string }) {
  const wire = WIRES[slug];
  if (!wire) return null;
  const w = wire.w ?? 1600;
  return (
    <svg
      className={styles.wire}
      viewBox={`0 0 ${w} ${wire.h}`}
      role="img"
      aria-label={`The ${title} homepage as a wireframe, traced from the finished page`}
    >
      <rect width={w} height={wire.h} fill="#fff" />
      {wire.page}
    </svg>
  );
}
