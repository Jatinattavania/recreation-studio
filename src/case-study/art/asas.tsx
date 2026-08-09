import {
  ArchitectureDiagram,
  AudienceBackdrop,
  Bar,
  Box,
  Check,
  DeviceStage,
  FlowDiagram,
  MobileChrome,
  MobileTabBar,
  Pill,
  ResearchBackdrop,
  Screen,
  SiteNav,
  T,
  WireframeScatter,
  type Palette,
} from './primitives';
import { PhoneFrame, PhoneRow } from './frames';
import styles from '../CaseStudy.module.css';

/**
 * ASAS Capital — screens, diagrams and composites.
 *
 * Palette from the live site: deep navy, warm off-white ground, and the tan
 * that runs through its logotype and section rules. Headlines are Playfair
 * Display, as in production; the UI face there is General Sans, which isn't a
 * Google font, so Poppins stands in for it here.
 */
export const ASAS: Palette = {
  ink: '#0D1923',
  body: '#4A5560',
  accent: '#D6B896',
  accentDeep: '#A07A45',
  ground: '#FAF7F3',
  paper: '#FFFFFF',
  line: '#E7E1D9',
  night: '#0A1219',
  display: 'serif',
  ui: 'sans',
};

const NAV = ['About Us', 'Solutions', 'Corporates', 'Family Office', 'Private Wealth', 'Resources'];
const TABS = ['Home', 'Solutions', 'Insights', 'Contact'];

/** The wave the live hero runs as video, drawn as a gradient field. */
function HeroField({ w, h, y = 0 }: { w: number; h: number; y?: number }) {
  return (
    <>
      <defs>
        <linearGradient id="asas-hero" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A1219" />
          <stop offset="55%" stopColor="#243645" />
          <stop offset="100%" stopColor="#6D6152" />
        </linearGradient>
      </defs>
      <rect x="0" y={y} width={w} height={h} fill="url(#asas-hero)" />
      <path
        d={`M0 ${y + h * 0.72} C ${w * 0.28} ${y + h * 0.5}, ${w * 0.5} ${y + h * 0.86}, ${w} ${y + h * 0.56} L${w} ${y + h} L0 ${y + h} Z`}
        fill={ASAS.accent}
        opacity="0.16"
      />
      <path
        d={`M0 ${y + h * 0.84} C ${w * 0.32} ${y + h * 0.64}, ${w * 0.62} ${y + h * 0.98}, ${w} ${y + h * 0.7} L${w} ${y + h} L0 ${y + h} Z`}
        fill={ASAS.accent}
        opacity="0.1"
      />
    </>
  );
}

/* ------------------------------------------------------------------- desktop */

export function HomeScreen() {
  const pillars: [string, string, string][] = [
    ['Corporates', 'Capital raising, M&A advisory, IPO readiness', '01'],
    ['Family Office', 'Multi-generational structuring with Eton Solutions', '02'],
    ['Private Wealth', 'Discretionary portfolios for HNW individuals', '03'],
  ];
  return (
    <Screen palette={ASAS} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={ASAS.ground} />
      <HeroField w={1200} h={430} />

      {/* nav sits over the hero, as on the live site */}
      <T x={72} y={34} size={14} weight={600} fill="#fff" face="display" spacing={2}>
        ASAS CAPITAL
      </T>
      <T x={72} y={48} size={6.5} fill={ASAS.accent} spacing={0.6}>
        Regulated by the DFSA
      </T>
      {['ABOUT US', 'SOLUTIONS', 'RESOURCES'].map((item, i) => (
        <T key={item} x={420 + i * 132} y={40} size={9} fill="#fff" spacing={1.2}>
          {item}
        </T>
      ))}
      <rect x={1000} y={22} width={128} height={34} rx={17} fill={ASAS.night} />
      <T x={1064} y={43} size={9.5} fill="#fff" anchor="middle">
        Contact Us
      </T>

      <T x={72} y={250} size={54} weight={700} fill="#fff" face="display" spacing={-1}>
        Building Wealth.
      </T>
      <T x={72} y={312} size={54} weight={700} fill="#fff" face="display" spacing={-1}>
        Preserving Legacy.
      </T>
      <T x={72} y={348} size={12} fill="rgba(255,255,255,.75)">
        Independent investment advisory for the Gulf’s wealth owners — 16 years, three jurisdictions.
      </T>

      {/* regulator strip */}
      <rect x="0" y="430" width="1200" height="58" fill={ASAS.night} />
      {['DFSA · Dubai', 'CMA · Saudi Arabia', 'SEBI · India', 'USD 500M+ advised', '500+ clients'].map((r, i) => (
        <T key={r} x={100 + i * 224} y={464} size={9.5} fill={ASAS.accent} spacing={1.4}>
          {r.toUpperCase()}
        </T>
      ))}

      <T x={72} y={548} size={10} weight={600} fill={ASAS.accentDeep} spacing={2.6}>
        SOLUTIONS
      </T>
      <T x={72} y={584} size={26} weight={700} face="display" spacing={-0.5}>
        Three mandates, three distinct paths
      </T>
      {pillars.map(([title, sub, num], i) => (
        <g key={title}>
          <Box x={72 + i * 356} y={606} w={332} h={140} />
          <T x={96 + i * 356} y={646} size={22} weight={700} fill={ASAS.accent} face="display">
            {num}
          </T>
          <T x={132 + i * 356} y={646} size={15} weight={600} face="display">
            {title}
          </T>
          <T x={96 + i * 356} y={674} size={9.5} fill={ASAS.body}>
            {sub}
          </T>
          <Bar x={96 + i * 356} y={690} w={240} />
          <T x={96 + i * 356} y={726} size={9} weight={600} fill={ASAS.accentDeep}>
            Explore the mandate →
          </T>
        </g>
      ))}
    </Screen>
  );
}

