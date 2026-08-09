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
 * Krypton Global Real Estates — screens, diagrams and composites.
 *
 * Palette from the live site: deep navy, the gold of its logotype and section
 * numerals, warm paper. Headlines there are a serif caps face; Playfair Display
 * stands in for it, and Poppins for the Hind Vadodara body face.
 */
export const KGRE: Palette = {
  ink: '#1D2C4B',
  body: '#43506A',
  accent: '#C5A647',
  accentDeep: '#8A6F22',
  ground: '#F6F4EF',
  paper: '#FFFFFF',
  line: '#E6E3DC',
  night: '#101A2E',
  display: 'serif',
  ui: 'sans',
};

const NAV = ['Home', 'About', 'Solutions', 'Featured Projects', 'Insights', 'Blogs'];
const TABS = ['Home', 'Solutions', 'Projects', 'Contact'];

/** The dark interior shot the live hero uses, as a drawn field. */
function HeroField({ w, h, y = 0 }: { w: number; h: number; y?: number }) {
  return (
    <>
      <rect x="0" y={y} width={w} height={h} fill="#101A2E" />
      <rect x="0" y={y} width={w} height={h} fill="#22314F" opacity="0.7" />
      {/* window light */}
      <rect x={w * 0.56} y={y + h * 0.12} width={w * 0.4} height={h * 0.6} fill="#5E749B" opacity="0.35" />
      <rect x={w * 0.56} y={y + h * 0.12} width={w * 0.4} height={h * 0.6} fill="none" stroke="rgba(255,255,255,.1)" />
      {[0, 1, 2].map((i) => (
        <line
          key={i}
          x1={w * 0.56 + (w * 0.4 * (i + 1)) / 4}
          y1={y + h * 0.12}
          x2={w * 0.56 + (w * 0.4 * (i + 1)) / 4}
          y2={y + h * 0.72}
          stroke="rgba(255,255,255,.12)"
        />
      ))}
      <ellipse cx={w * 0.2} cy={y + h * 0.3} rx={w * 0.28} ry={h * 0.3} fill={KGRE.accent} opacity="0.07" />
      <rect x="0" y={y} width={w} height={h} fill="#0C1424" opacity="0.5" />
    </>
  );
}

/* ------------------------------------------------------------------- desktop */

