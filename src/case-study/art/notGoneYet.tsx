import {
  ArchitectureDiagram,
  AudienceBackdrop,
  Bar,
  Box,
  Check,
  DeviceStage,
  FlowDiagram,
  MobileTabBar,
  Pill,
  ResearchBackdrop,
  Screen,
  T,
  WireframeScatter,
  type Palette,
} from './primitives';
import { PhoneFrame, PhoneRow } from './frames';
import styles from '../CaseStudy.module.css';

/**
 * Not Gone Yet — screens, diagrams and composites.
 *
 * The live site is dark: near-black ground, warm cream text, a signal yellow for
 * every call to action and a soft blue for section eyebrows. Poppins throughout.
 *
 * Two palettes are needed here where the other case studies want one. The screens
 * and backdrops are dark, but the architecture and flow diagrams sit on the case
 * study's *white* slides, so they take a light variant of the same brand colours.
 */
export const NGY: Palette = {
  ink: '#FEFDF8',
  body: '#8C93A1',
  accent: '#FBD457',
  /* Backdrops mix this into their dark fields, so it is the deep end of the
     site's blue rather than the light section eyebrow (BLUE, below). */
  accentDeep: '#1E3A5F',
  ground: '#151B25',
  paper: '#0D1117',
  line: '#252D3A',
  night: '#080C12',
  display: 'sans',
  ui: 'sans',
};

const NGY_DOC: Palette = {
  ink: '#1A1A2E',
  body: '#5A6270',
  accent: '#FBD457',
  accentDeep: '#8A6A00',
  ground: '#FDF7E3',
  paper: '#FFFFFF',
  line: '#E8E3D2',
  night: '#0D1117',
  display: 'sans',
  ui: 'sans',
};

const BLUE = '#76A9D4';
const TABS = ['Story', 'Inside', 'Bobby', 'Buy'];

function DarkNav({ w = 1200 }: { w?: number }) {
  return (
    <>
      <rect x="0" y="0" width={w} height="54" fill={NGY.paper} />
      <T x={40} y={33} size={13} weight={700}>
        Not Gone Yet
      </T>
      {["STORY", "WHAT'S INSIDE", 'ABOUT BOBBY'].map((item, i) => (
        <T key={item} x={w - 470 + i * 132} y={32} size={9} fill={NGY.ink} spacing={0.8}>
          {item}
        </T>
      ))}
      <rect x={w - 176} y={16} width={144} height={26} rx={4} fill={NGY.accent} />
      <T x={w - 104} y={33} size={8.5} weight={700} fill="#1A1A2E" anchor="middle" spacing={0.6}>
        BUY ON AMAZON
      </T>
    </>
  );
}

/** The book, standing at an angle — the live hero's centrepiece. */
function BookCover({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <defs>
        <linearGradient id="ngy-cover" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#F0B429" />
          <stop offset="55%" stopColor="#E8A317" />
          <stop offset="100%" stopColor="#5E8FB8" />
        </linearGradient>
      </defs>
      {/* pages / spine */}
      <path d={`M${x} ${y + 14} L${x + 16} ${y} L${x + 16} ${y + h} L${x} ${y + h - 12} Z`} fill="#C9CDD4" />
      <rect x={x + 16} y={y} width={w} height={h} fill="url(#ngy-cover)" />
      <T x={x + 34} y={y + 40} size={h * 0.032} fill="#3A2A05">
        A Memoir of Stroke, Survival, and
      </T>
      <T x={x + 34} y={y + 58} size={h * 0.032} fill="#3A2A05">
        the Uneven Road Back to Myself
      </T>
      <T x={x + w / 2 + 16} y={y + h * 0.34} size={h * 0.12} weight={800} fill="#FEFDF8" anchor="middle">
        NOT
      </T>
      <T x={x + w / 2 + 16} y={y + h * 0.47} size={h * 0.12} weight={800} fill="#FEFDF8" anchor="middle">
        GONE
      </T>
      <T x={x + w / 2 + 16} y={y + h * 0.6} size={h * 0.12} weight={800} fill="#FEFDF8" anchor="middle">
        YET
      </T>
      {/* scrubs + stethoscope hint */}
      <path
        d={`M${x + w / 2 - 34} ${y + h * 0.68} l34 -10 l34 10 l-8 ${h * 0.22} l-52 0 Z`}
        fill="#8FB8D8"
      />
      <path
        d={`M${x + w / 2 - 4} ${y + h * 0.66} a18 12 0 0 1 40 6`}
        fill="none"
        stroke="#22303F"
        strokeWidth={h * 0.008}
      />
      <T x={x + w / 2 + 16} y={y + h * 0.95} size={h * 0.042} fill="#22303F" anchor="middle">
        Dr. Ramandeep Chaggar
      </T>
    </>
  );
}