export function SolutionScreen() {
  return (
    <Screen palette={ASAS} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="ASAS Capital" items={NAV} cta="Contact Us" />

      <rect x="0" y="54" width="1200" height="188" fill={ASAS.ground} />
      <T x={72} y={104} size={9} fill={ASAS.body}>
        Solutions / Family Office
      </T>
      <T x={72} y={152} size={34} weight={700} face="display" spacing={-0.6}>
        Family Office
      </T>
      <T x={72} y={182} size={11.5} fill={ASAS.body}>
        Multi-generational wealth structuring, governance, and consolidated reporting.
      </T>
      <rect x={72} y={198} width={228} height={26} rx={13} fill={ASAS.accent} opacity="0.28" />
      <T x={186} y={215} size={9} weight={600} fill={ASAS.accentDeep} anchor="middle">
        Exclusive Eton Solutions partner
      </T>

      {([['What we do', 3], ['How we are paid', 2], ['Governance & reporting', 3]] as [string, number][]).map(
        ([heading, rows], i) => (
          <g key={heading}>
            <T x={72} y={296 + i * 128} size={14} weight={600} face="display">
              {heading}
            </T>
            <rect x={72} y={306 + i * 128} width={26} height={2} fill={ASAS.accent} />
            {Array.from({ length: rows }).map((_, r) => (
              <Bar key={r} x={72} y={324 + i * 128 + r * 18} w={r === rows - 1 ? 380 : 600} />
            ))}
          </g>
        ),
      )}

      <Box x={736} y={296} w={392} h={252} r={12} fill={ASAS.ground} stroke="none" />
      <T x={766} y={334} size={13} weight={600} face="display">
        Speak to an advisor
      </T>
      <T x={766} y={356} size={9.5} fill={ASAS.body}>
        A private conversation, under NDA.
      </T>
      {['Discretionary & advisory mandates', 'Consolidated multi-bank reporting', 'Succession & governance design'].map(
        (item, i) => (
          <g key={item}>
            <Check cx={774} cy={392 + i * 28} r={6} />
            <T x={790} y={395 + i * 28} size={9.5} fill={ASAS.body}>
              {item}
            </T>
          </g>
        ),
      )}
      <Pill x={766} y={488} w={332} h={34} label="Request a Consultation" />

      <Box x={736} y={572} w={392} h={148} r={12} />
      <T x={766} y={608} size={12} weight={600} face="display">
        Regulated across three markets
      </T>
      {['DFSA · Dubai International Financial Centre', 'CMA · Capital Market Authority, KSA', 'SEBI · Securities & Exchange Board of India'].map(
        (r, i) => (
          <T key={r} x={766} y={636 + i * 22} size={9} fill={ASAS.body}>
            {r}
          </T>
        ),
      )}
      <T x={72} y={686} size={9.5} fill={ASAS.accentDeep}>
        Every solution page ends at the same private consultation request.
      </T>
    </Screen>
  );
}