export function HomeScreen() {
  const pillars: [string, string, string][] = [
    ['01', 'GLOBAL REAL ESTATE', 'Exclusive investment opportunities in Dubai and beyond.'],
    ['02', 'IMMIGRATION SOLUTIONS', 'Second passports and residence, navigated end to end.'],
    ['03', 'STRATEGIC INVESTMENT', 'Portfolio-grade property across 26 countries.'],
  ];
  return (
    <Screen palette={KGRE} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <HeroField w={1200} h={560} />

      {/* logotype + nav over the hero */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={30 + i * 9} y={22 + i * 4} width={5} height={34 - i * 4} fill={KGRE.accent} />
      ))}
      <T x={78} y={38} size={15} weight={600} fill="#fff" face="display" spacing={2}>
        KRYPTON GLOBAL
      </T>
      <T x={80} y={50} size={6.5} fill={KGRE.accent} spacing={2.4}>
        REAL ESTATES
      </T>
      {['Home', 'About', 'Solutions', 'Featured Projects', 'Insights', 'Contact Us'].map((item, i) => (
        <T key={item} x={520 + i * 108} y={40} size={9.5} fill="#fff">
          {item}
        </T>
      ))}

      <T x={600} y={182} size={10} fill="#fff" anchor="middle" spacing={2.4}>
        WELCOME TO KRYPTON GLOBAL
      </T>
      <T x={600} y={240} size={31} weight={400} fill="#fff" anchor="middle" face="display" spacing={0.6}>
        YOUR TRUSTED PARTNER FOR INTERNATIONAL
      </T>
      <T x={600} y={282} size={31} weight={400} fill="#fff" anchor="middle" face="display" spacing={0.6}>
        REAL ESTATE AND GLOBAL LIFESTYLE
      </T>
      <T x={600} y={318} size={11} fill="rgba(255,255,255,.7)" anchor="middle">
        Property purchase and investment, residence and citizenship, concierge and relocation —
      </T>
      <T x={600} y={336} size={11} fill="rgba(255,255,255,.7)" anchor="middle">
        for high-net-worth families expanding across 26 countries.
      </T>

      {pillars.map(([num, title, sub], i) => (
        <g key={num}>
          <T x={72 + i * 380} y={424} size={15} weight={400} fill="#fff" face="display" spacing={0.4}>
            {`${num} | ${title}`}
          </T>
          <T x={72 + i * 380} y={454} size={9.5} fill="rgba(255,255,255,.65)">
            {sub}
          </T>
          <rect x={72 + i * 380} y={472} width={26} height={2} fill={KGRE.accent} />
        </g>
      ))}

      {/* partner wall */}
      <rect x="0" y="560" width="1200" height="112" fill={KGRE.ground} />
      <T x={600} y={594} size={9} fill={KGRE.body} anchor="middle" spacing={2.2}>
        OUR GLOBAL PARTNER NETWORK
      </T>
      {['KNIGHT FRANK', 'EMAAR', 'COLLIERS', 'LENDLEASE', 'SOBHA'].map((p, i) => (
        <T key={p} x={168 + i * 216} y={636} size={13} fill={KGRE.ink} anchor="middle" face="display" spacing={1.4}>
          {p}
        </T>
      ))}

      <T x={72} y={718} size={9} weight={600} fill={KGRE.accentDeep} spacing={2.4}>
        FOUNDED BY MONA JALOTA
      </T>
      <T x={72} y={750} size={17} weight={400} face="display">
        Twenty-six countries, one point of contact.
      </T>
      <Pill x={1000} y={716} w={128} h={34} label="Book a Consultation" fill={KGRE.accent} color={KGRE.ink} />
    </Screen>
  );
}

export function SolutionScreen() {
  return (
    <Screen palette={KGRE} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Krypton Global" items={NAV} cta="Contact Us" />

      <rect x="0" y="54" width="1200" height="176" fill={KGRE.ground} />
      <T x={72} y={100} size={9} fill={KGRE.body}>
        Solutions / Immigration
      </T>
      <T x={72} y={148} size={32} weight={400} face="display" spacing={0.4}>
        RESIDENCE & CITIZENSHIP
      </T>
      <T x={72} y={180} size={11.5} fill={KGRE.body}>
        Second passports and residence permits across 26 jurisdictions, handled end to end.
      </T>

      {([['Which programme suits you', 3], ['What the process looks like', 3], ['What it costs', 2]] as [string, number][]).map(
        ([heading, rows], i) => (
          <g key={heading}>
            <T x={72} y={286 + i * 128} size={14} weight={400} face="display" spacing={0.3}>
              {heading.toUpperCase()}
            </T>
            <rect x={72} y={296 + i * 128} width={26} height={2} fill={KGRE.accent} />
            {Array.from({ length: rows }).map((_, r) => (
              <Bar key={r} x={72} y={316 + i * 128 + r * 18} w={r === rows - 1 ? 380 : 600} />
            ))}
          </g>
        ),
      )}

      <T x={72} y={654} size={12} weight={400} face="display" spacing={0.3}>
        PROGRAMMES WE ADVISE ON
      </T>
      {['Portugal', 'Greece', 'UAE Golden Visa', 'Grenada', 'St Kitts', 'Malta'].map((c, i) => (
        <g key={c}>
          <rect x={72 + (i % 6) * 108} y={670} width={98} height={30} rx={15} fill={KGRE.ground} />
          <T x={121 + (i % 6) * 108} y={689} size={8.5} anchor="middle" fill={KGRE.body}>
            {c}
          </T>
        </g>
      ))}

      <Box x={800} y={286} w={328} h={300} r={12} fill={KGRE.ground} stroke="none" />
      <T x={830} y={324} size={13} weight={400} face="display" spacing={0.3}>
        SPEAK TO AN ADVISOR
      </T>
      <T x={830} y={346} size={9.5} fill={KGRE.body}>
        Founder-led, from the first call.
      </T>
      <circle cx={848} cy={386} r={18} fill={KGRE.accent} opacity="0.35" />
      <T x={876} y={384} size={11.5} weight={400} face="display">
        Mona Jalota
      </T>
      <T x={876} y={400} size={8.5} fill={KGRE.accentDeep}>
        Founder · 26 countries
      </T>
      {['Programme eligibility check', 'Property + residence in one plan', 'Legal and tax partners included'].map(
        (item, i) => (
          <g key={item}>
            <Check cx={838} cy={438 + i * 26} r={6} />
            <T x={854} y={441 + i * 26} size={9} fill={KGRE.body}>
              {item}
            </T>
          </g>
        ),
      )}
      <Pill x={830} y={528} w={268} h={34} label="Book a Consultation" fill={KGRE.accent} color={KGRE.ink} />
    </Screen>
  );
}