/* ------------------------------------------------------------------- desktop */

export function HomeScreen() {
  return (
    <Screen palette={NGY} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={NGY.paper} />
      <DarkNav />
      <ellipse cx="900" cy="360" rx="380" ry="320" fill={NGY.accent} opacity="0.05" />

      <T x={72} y={148} size={10.5} weight={700} fill={BLUE} spacing={1.2}>
        01 — The Memoir
      </T>
      <T x={72} y={230} size={64} weight={800} spacing={-2}>
        Not Gone
      </T>
      <T x={72} y={300} size={64} weight={800} fill={NGY.accent} spacing={-2}>
        Yet
      </T>
      <T x={72} y={348} size={17} weight={500} italic>
        What If Your Stroke Could Make You Stronger
      </T>
      <T x={72} y={374} size={17} weight={500}>
        Than You Were Before?
      </T>
      <T x={72} y={412} size={12} fill={NGY.body}>
        You survived your stroke. Now, here is the roadmap to reclaiming your life
      </T>
      <T x={72} y={432} size={12} fill={NGY.body}>
        and finding strength in the new normal.
      </T>
      <T x={72} y={476} size={9.5} fill={NGY.body}>
        An inspirational memoir for readers searching for rehab success stories,
      </T>
      <T x={72} y={492} size={9.5} fill={NGY.body}>
        recovery mindset, neuro recovery and real resilience stories.
      </T>

      <rect x={72} y={524} width={176} height={44} rx={4} fill={NGY.accent} />
      <T x={160} y={551} size={10} weight={700} fill="#1A1A2E" anchor="middle" spacing={0.8}>
        BUY ON AMAZON
      </T>
      <rect x={264} y={524} width={196} height={44} rx={4} fill="none" stroke={NGY.line} strokeWidth="1.5" />
      <T x={362} y={551} size={10} weight={700} anchor="middle" spacing={0.8}>
        READ BOBBY’S STORY
      </T>

      <BookCover x={700} y={104} w={330} h={560} />
      <T x={600} y={730} size={13} fill={NGY.accent} anchor="middle">
        ↓
      </T>
    </Screen>
  );
}

export function StoryScreen() {
  const beats: [string, string, string][] = [
    ['Before', 'A working doctor', 'Practising medicine, raising a family, entirely unremarkable — until it wasn’t.'],
    ['The Stroke', 'The morning everything stopped', 'What a stroke actually feels like from the inside, told without euphemism.'],
    ['Rehab', 'The uneven road', 'Progress that arrives in inches and disappears overnight. The part nobody photographs.'],
    ['The New Normal', 'Not gone yet', 'Rebuilding an identity that no longer fits the old shape — and deciding that is survivable.'],
  ];
  return (
    <Screen palette={NGY} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={NGY.ground} />
      <DarkNav />
      <T x={600} y={128} size={10.5} weight={700} fill={BLUE} anchor="middle" spacing={1.2}>
        02 — The Story
      </T>
      <T x={600} y={182} size={38} weight={800} anchor="middle" spacing={-1.2}>
        Four chapters of the same year
      </T>

      {/* the EKG line that runs through the site as a recovery motif */}
      <path
        d="M72 250 H240 l16 -30 l18 60 l16 -30 H520 l16 -34 l20 68 l16 -34 H900 l16 -26 l18 52 l16 -26 H1128"
        fill="none"
        stroke={NGY.accent}
        strokeWidth="1.5"
        opacity="0.55"
      />

      {beats.map(([tag, title, body], i) => (
        <g key={tag}>
          <Box x={72 + i * 268} y={296} w={244} h={252} r={10} fill={NGY.paper} stroke={NGY.line} />
          <rect x={96 + i * 268} y={324} width={64} height={20} rx={10} fill={NGY.accent} opacity="0.22" />
          <T x={128 + i * 268} y={338} size={7.5} weight={700} fill={NGY.accent} anchor="middle" spacing={0.8}>
            {tag.toUpperCase()}
          </T>
          <T x={96 + i * 268} y={384} size={14} weight={700}>
            {title.length > 20 ? title.slice(0, 20) : title}
          </T>
          {title.length > 20 && (
            <T x={96 + i * 268} y={404} size={14} weight={700}>
              {title.slice(20)}
            </T>
          )}
          <Bar x={96 + i * 268} y={424} w={196} fill={NGY.line} />
          <Bar x={96 + i * 268} y={440} w={196} fill={NGY.line} />
          <Bar x={96 + i * 268} y={456} w={140} fill={NGY.line} />
          <T x={96 + i * 268} y={498} size={8.5} fill={NGY.body}>
            {body.slice(0, 34)}
          </T>
          <T x={96 + i * 268} y={514} size={8.5} fill={NGY.body}>
            {body.slice(34, 68)}
          </T>
        </g>
      ))}

      <rect x={72} y={594} width={1056} height={110} rx={10} fill={NGY.accent} opacity="0.1" />
      <T x={600} y={640} size={19} weight={500} anchor="middle">
        “Recovery is not a straight line, and nobody tells you that
      </T>
      <T x={600} y={668} size={19} weight={500} anchor="middle">
        while you are still inside it.”
      </T>
      <T x={600} y={692} size={9} fill={NGY.body} anchor="middle">
        — from Chapter 6
      </T>
    </Screen>
  );
}