export function TrackRecordScreen() {
  const deals: [string, string, string][] = [
    ['USD 25M', 'Growth capital raise', 'Logistics · UAE'],
    ['IPO', 'Listing advisory & exit', 'Healthcare · KSA'],
    ['USD 40M', 'Cross-border M&A', 'F&B · GCC → India'],
    ['USD 12M', 'Private placement', 'Fintech · DIFC'],
  ];
  return (
    <Screen palette={ASAS} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={ASAS.ground} />
      <SiteNav brand="ASAS Capital" items={NAV} cta="Contact Us" />

      <T x={72} y={122} size={10} weight={600} fill={ASAS.accentDeep} spacing={2.6}>
        TRACK RECORD
      </T>
      <T x={72} y={166} size={34} weight={700} face="display" spacing={-0.6}>
        Sixteen years, on the record
      </T>
      <T x={72} y={194} size={11.5} fill={ASAS.body}>
        Named mandates and outcomes — the proof an advisory firm is usually too vague to show.
      </T>

      {deals.map(([val, kind, sector], i) => (
        <g key={kind}>
          <Box x={72 + (i % 2) * 552} y={228 + Math.floor(i / 2) * 156} w={528} h={132} r={12} />
          <rect x={72 + (i % 2) * 552} y={228 + Math.floor(i / 2) * 156} width={4} height={132} fill={ASAS.accent} />
          <T x={104 + (i % 2) * 552} y={282 + Math.floor(i / 2) * 156} size={30} weight={700} face="display" spacing={-0.8}>
            {val}
          </T>
          <T x={104 + (i % 2) * 552} y={308 + Math.floor(i / 2) * 156} size={12} weight={600}>
            {kind}
          </T>
          <T x={104 + (i % 2) * 552} y={328 + Math.floor(i / 2) * 156} size={9.5} fill={ASAS.body}>
            {sector}
          </T>
          <T x={568 + (i % 2) * 552} y={282 + Math.floor(i / 2) * 156} size={9} fill={ASAS.accentDeep} anchor="end">
            Completed
          </T>
        </g>
      ))}

      <rect x="0" y="556" width="1200" height="120" fill={ASAS.night} />
      {([['500+', 'Wealth owners advised'], ['16', 'Years of track record'], ['3', 'Regulators'], ['USD 500M+', 'Assets advised']] as [string, string][]).map(
        ([v, l], i) => (
          <g key={l}>
            <T x={150 + i * 300} y={608} size={26} weight={700} fill={ASAS.accent} anchor="middle" face="display">
              {v}
            </T>
            <T x={150 + i * 300} y={632} size={9.5} fill="rgba(255,255,255,.6)" anchor="middle">
              {l}
            </T>
          </g>
        ),
      )}

      <T x={600} y={720} size={12} anchor="middle" face="display" weight={600}>
        Exclusive Eton Solutions partner in the GCC
      </T>
      <T x={600} y={742} size={9.5} fill={ASAS.body} anchor="middle">
        The family-office technology platform used by the world’s largest single-family offices.
      </T>
    </Screen>
  );
}