export function ProjectsScreen() {
  const projects: [string, string, string][] = [
    ['Emaar Beachfront', 'Dubai, UAE', 'From AED 2.4M'],
    ['Battersea Power Station', 'London, UK', 'From £890K'],
    ['Sobha International City', 'Gurugram, India', 'From ₹4.2 Cr'],
    ['Brickell Reserve', 'Miami, USA', 'From $1.1M'],
    ['Palm Jebel Ali', 'Dubai, UAE', 'From AED 18M'],
    ['Canary Wharf Residences', 'London, UK', 'From £1.4M'],
  ];
  return (
    <Screen palette={KGRE} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={KGRE.ground} />
      <SiteNav brand="Krypton Global" items={NAV} cta="Contact Us" />
      <T x={72} y={122} size={9} weight={600} fill={KGRE.accentDeep} spacing={2.4}>
        FEATURED PROJECTS
      </T>
      <T x={72} y={166} size={32} weight={400} face="display" spacing={0.4}>
        FOUR MARKETS, ONE DESK
      </T>
      {['All', 'UAE', 'United Kingdom', 'India', 'USA'].map((t, i) => (
        <g key={t}>
          <rect x={72 + i * 116} y={190} width={106} height={26} rx={13} fill={i === 0 ? KGRE.ink : '#fff'} stroke={KGRE.line} />
          <T x={125 + i * 116} y={207} size={8.5} weight={600} anchor="middle" fill={i === 0 ? '#fff' : KGRE.body}>
            {t}
          </T>
        </g>
      ))}
      {projects.map(([name, city, price], i) => {
        const x = 72 + (i % 3) * 356;
        const y = 244 + Math.floor(i / 3) * 250;
        return (
          <g key={name}>
            <Box x={x} y={y} w={332} h={226} r={10} />
            <rect x={x + 1} y={y + 1} width={330} height={112} rx={9} fill="#22314F" />
            <rect x={x + 190} y={y + 26} width={120} height={70} fill="#5E749B" opacity="0.4" />
            {[0, 1].map((k) => (
              <line
                key={k}
                x1={x + 190 + ((k + 1) * 120) / 3}
                y1={y + 26}
                x2={x + 190 + ((k + 1) * 120) / 3}
                y2={y + 96}
                stroke="rgba(255,255,255,.15)"
              />
            ))}
            <rect x={x + 16} y={y + 16} width={72} height={20} rx={10} fill={KGRE.accent} />
            <T x={x + 52} y={y + 30} size={7.5} weight={600} fill={KGRE.ink} anchor="middle">
              {city.split(',')[1]?.trim() ?? city}
            </T>
            <T x={x + 22} y={y + 142} size={13} weight={400} face="display">
              {name}
            </T>
            <T x={x + 22} y={y + 160} size={9} fill={KGRE.body}>
              {city}
            </T>
            <Bar x={x + 22} y={y + 174} w={250} />
            <T x={x + 22} y={y + 204} size={11} weight={600} fill={KGRE.accentDeep} face="display">
              {price}
            </T>
            <T x={x + 310} y={y + 204} size={9} fill={KGRE.body} anchor="end">
              Enquire →
            </T>
          </g>
        );
      })}
    </Screen>
  );
}