export function InsideScreen() {
  const chapters: [string, string][] = [
    ['Invisible illness', 'Why the hardest damage is the part nobody can see.'],
    ['Family caregiving', 'What the people around you carry, and rarely say.'],
    ['The rehab grind', 'Small wins, honest setbacks, and the mindset that survives both.'],
    ['Going back to work', 'Returning to a profession that assumes you are the person who left.'],
    ['Identity after stroke', 'Rebuilding a self that no longer matches the old description.'],
    ['The new normal', 'Not a lesser life — a different one, chosen deliberately.'],
  ];
  return (
    <Screen palette={NGY} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={NGY.paper} />
      <DarkNav />
      <T x={72} y={128} size={10.5} weight={700} fill={BLUE} spacing={1.2}>
        03 — What’s Inside
      </T>
      <T x={72} y={182} size={36} weight={800} spacing={-1.2}>
        What you will actually find in it
      </T>
      <T x={72} y={212} size={11.5} fill={NGY.body}>
        No toxic positivity, no miracle arc — a doctor’s honest account of the year after.
      </T>

      {chapters.map(([title, body], i) => {
        const x = 72 + (i % 3) * 356;
        const y = 250 + Math.floor(i / 3) * 210;
        return (
          <g key={title}>
            <Box x={x} y={y} w={332} h={186} r={10} fill={NGY.ground} stroke={NGY.line} />
            <T x={x + 26} y={y + 48} size={22} weight={800} fill={NGY.accent} opacity={0.5}>
              {`0${i + 1}`}
            </T>
            <T x={x + 26} y={y + 88} size={15} weight={700}>
              {title}
            </T>
            <T x={x + 26} y={y + 116} size={9.5} fill={NGY.body}>
              {body.slice(0, 40)}
            </T>
            <T x={x + 26} y={y + 132} size={9.5} fill={NGY.body}>
              {body.slice(40)}
            </T>
            <rect x={x + 26} y={y + 152} width={26} height={2} fill={NGY.accent} />
          </g>
        );
      })}

      <rect x={72} y={686} width={1056} height={62} rx={6} fill={NGY.accent} />
      <T x={600} y={723} size={12} weight={700} fill="#1A1A2E" anchor="middle" spacing={0.8}>
        READ THE FIRST CHAPTER FREE →
      </T>
    </Screen>
  );
}