export function InsightsScreen() {
  const posts: [string, string, string][] = [
    ['Newsletter · Weekly', 'The GCC liquidity shift', 'and what it means for allocators'],
    ['Blog · 6 min', 'Family governance before', 'the second generation arrives'],
    ['Blog · 5 min', 'Why DIFC structures', 'still win on succession'],
    ['Newsletter · Weekly', 'Reading the Saudi', 'listings pipeline'],
    ['Blog · 8 min', 'Private credit in the Gulf:', 'the risk nobody prices'],
    ['Blog · 4 min', 'Multi-bank reporting,', 'and why it changes decisions'],
  ];
  return (
    <Screen palette={ASAS} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="ASAS Capital" items={NAV} cta="Contact Us" />
      <T x={72} y={122} size={10} weight={600} fill={ASAS.accentDeep} spacing={2.6}>
        RESOURCES
      </T>
      <T x={72} y={166} size={32} weight={700} face="display" spacing={-0.6}>
        Insights, weekly
      </T>
      {['All', 'Newsletters', 'Blogs', 'Market notes'].map((t, i) => (
        <g key={t}>
          <rect x={72 + i * 112} y={190} width={102} height={26} rx={13} fill={i === 0 ? ASAS.ink : ASAS.ground} />
          <T x={123 + i * 112} y={207} size={9} weight={600} anchor="middle" fill={i === 0 ? '#fff' : ASAS.body}>
            {t}
          </T>
        </g>
      ))}
      {posts.map(([meta, l1, l2], i) => {
        const x = 72 + (i % 3) * 356;
        const y = 244 + Math.floor(i / 3) * 246;
        return (
          <g key={l1}>
            <Box x={x} y={y} w={332} h={222} r={12} />
            <rect x={x + 1} y={y + 1} width={330} height={92} rx={11} fill={ASAS.ground} />
            <path
              d={`M${x + 1} ${y + 66} C ${x + 90} ${y + 40}, ${x + 220} ${y + 96}, ${x + 331} ${y + 54} L${x + 331} ${y + 93} L${x + 1} ${y + 93} Z`}
              fill={ASAS.accent}
              opacity="0.3"
            />
            <T x={x + 22} y={y + 124} size={9} fill={ASAS.accentDeep}>
              {meta}
            </T>
            <T x={x + 22} y={y + 148} size={12.5} weight={600} face="display">
              {l1}
            </T>
            <T x={x + 22} y={y + 166} size={12.5} weight={600} face="display">
              {l2}
            </T>
            <Bar x={x + 22} y={y + 182} w={272} />
            <Bar x={x + 22} y={y + 196} w={214} />
          </g>
        );
      })}
    </Screen>
  );
}

/* -------------------------------------------------------------------- mobile */