export function FounderScreen() {
  return (
    <Screen palette={KGRE} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Krypton Global" items={NAV} cta="Contact Us" />

      <rect x="0" y="54" width="600" height="470" fill={KGRE.night} />
      <ellipse cx="300" cy="300" rx="150" ry="180" fill={KGRE.accent} opacity="0.18" />
      <circle cx="300" cy="248" r="52" fill={KGRE.accent} opacity="0.35" />
      <path d="M212 420 a88 88 0 0 1 176 0 z" fill={KGRE.accent} opacity="0.35" />

      <T x={664} y={128} size={9} weight={600} fill={KGRE.accentDeep} spacing={2.4}>
        FOUNDER
      </T>
      <T x={664} y={178} size={34} weight={400} face="display" spacing={0.4}>
        MONA JALOTA
      </T>
      <T x={664} y={206} size={11.5} fill={KGRE.body}>
        Founder, Krypton Global Real Estates &amp; Immigration
      </T>
      <rect x={664} y={224} width={26} height={2} fill={KGRE.accent} />
      {[0, 1, 2, 3].map((r) => (
        <Bar key={r} x={664} y={256 + r * 20} w={r === 3 ? 300 : 452} />
      ))}
      {([['26', 'Countries served'], ['20+', 'Press features'], ['15+', 'Years in market']] as [string, string][]).map(
        ([v, l], i) => (
          <g key={l}>
            <T x={664 + i * 160} y={392} size={26} weight={400} fill={KGRE.accentDeep} face="display">
              {v}
            </T>
            <T x={664 + i * 160} y={412} size={9} fill={KGRE.body}>
              {l}
            </T>
          </g>
        ),
      )}
      <Pill x={664} y={444} w={220} h={34} label="Book with Mona" fill={KGRE.accent} color={KGRE.ink} />

      <rect x="0" y="524" width="1200" height="256" fill={KGRE.ground} />
      <T x={600} y={572} size={9} fill={KGRE.body} anchor="middle" spacing={2.2}>
        AS FEATURED IN
      </T>
      {['GULF NEWS', 'KHALEEJ TIMES', 'FORBES ME', 'ARABIAN BUSINESS', 'ET REALTY'].map((p, i) => (
        <T key={p} x={168 + i * 216} y={616} size={12} fill={KGRE.ink} anchor="middle" face="display" spacing={1.2}>
          {p}
        </T>
      ))}
      {['Knight Frank', 'Emaar', 'Colliers International', 'Lendlease'].map((p, i) => (
        <g key={p}>
          <Box x={72 + i * 270} y={648} w={250} h={64} r={8} />
          <T x={197 + i * 270} y={686} size={11} anchor="middle" face="display">
            {p}
          </T>
        </g>
      ))}
      <T x={600} y={748} size={9.5} fill={KGRE.body} anchor="middle">
        The partner network is the product — it is on the homepage, not buried in an About page.
      </T>
    </Screen>
  );
}

/* -------------------------------------------------------------------- mobile */