export function AboutScreen() {
  return (
    <Screen palette={NGY} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={NGY.ground} />
      <DarkNav />

      <rect x="0" y="54" width="520" height="500" fill={NGY.paper} />
      <ellipse cx="260" cy="300" rx="150" ry="180" fill={BLUE} opacity="0.2" />
      <circle cx="260" cy="252" r="54" fill={BLUE} opacity="0.4" />
      <path d="M170 424 a90 90 0 0 1 180 0 z" fill={BLUE} opacity="0.4" />

      <T x={584} y={134} size={10.5} weight={700} fill={BLUE} spacing={1.2}>
        04 — About Bobby
      </T>
      <T x={584} y={192} size={38} weight={800} spacing={-1.2}>
        Dr. Ramandeep
      </T>
      <T x={584} y={238} size={38} weight={800} spacing={-1.2}>
        “Bobby” Chaggar
      </T>
      <T x={584} y={270} size={11.5} fill={NGY.accent}>
        Doctor · Stroke survivor · Author · Australia
      </T>
      {[0, 1, 2, 3].map((r) => (
        <Bar key={r} x={584} y={306 + r * 20} w={r === 3 ? 300 : 500} fill={NGY.line} />
      ))}
      {['Still practising, still recovering', 'Writes for survivors and the people caring for them', 'Speaks on neuro recovery and the new normal'].map(
        (item, i) => (
          <g key={item}>
            <Check cx={592} cy={412 + i * 28} r={6} />
            <T x={608} y={415 + i * 28} size={10} fill={NGY.body}>
              {item}
            </T>
          </g>
        ),
      )}
      <rect x={584} y={492} width={176} height={40} rx={4} fill={NGY.accent} />
      <T x={672} y={517} size={9.5} weight={700} fill="#1A1A2E" anchor="middle" spacing={0.8}>
        BUY ON AMAZON
      </T>

      <T x={600} y={614} size={10.5} weight={700} fill={BLUE} anchor="middle" spacing={1.2}>
        FOR SURVIVORS, CAREGIVERS AND CLINICIANS
      </T>
      {(['Stroke survivors', 'Family caregivers', 'Healthcare workers', 'Anyone rebuilding'] as string[]).map(
        (t, i) => (
          <g key={t}>
            <Box x={72 + i * 270} y={640} w={250} h={64} r={8} fill={NGY.paper} stroke={NGY.line} />
            <T x={197 + i * 270} y={678} size={11} weight={600} anchor="middle">
              {t}
            </T>
          </g>
        ),
      )}
      <T x={600} y={746} size={9.5} fill={NGY.body} anchor="middle">
        Four readerships, one book — the site names all four rather than assuming the first.
      </T>
    </Screen>
  );
}

/* -------------------------------------------------------------------- mobile */

function MobileDarkChrome({ title }: { title: string }) {
  return (
    <>
      <rect x="0" y="0" width="320" height="690" fill={NGY.paper} />
      <T x={22} y={26} size={8} weight={500} fill={NGY.body}>
        9:41
      </T>
      <Bar x={268} y={20} w={30} h={7} fill={NGY.line} />
      <T x={22} y={66} size={10.5} weight={700}>
        Not Gone Yet
      </T>
      <rect x={266} y={52} width={32} height={20} rx={4} fill={NGY.ground} />
      <rect x={273} y={59} width={18} height={1.6} rx={1} fill={NGY.ink} />
      <rect x={273} y={63} width={18} height={1.6} rx={1} fill={NGY.ink} />
      <T x={160} y={92} size={7.5} fill={NGY.body} anchor="middle">
        {title}
      </T>
      <line x1="0" y1="82" x2="320" y2="82" stroke={NGY.line} />
    </>
  );
}