export function MobileHome() {
  return (
    <Screen palette={ASAS} viewBox="0 0 320 690">
      <rect width="320" height="690" fill={ASAS.ground} />
      <HeroField w={320} h={330} />
      <T x={22} y={30} size={9} weight={600} fill="#fff" face="display" spacing={1.4}>
        ASAS CAPITAL
      </T>
      <T x={22} y={41} size={5.5} fill={ASAS.accent}>
        Regulated by the DFSA
      </T>
      <rect x={266} y={20} width={32} height={20} rx={5} fill="rgba(255,255,255,.16)" />
      <rect x={273} y={27} width={18} height={1.6} rx={1} fill="#fff" />
      <rect x={273} y={31} width={18} height={1.6} rx={1} fill="#fff" />
      <T x={22} y={186} size={27} weight={700} fill="#fff" face="display" spacing={-0.6}>
        Building
      </T>
      <T x={22} y={216} size={27} weight={700} fill="#fff" face="display" spacing={-0.6}>
        Wealth.
      </T>
      <T x={22} y={246} size={27} weight={700} fill="#fff" face="display" spacing={-0.6}>
        Preserving
      </T>
      <T x={22} y={276} size={27} weight={700} fill="#fff" face="display" spacing={-0.6}>
        Legacy.
      </T>
      <rect x="0" y="330" width="320" height="40" fill={ASAS.night} />
      <T x={160} y={355} size={7.5} fill={ASAS.accent} anchor="middle" spacing={1.2}>
        DFSA · CMA · SEBI · 500+ CLIENTS
      </T>
      <T x={22} y={410} size={7} weight={600} fill={ASAS.accentDeep} spacing={1.8}>
        SOLUTIONS
      </T>
      {(['Corporates', 'Family Office', 'Private Wealth'] as string[]).map((label, i) => (
        <g key={label}>
          <Box x={16} y={426 + i * 60} w={288} h={50} r={10} />
          <T x={34} y={448 + i * 60} size={13} weight={700} fill={ASAS.accent} face="display">
            {`0${i + 1}`}
          </T>
          <T x={58} y={448 + i * 60} size={11} weight={600} face="display">
            {label}
          </T>
          <T x={58} y={463 + i * 60} size={7.5} fill={ASAS.body}>
            16 years of mandates across the Gulf
          </T>
          <T x={288} y={455 + i * 60} size={11} fill={ASAS.accentDeep} anchor="end">
            ›
          </T>
        </g>
      ))}
      <Pill x={16} y={612} w={288} h={34} label="Request a Consultation" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileSolutions() {
  const groups: [string, string[]][] = [
    ['CORPORATES', ['Capital Raising', 'M&A Advisory', 'IPO Readiness']],
    ['FAMILY OFFICE', ['Wealth Structuring', 'Eton Solutions Platform', 'Succession & Governance']],
    ['PRIVATE WEALTH', ['Discretionary Portfolios', 'Advisory Mandates', 'Multi-bank Reporting']],
  ];
  return (
    <Screen palette={ASAS} viewBox="0 0 320 690">
      <MobileChrome brand="ASAS Capital" title="Solutions" />
      <T x={22} y={130} size={17} weight={700} face="display" spacing={-0.3}>
        Three mandates
      </T>
      <T x={22} y={150} size={8} fill={ASAS.body}>
        Pick the one that matches your position.
      </T>
      {groups.map(([title, items], gi) => {
        const top = 190 + gi * 148;
        return (
          <g key={title}>
            <T x={22} y={top} size={7} weight={600} fill={ASAS.accentDeep} spacing={1.4}>
              {title}
            </T>
            {items.map((item, i) => (
              <g key={item}>
                <line x1={22} y1={top + 12 + i * 32} x2={298} y2={top + 12 + i * 32} stroke={ASAS.line} />
                <T x={22} y={top + 32 + i * 32} size={9.5}>
                  {item}
                </T>
                <T x={298} y={top + 32 + i * 32} size={9} fill={ASAS.body} anchor="end">
                  ›
                </T>
              </g>
            ))}
          </g>
        );
      })}
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileTrackRecord() {
  const deals: [string, string][] = [
    ['USD 25M', 'Growth capital · Logistics'],
    ['IPO', 'Listing advisory · Healthcare'],
    ['USD 40M', 'Cross-border M&A · F&B'],
    ['USD 12M', 'Private placement · Fintech'],
  ];
  return (
    <Screen palette={ASAS} viewBox="0 0 320 690">
      <MobileChrome brand="ASAS Capital" title="Track Record" />
      <rect x="0" y="102" width="320" height="530" fill={ASAS.ground} />
      <T x={22} y={136} size={16} weight={700} face="display" spacing={-0.3}>
        On the record
      </T>
      {deals.map(([val, kind], i) => (
        <g key={kind}>
          <Box x={16} y={156 + i * 84} w={288} h={70} r={10} />
          <rect x={16} y={156 + i * 84} width={3} height={70} fill={ASAS.accent} />
          <T x={36} y={192 + i * 84} size={20} weight={700} face="display" spacing={-0.5}>
            {val}
          </T>
          <T x={36} y={212 + i * 84} size={8.5} fill={ASAS.body}>
            {kind}
          </T>
          <T x={288} y={192 + i * 84} size={7.5} fill={ASAS.accentDeep} anchor="end">
            Completed
          </T>
        </g>
      ))}
      <rect x="0" y="500" width="320" height="76" fill={ASAS.night} />
      {([['500+', 'Clients'], ['16', 'Years'], ['3', 'Regulators']] as [string, string][]).map(([v, l], i) => (
        <g key={l}>
          <T x={68 + i * 92} y={534} size={16} weight={700} fill={ASAS.accent} anchor="middle" face="display">
            {v}
          </T>
          <T x={68 + i * 92} y={552} size={7.5} fill="rgba(255,255,255,.6)" anchor="middle">
            {l}
          </T>
        </g>
      ))}
      <Pill x={16} y={594} w={288} h={30} label="Request a Consultation" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileInsights() {
  return (
    <Screen palette={ASAS} viewBox="0 0 320 690">
      <MobileChrome brand="ASAS Capital" title="Resources" />
      <T x={22} y={130} size={17} weight={700} face="display" spacing={-0.3}>
        Insights, weekly
      </T>
      <rect x={16} y={148} width={288} height={62} rx={10} fill={ASAS.accent} opacity="0.22" />
      <T x={34} y={174} size={10} weight={600} face="display">
        The weekly newsletter
      </T>
      <T x={34} y={190} size={7.5} fill={ASAS.body}>
        Market notes for Gulf allocators.
      </T>
      <T x={288} y={182} size={8} weight={600} fill={ASAS.accentDeep} anchor="end">
        Join →
      </T>
      {([['Newsletter · Weekly', 'The GCC liquidity shift'], ['Blog · 6 min', 'Family governance before the second generation'], ['Blog · 5 min', 'Why DIFC structures still win on succession'], ['Blog · 8 min', 'Private credit in the Gulf']] as [string, string][]).map(
        ([meta, title], i) => (
          <g key={title}>
            <Box x={16} y={230 + i * 96} w={288} h={82} r={10} />
            <T x={34} y={258 + i * 96} size={7.5} fill={ASAS.accentDeep}>
              {meta}
            </T>
            <T x={34} y={278 + i * 96} size={10} weight={600} face="display">
              {title.length > 30 ? `${title.slice(0, 30)}…` : title}
            </T>
            <Bar x={34} y={288 + i * 96} w={230} h={5} />
            <Bar x={34} y={298 + i * 96} w={180} h={5} />
          </g>
        ),
      )}
      <Pill x={16} y={614} w={288} h={30} label="Subscribe" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

/* --------------------------------------------------- diagrams and composites */

export const AsasArchitecture = () => (
  <ArchitectureDiagram
    palette={ASAS}
    root="asascapital.com"
    endpoints={['Request a Consultation', 'Subscribe to Insights', 'Contact the Desk']}
    note="Three mandates, never mixed — a corporate visitor and a family-office visitor never share a page after the homepage."
    groups={[
      {
        branch: 'Corporates',
        leaves: ['Capital Raising', 'M&A Advisory', 'IPO Readiness', 'Debt & Structured Finance'],
      },
      {
        branch: 'Family Office',
        leaves: ['Wealth Structuring', 'Eton Solutions Platform', 'Succession & Governance', 'Consolidated Reporting'],
      },
      {
        branch: 'Private Wealth',
        leaves: ['Discretionary Portfolios', 'Advisory Mandates', 'Multi-bank Reporting'],
      },
      { branch: 'About Us', leaves: ['The Firm', 'Leadership', 'Track Record', 'Regulation & Licences'] },
      { branch: 'Resources', leaves: ['Weekly Newsletter', 'Blogs', 'Market Notes'] },
      { branch: 'Contact', leaves: ['Consultation Request', 'Offices · DIFC'] },
    ]}
  />
);

export const AsasFlow = () => (
  <FlowDiagram
    palette={ASAS}
    note="High-net-worth visitors do not fill in forms on a first visit. The flow is built to be exited and re-entered — the newsletter exists to make the second visit happen."
    columns={[
      { title: 'Entry', items: ['Referral from a banker', 'Search: DIFC advisory', 'Press & interviews', 'LinkedIn'] },
      { title: 'Landing', items: ['Homepage', 'Mandate page', 'Newsletter issue'] },
      {
        title: 'Qualify',
        items: ['Which of three mandates', 'Regulation & licences', 'Track record', 'Leadership credentials'],
      },
      { title: 'Decide', items: ['Request consultation', 'Subscribe & wait', 'Call the desk'] },
      { title: 'Outcome', items: ['Private meeting booked', 'On the weekly list', 'Referred onward'] },
    ]}
  />
);

export const AsasWireframes = () => (
  <WireframeScatter
    palette={ASAS}
    captions={[
      'Mobile home',
      'Mandate chooser',
      'Track record',
      'Consultation request',
      'Desktop mandate page',
      'Insights hub',
      'Desktop home',
      'Leadership',
    ]}
  />
);

export const AsasResearch = () => <ResearchBackdrop palette={ASAS} />;
export const AsasAudience = () => <AudienceBackdrop palette={ASAS} />;

export function AsasDeviceStage() {
  return (
    <div className={styles.stage}>
      <div className={styles.stageArt}>
        <DeviceStage palette={ASAS} />
      </div>
      <div className={styles.stageInner}>
        <PhoneRow>
          <PhoneFrame>
            <MobileHome />
          </PhoneFrame>
          <PhoneFrame>
            <MobileSolutions />
          </PhoneFrame>
          <PhoneFrame>
            <MobileTrackRecord />
          </PhoneFrame>
          <PhoneFrame>
            <MobileInsights />
          </PhoneFrame>
        </PhoneRow>
      </div>
    </div>
  );
}

export function AsasMobileRow() {
  return (
    <PhoneRow>
      <PhoneFrame caption="Home">
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame caption="Solutions">
        <MobileSolutions />
      </PhoneFrame>
      <PhoneFrame caption="Track record">
        <MobileTrackRecord />
      </PhoneFrame>
      <PhoneFrame caption="Resources">
        <MobileInsights />
      </PhoneFrame>
    </PhoneRow>
  );
}

export function AsasRoleDevices() {
  return (
    <PhoneRow>
      <PhoneFrame>
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame>
        <MobileSolutions />
      </PhoneFrame>
      <PhoneFrame>
        <MobileTrackRecord />
      </PhoneFrame>
    </PhoneRow>
  );
}