export function MobileHome() {
  return (
    <Screen palette={KGRE} viewBox="0 0 320 690">
      <rect width="320" height="690" fill="#fff" />
      <HeroField w={320} h={400} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={20 + i * 6} y={22 + i * 3} width={3.5} height={24 - i * 3} fill={KGRE.accent} />
      ))}
      <T x={52} y={36} size={9} weight={600} fill="#fff" face="display" spacing={1.2}>
        KRYPTON GLOBAL
      </T>
      <rect x={266} y={22} width={32} height={20} rx={5} fill="rgba(255,255,255,.16)" />
      <rect x={273} y={29} width={18} height={1.6} rx={1} fill="#fff" />
      <rect x={273} y={33} width={18} height={1.6} rx={1} fill="#fff" />
      <T x={160} y={124} size={7} fill="#fff" anchor="middle" spacing={1.8}>
        WELCOME TO KRYPTON GLOBAL
      </T>
      <T x={160} y={168} size={17} weight={400} fill="#fff" anchor="middle" face="display" spacing={0.3}>
        YOUR TRUSTED
      </T>
      <T x={160} y={192} size={17} weight={400} fill="#fff" anchor="middle" face="display" spacing={0.3}>
        PARTNER FOR
      </T>
      <T x={160} y={216} size={17} weight={400} fill="#fff" anchor="middle" face="display" spacing={0.3}>
        GLOBAL PROPERTY
      </T>
      <T x={160} y={244} size={8} fill="rgba(255,255,255,.7)" anchor="middle">
        Real estate, residence and citizenship — 26 countries.
      </T>
      <rect x={86} y={264} width={148} height={30} rx={15} fill={KGRE.accent} />
      <T x={160} y={283} size={8.5} weight={600} fill={KGRE.ink} anchor="middle">
        Book a Consultation
      </T>
      {(['01 | REAL ESTATE', '02 | IMMIGRATION', '03 | INVESTMENT'] as string[]).map((label, i) => (
        <T key={label} x={22} y={330 + i * 24} size={9} fill="#fff" face="display" spacing={0.4}>
          {label}
        </T>
      ))}

      <T x={160} y={438} size={7} fill={KGRE.body} anchor="middle" spacing={1.8}>
        GLOBAL PARTNER NETWORK
      </T>
      {['KNIGHT FRANK', 'EMAAR', 'COLLIERS', 'LENDLEASE'].map((p, i) => (
        <T
          key={p}
          x={90 + (i % 2) * 140}
          y={468 + Math.floor(i / 2) * 30}
          size={10}
          anchor="middle"
          face="display"
          spacing={0.8}
        >
          {p}
        </T>
      ))}
      <Box x={16} y={530} w={288} h={82} r={10} fill={KGRE.ground} stroke="none" />
      <circle cx={54} cy={572} r={20} fill={KGRE.accent} opacity="0.35" />
      <T x={86} y={566} size={11} weight={400} face="display">
        Mona Jalota
      </T>
      <T x={86} y={582} size={8} fill={KGRE.accentDeep}>
        Founder · 26 countries · 20+ press features
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileSolutions() {
  const groups: [string, string[]][] = [
    ['REAL ESTATE', ['Property Purchase & Sales', 'Property Investment', 'Property Management', 'Mortgage Solutions']],
    ['IMMIGRATION', ['Residence Permits', 'Citizenship by Investment', 'Relocation Support']],
    ['LIFESTYLE', ['Concierge', 'Interior Design', 'Legal · Tax · Banking']],
  ];
  return (
    <Screen palette={KGRE} viewBox="0 0 320 690">
      <MobileChrome brand="Krypton Global" title="Solutions" />
      <T x={22} y={130} size={15} weight={400} face="display" spacing={0.3}>
        TWO PATHWAYS
      </T>
      <T x={22} y={150} size={8} fill={KGRE.body}>
        Buy the property, or buy the residence. Often both.
      </T>
      {groups.map(([title, items], gi) => {
        const top = 190 + gi * 150;
        return (
          <g key={title}>
            <T x={22} y={top} size={7} weight={600} fill={KGRE.accentDeep} spacing={1.4}>
              {title}
            </T>
            {items.map((item, i) => (
              <g key={item}>
                <line x1={22} y1={top + 12 + i * 30} x2={298} y2={top + 12 + i * 30} stroke={KGRE.line} />
                <T x={22} y={top + 31 + i * 30} size={9}>
                  {item}
                </T>
                <T x={298} y={top + 31 + i * 30} size={9} fill={KGRE.body} anchor="end">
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

export function MobileProjects() {
  const projects: [string, string, string][] = [
    ['Emaar Beachfront', 'Dubai, UAE', 'AED 2.4M'],
    ['Battersea Power Station', 'London, UK', '£890K'],
    ['Sobha International City', 'Gurugram, India', '₹4.2 Cr'],
  ];
  return (
    <Screen palette={KGRE} viewBox="0 0 320 690">
      <MobileChrome brand="Krypton Global" title="Featured Projects" />
      <rect x="0" y="102" width="320" height="530" fill={KGRE.ground} />
      <T x={22} y={136} size={15} weight={400} face="display" spacing={0.3}>
        FOUR MARKETS
      </T>
      {['All', 'UAE', 'UK', 'India'].map((t, i) => (
        <g key={t}>
          <rect x={22 + i * 70} y={148} width={62} height={22} rx={11} fill={i === 0 ? KGRE.ink : '#fff'} stroke={KGRE.line} />
          <T x={53 + i * 70} y={163} size={7.5} weight={600} anchor="middle" fill={i === 0 ? '#fff' : KGRE.body}>
            {t}
          </T>
        </g>
      ))}
      {projects.map(([name, city, price], i) => (
        <g key={name}>
          <Box x={16} y={186 + i * 142} w={288} h={128} r={10} />
          <rect x={17} y={187 + i * 142} width={286} height={62} rx={9} fill="#22314F" />
          <rect x={190} y={200 + i * 142} width={96} height={40} fill="#5E749B" opacity="0.4" />
          <rect x={30} y={198 + i * 142} width={62} height={18} rx={9} fill={KGRE.accent} />
          <T x={61} y={211 + i * 142} size={7} weight={600} fill={KGRE.ink} anchor="middle">
            {city.split(',')[1]?.trim() ?? city}
          </T>
          <T x={30} y={272 + i * 142} size={10.5} weight={400} face="display">
            {name.length > 22 ? `${name.slice(0, 22)}…` : name}
          </T>
          <T x={30} y={288 + i * 142} size={8} fill={KGRE.body}>
            {city}
          </T>
          <T x={30} y={306 + i * 142} size={10} weight={600} fill={KGRE.accentDeep} face="display">
            {`From ${price}`}
          </T>
          <T x={288} y={306 + i * 142} size={8} fill={KGRE.body} anchor="end">
            Enquire →
          </T>
        </g>
      ))}
      <Pill
        x={16}
        y={594}
        w={288}
        h={30}
        label="Request the full portfolio"
        fill={KGRE.accent}
        color={KGRE.ink}
      />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileContact() {
  return (
    <Screen palette={KGRE} viewBox="0 0 320 690">
      <MobileChrome brand="Krypton Global" title="Contact Us" />
      <T x={22} y={130} size={15} weight={400} face="display" spacing={0.3}>
        BOOK A CONSULTATION
      </T>
      <T x={22} y={150} size={8} fill={KGRE.body}>
        Founder-led, from the first call.
      </T>
      <Box x={16} y={168} w={288} h={80} r={10} fill={KGRE.ground} stroke="none" />
      <circle cx={54} cy={208} r={20} fill={KGRE.accent} opacity="0.35" />
      <T x={86} y={202} size={11} weight={400} face="display">
        Mona Jalota
      </T>
      <T x={86} y={218} size={8} fill={KGRE.accentDeep}>
        Founder · 26 countries
      </T>
      {['Full name', 'Email address', 'Phone (with country code)'].map((label, i) => (
        <g key={label}>
          <T x={22} y={286 + i * 62} size={7.5} fill={KGRE.body}>
            {label}
          </T>
          <rect x={22} y={294 + i * 62} width={276} height={32} rx={8} fill="#fff" stroke={KGRE.line} />
        </g>
      ))}
      <T x={22} y={472} size={7.5} fill={KGRE.body}>
        I am interested in
      </T>
      {['Real Estate', 'Immigration', 'Both'].map((t, i) => (
        <g key={t}>
          <rect
            x={22 + i * 94}
            y={480}
            width={84}
            height={30}
            rx={8}
            fill={i === 2 ? KGRE.ink : '#fff'}
            stroke={i === 2 ? KGRE.ink : KGRE.line}
          />
          <T x={64 + i * 94} y={499} size={8} weight={600} anchor="middle" fill={i === 2 ? '#fff' : KGRE.body}>
            {t}
          </T>
        </g>
      ))}
      <Pill x={16} y={534} w={288} h={34} label="Request a Consultation" fill={KGRE.accent} color={KGRE.ink} />
      <T x={160} y={592} size={7.5} fill={KGRE.body} anchor="middle">
        Knight Frank · Emaar · Colliers · Lendlease
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

/* --------------------------------------------------- diagrams and composites */

export const KgreArchitecture = () => (
  <ArchitectureDiagram
    palette={KGRE}
    root="kgre.co"
    endpoints={['Book a Consultation', 'Enquire on a Project', 'WhatsApp the Desk']}
    note="Two service lines that most visitors need together — so every property page offers the residence path, and every residence page offers property."
    groups={[
      {
        branch: 'Real Estates',
        leaves: ['Property Purchase & Sales', 'Property Investment', 'Property Management', 'Mortgage Solutions'],
      },
      {
        branch: 'Immigration',
        leaves: ['Residence Permits', 'Citizenship by Investment', 'Relocation Support', 'Legal & Tax Partners'],
      },
      { branch: 'Featured Projects', leaves: ['UAE', 'United Kingdom', 'India', 'USA'] },
      { branch: 'About', leaves: ['Mona Jalota — Founder', 'Partner Network', 'Press & Media'] },
      { branch: 'Insights', leaves: ['Blogs', 'Market Notes'] },
      { branch: 'Contact', leaves: ['Consultation Request', 'Offices · Dubai'] },
    ]}
  />
);

export const KgreFlow = () => (
  <FlowDiagram
    palette={KGRE}
    note="Property and residence are one decision for this buyer, so the flow deliberately refuses to treat them as two funnels."
    columns={[
      { title: 'Entry', items: ['Press feature', 'Search: Dubai property', 'Referral', 'Instagram / LinkedIn'] },
      { title: 'Landing', items: ['Homepage', 'Featured project', 'Immigration programme'] },
      {
        title: 'Qualify',
        items: ['Which market', 'Property or residence', 'Founder credibility', 'Partner network'],
      },
      { title: 'Decide', items: ['Book consultation', 'Enquire on a project', 'WhatsApp the desk'] },
      { title: 'Outcome', items: ['Consultation booked', 'Portfolio requested', 'Added to the list'] },
    ]}
  />
);

export const KgreWireframes = () => (
  <WireframeScatter
    palette={KGRE}
    captions={[
      'Mobile home',
      'Solutions split',
      'Project card',
      'Consultation form',
      'Desktop project grid',
      'Founder block',
      'Desktop home',
      'Partner wall',
    ]}
  />
);

export const KgreResearch = () => <ResearchBackdrop palette={KGRE} />;
export const KgreAudience = () => <AudienceBackdrop palette={KGRE} />;

export function KgreDeviceStage() {
  return (
    <div className={styles.stage}>
      <div className={styles.stageArt}>
        <DeviceStage palette={KGRE} />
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
            <MobileProjects />
          </PhoneFrame>
          <PhoneFrame>
            <MobileContact />
          </PhoneFrame>
        </PhoneRow>
      </div>
    </div>
  );
}

export function KgreMobileRow() {
  return (
    <PhoneRow>
      <PhoneFrame caption="Home">
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame caption="Solutions">
        <MobileSolutions />
      </PhoneFrame>
      <PhoneFrame caption="Projects">
        <MobileProjects />
      </PhoneFrame>
      <PhoneFrame caption="Contact">
        <MobileContact />
      </PhoneFrame>
    </PhoneRow>
  );
}

export function KgreRoleDevices() {
  return (
    <PhoneRow>
      <PhoneFrame>
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame>
        <MobileProjects />
      </PhoneFrame>
      <PhoneFrame>
        <MobileContact />
      </PhoneFrame>
    </PhoneRow>
  );
}