export function MobileHome() {
  return (
    <Screen palette={NGY} viewBox="0 0 320 690">
      <MobileDarkChrome title="notgoneyet.au" />
      <ellipse cx="270" cy="330" rx="150" ry="180" fill={NGY.accent} opacity="0.06" />
      <T x={22} y={128} size={7.5} weight={700} fill={BLUE} spacing={0.8}>
        01 — The Memoir
      </T>
      <T x={22} y={172} size={32} weight={800} spacing={-1}>
        Not Gone
      </T>
      <T x={22} y={208} size={32} weight={800} fill={NGY.accent} spacing={-1}>
        Yet
      </T>
      <T x={22} y={234} size={9.5} weight={500}>
        What if your stroke could make you
      </T>
      <T x={22} y={250} size={9.5} weight={500}>
        stronger than you were before?
      </T>
      <BookCover x={78} y={278} w={170} h={280} />
      <rect x={22} y={584} width={276} height={36} rx={4} fill={NGY.accent} />
      <T x={160} y={607} size={9} weight={700} fill="#1A1A2E" anchor="middle" spacing={0.8}>
        BUY ON AMAZON
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileStory() {
  const beats: [string, string][] = [
    ['BEFORE', 'A working doctor'],
    ['THE STROKE', 'The morning everything stopped'],
    ['REHAB', 'The uneven road'],
    ['NEW NORMAL', 'Not gone yet'],
  ];
  return (
    <Screen palette={NGY} viewBox="0 0 320 690">
      <MobileDarkChrome title="The Story" />
      <rect x="0" y="102" width="320" height="530" fill={NGY.ground} />
      <T x={22} y={136} size={7.5} weight={700} fill={BLUE} spacing={0.8}>
        02 — The Story
      </T>
      <T x={22} y={168} size={20} weight={800} spacing={-0.6}>
        Four chapters of
      </T>
      <T x={22} y={192} size={20} weight={800} spacing={-0.6}>
        the same year
      </T>
      <path
        d="M22 218 H92 l8 -14 l10 28 l8 -14 H196 l8 -16 l10 32 l8 -16 H298"
        fill="none"
        stroke={NGY.accent}
        strokeWidth="1.2"
        opacity="0.55"
      />
      {beats.map(([tag, title], i) => (
        <g key={tag}>
          <Box x={16} y={240 + i * 84} w={288} h={70} r={8} fill={NGY.paper} stroke={NGY.line} />
          <rect x={34} y={258 + i * 84} width={68} height={16} rx={8} fill={NGY.accent} opacity="0.22" />
          <T x={68} y={269 + i * 84} size={6.5} weight={700} fill={NGY.accent} anchor="middle" spacing={0.6}>
            {tag}
          </T>
          <T x={34} y={296 + i * 84} size={11} weight={700}>
            {title.length > 26 ? `${title.slice(0, 26)}…` : title}
          </T>
        </g>
      ))}
      <rect x={16} y={588} width={288} height={34} rx={6} fill={NGY.accent} opacity="0.14" />
      <T x={160} y={609} size={8.5} fill={NGY.accent} anchor="middle">
        “Recovery is not a straight line.”
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileInside() {
  const chapters = [
    'Invisible illness',
    'Family caregiving',
    'The rehab grind',
    'Going back to work',
    'Identity after stroke',
    'The new normal',
  ];
  return (
    <Screen palette={NGY} viewBox="0 0 320 690">
      <MobileDarkChrome title="What's Inside" />
      <T x={22} y={130} size={7.5} weight={700} fill={BLUE} spacing={0.8}>
        03 — What’s Inside
      </T>
      <T x={22} y={162} size={19} weight={800} spacing={-0.6}>
        What is actually
      </T>
      <T x={22} y={186} size={19} weight={800} spacing={-0.6}>
        in the book
      </T>
      {chapters.map((title, i) => (
        <g key={title}>
          <Box x={16} y={212 + i * 62} w={288} h={52} r={8} fill={NGY.ground} stroke={NGY.line} />
          <T x={36} y={245 + i * 62} size={13} weight={800} fill={NGY.accent} opacity={0.5}>
            {`0${i + 1}`}
          </T>
          <T x={66} y={236 + i * 62} size={10.5} weight={700}>
            {title}
          </T>
          <T x={66} y={251 + i * 62} size={7.5} fill={NGY.body}>
            Honest, first-person, no miracle arc
          </T>
        </g>
      ))}
      <rect x={16} y={594} width={288} height={32} rx={5} fill={NGY.accent} />
      <T x={160} y={615} size={8.5} weight={700} fill="#1A1A2E" anchor="middle" spacing={0.6}>
        READ CHAPTER ONE FREE
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileAbout() {
  return (
    <Screen palette={NGY} viewBox="0 0 320 690">
      <MobileDarkChrome title="About Bobby" />
      <rect x="0" y="102" width="320" height="530" fill={NGY.ground} />
      <rect x={16} y={122} width={288} height={168} rx={10} fill={NGY.paper} />
      <ellipse cx="160" cy="206" rx="80" ry="70" fill={BLUE} opacity="0.2" />
      <circle cx="160" cy="184" r="30" fill={BLUE} opacity="0.4" />
      <path d="M112 276 a48 48 0 0 1 96 0 z" fill={BLUE} opacity="0.4" />
      <T x={22} y={326} size={18} weight={800} spacing={-0.6}>
        Dr. Ramandeep
      </T>
      <T x={22} y={350} size={18} weight={800} spacing={-0.6}>
        “Bobby” Chaggar
      </T>
      <T x={22} y={372} size={8.5} fill={NGY.accent}>
        Doctor · Stroke survivor · Author · Australia
      </T>
      {[0, 1, 2].map((r) => (
        <Bar key={r} x={22} y={392 + r * 16} w={r === 2 ? 180 : 276} fill={NGY.line} />
      ))}
      {['Still practising, still recovering', 'Writes for survivors and caregivers', 'Speaks on neuro recovery'].map(
        (item, i) => (
          <g key={item}>
            <Check cx={30} cy={462 + i * 26} r={6} />
            <T x={46} y={465 + i * 26} size={8.5} fill={NGY.body}>
              {item}
            </T>
          </g>
        ),
      )}
      <Pill x={16} y={554} w={288} h={34} label="BUY ON AMAZON" fill={NGY.accent} color="#1A1A2E" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

/* --------------------------------------------------- diagrams and composites */

export const NgyArchitecture = () => (
  <ArchitectureDiagram
    palette={NGY_DOC}
    root="notgoneyet.au"
    endpoints={['Buy on Amazon', 'Read Chapter One', 'Join the Mailing List']}
    note="A one-product site: every branch is a different reason to trust the book, and all of them end at the same buy button."
    groups={[
      { branch: 'The Story', leaves: ['Before the stroke', 'The stroke', 'Rehab', 'The new normal'] },
      {
        branch: 'What’s Inside',
        leaves: ['Invisible illness', 'Family caregiving', 'The rehab grind', 'Identity after stroke'],
      },
      { branch: 'About Bobby', leaves: ['The author', 'Still practising', 'Speaking & press'] },
      { branch: 'For Readers', leaves: ['Stroke survivors', 'Family caregivers', 'Healthcare workers', 'Anyone rebuilding'] },
      { branch: 'Blog', leaves: ['Recovery notes', 'Caregiver posts', 'SEO articles'] },
      { branch: 'Buy', leaves: ['Amazon Kindle', 'Amazon Paperback'] },
    ]}
  />
);

export const NgyFlow = () => (
  <FlowDiagram
    palette={NGY_DOC}
    note="Every path is short on purpose. A reader who has just searched “life after stroke” at 2am will not survive a five-step funnel."
    columns={[
      { title: 'Entry', items: ['Search: life after stroke', 'Caregiver forum link', 'Clinician recommendation', 'Social share'] },
      { title: 'Landing', items: ['Homepage', 'The Story', 'Blog article'] },
      {
        title: 'Qualify',
        items: ['Is this person like me?', 'Is it honest or inspirational?', 'Who is Bobby?', 'What’s in the chapters?'],
      },
      { title: 'Decide', items: ['Buy on Amazon', 'Read chapter one', 'Save for later'] },
      { title: 'Outcome', items: ['Book bought', 'Sample read', 'On the mailing list'] },
    ]}
  />
);

export const NgyWireframes = () => (
  <WireframeScatter
    palette={NGY_DOC}
    captions={[
      'Mobile hero',
      'The story',
      'Chapter list',
      'About Bobby',
      'Desktop hero',
      'Pull quote',
      'What’s inside',
      'Reader groups',
    ]}
  />
);

export const NgyResearch = () => <ResearchBackdrop palette={NGY} />;
export const NgyAudience = () => <AudienceBackdrop palette={NGY} />;

export function NgyDeviceStage() {
  return (
    <div className={styles.stage}>
      <div className={styles.stageArt}>
        <DeviceStage palette={NGY} />
      </div>
      <div className={styles.stageInner}>
        <PhoneRow>
          <PhoneFrame>
            <MobileHome />
          </PhoneFrame>
          <PhoneFrame>
            <MobileStory />
          </PhoneFrame>
          <PhoneFrame>
            <MobileInside />
          </PhoneFrame>
          <PhoneFrame>
            <MobileAbout />
          </PhoneFrame>
        </PhoneRow>
      </div>
    </div>
  );
}

export function NgyMobileRow() {
  return (
    <PhoneRow>
      <PhoneFrame caption="Home">
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame caption="The story">
        <MobileStory />
      </PhoneFrame>
      <PhoneFrame caption="What’s inside">
        <MobileInside />
      </PhoneFrame>
      <PhoneFrame caption="About Bobby">
        <MobileAbout />
      </PhoneFrame>
    </PhoneRow>
  );
}

export function NgyRoleDevices() {
  return (
    <PhoneRow>
      <PhoneFrame>
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame>
        <MobileStory />
      </PhoneFrame>
      <PhoneFrame>
        <MobileAbout />
      </PhoneFrame>
    </PhoneRow>
  );
}
