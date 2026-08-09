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
 * NiHTEK® — screens, diagrams and composites.
 *
 * Palette from the live site: institutional navy, the gold used on product
 * marks, a teal secondary, and an off-white ground. Montserrat throughout,
 * which is the single face the live site ships.
 */
export const NIHTEK: Palette = {
  ink: '#002D72',
  body: '#4A4A4A',
  accent: '#E0B054',
  accentDeep: '#A97C1E',
  ground: '#F5F5F5',
  paper: '#FFFFFF',
  line: '#E4E4E4',
  night: '#001A42',
  display: 'montserrat',
  ui: 'montserrat',
};

const TEAL = '#00C2CB';
const NAV = ['Technology', 'NiHPRO®', 'KARBFiX®', 'Partners', 'Insights', 'About'];
const TABS = ['Home', 'Tech', 'Partners', 'Contact'];

/** The nature field the live hero runs as video. */
function HeroField({ w, h, y = 0 }: { w: number; h: number; y?: number }) {
  return (
    <>
      <defs>
        <linearGradient id="nih-hero" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#3E5B23" />
          <stop offset="45%" stopColor="#7E8F35" />
          <stop offset="100%" stopColor="#C8B45C" />
        </linearGradient>
      </defs>
      <rect x="0" y={y} width={w} height={h} fill="url(#nih-hero)" />
      {/* stems */}
      {Array.from({ length: 7 }).map((_, i) => (
        <path
          key={i}
          d={`M${w * 0.05 + i * w * 0.09} ${y + h} C ${w * 0.08 + i * w * 0.09} ${y + h * 0.6}, ${w * 0.02 + i * w * 0.09} ${y + h * 0.4}, ${w * 0.09 + i * w * 0.09} ${y + h * 0.16}`}
          fill="none"
          stroke="#2E4A18"
          strokeOpacity="0.5"
          strokeWidth={w * 0.004}
        />
      ))}
      {Array.from({ length: 14 }).map((_, i) => (
        <ellipse
          key={i}
          cx={w * 0.06 + (i % 7) * w * 0.09 + (i > 6 ? w * 0.03 : 0)}
          cy={y + h * (0.28 + (i % 4) * 0.13)}
          rx={w * 0.018}
          ry={w * 0.01}
          fill="#4F7226"
          opacity="0.6"
          transform={`rotate(${i % 2 ? -28 : 22} ${w * 0.06 + (i % 7) * w * 0.09} ${y + h * (0.28 + (i % 4) * 0.13)})`}
        />
      ))}
      <rect x="0" y={y} width={w} height={h} fill="#1A2A0C" opacity="0.28" />
    </>
  );
}

/* ------------------------------------------------------------------- desktop */

export function HomeScreen() {
  const techs: [string, string, string][] = [
    ['NiHPRO®', 'Protein technology', 'Patent-pending. Higher bioavailability without the whey aftertaste.'],
    ['KARBFiX®', 'Clear energy technology', 'Sustained carbohydrate release engineered for endurance formats.'],
  ];
  return (
    <Screen palette={NIHTEK} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <HeroField w={1200} h={400} />

      {/* the live nav: logo, brochure pill, hamburger, language globe */}
      <path d="M40 40 l14 -20 l6 22 l14 -20" fill="none" stroke="#fff" strokeWidth="4" strokeLinejoin="round" />
      <rect x={900} y={22} width={148} height={32} rx={16} fill={NIHTEK.ground} />
      <T x={974} y={43} size={9.5} weight={600} anchor="middle">
        Download Brochure
      </T>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={1076} y={30 + i * 6} width={22} height={2} rx={1} fill="#fff" />
      ))}
      <circle cx={1140} cy={38} r={11} fill="none" stroke="#fff" strokeWidth="1.6" />
      <path d="M1129 38h22M1140 27c5 6 5 16 0 22M1140 27c-5 6-5 16 0 22" fill="none" stroke="#fff" strokeWidth="1.2" />

      <T x={600} y={228} size={42} weight={500} fill="#fff" anchor="middle" spacing={-0.4}>
        Nature’s Innovative Health
      </T>
      <T x={600} y={264} size={12.5} fill="rgba(255,255,255,.85)" anchor="middle">
        Branded ingredient technologies for the world’s sports nutrition manufacturers.
      </T>

      {/* B2B positioning strip */}
      <rect x="0" y="400" width="1200" height="64" fill={NIHTEK.ink} />
      {['B2B INGREDIENT TECHNOLOGY', 'PATENT-PENDING', '7+ GLOBAL PARTNERS', '100+ YRS COMBINED R&D'].map((s, i) => (
        <T key={s} x={120 + i * 300} y={438} size={9} fill={NIHTEK.accent} anchor="middle" spacing={1.6}>
          {s}
        </T>
      ))}

      <T x={72} y={528} size={9.5} weight={600} fill={NIHTEK.accentDeep} spacing={2.4}>
        THE TECHNOLOGIES
      </T>
      <T x={72} y={566} size={28} weight={600} spacing={-0.5}>
        Two branded ingredients, one science team
      </T>
      {techs.map(([name, kind, body], i) => (
        <g key={name}>
          <Box x={72 + i * 552} y={594} w={528} h={150} r={8} />
          <rect x={72 + i * 552} y={594} width={528} height={4} fill={i === 0 ? NIHTEK.accent : TEAL} />
          <T x={104 + i * 552} y={640} size={22} weight={700} fill={NIHTEK.ink}>
            {name}
          </T>
          <T x={104 + i * 552} y={662} size={10} fill={i === 0 ? NIHTEK.accentDeep : '#00868C'}>
            {kind}
          </T>
          <T x={104 + i * 552} y={690} size={10} fill={NIHTEK.body}>
            {body.slice(0, 52)}
          </T>
          <T x={104 + i * 552} y={706} size={10} fill={NIHTEK.body}>
            {body.slice(52)}
          </T>
          <T x={104 + i * 552} y={730} size={9} weight={600} fill={NIHTEK.ink}>
            See the technology →
          </T>
        </g>
      ))}
    </Screen>
  );
}

export function TechnologyScreen() {
  const specs: [string, string][] = [
    ['Bioavailability', '+38% vs. standard whey isolate'],
    ['Allergen profile', 'Zero major allergens'],
    ['Format', 'Powder · RTD · bar-compatible'],
    ['Certification', 'Kosher · Halal · Non-GMO'],
  ];
  return (
    <Screen palette={NIHTEK} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="NiHTEK®" items={NAV} cta="Download Brochure" />

      <rect x="0" y="54" width="1200" height="200" fill={NIHTEK.ground} />
      <T x={72} y={104} size={9} fill={NIHTEK.body}>
        Technology / NiHPRO®
      </T>
      <T x={72} y={158} size={40} weight={700} spacing={-0.8}>
        NiHPRO®
      </T>
      <T x={72} y={190} size={12} fill={NIHTEK.body}>
        Patent-pending protein technology for manufacturers who need performance without the aftertaste.
      </T>
      <rect x={72} y={208} width={132} height={26} rx={4} fill={NIHTEK.accent} opacity="0.3" />
      <T x={138} y={225} size={8.5} weight={600} fill={NIHTEK.accentDeep} anchor="middle">
        PATENT PENDING
      </T>

      {/* the explainer: three steps, translated for non-scientists */}
      <T x={72} y={306} size={16} weight={600}>
        How it works, in three steps
      </T>
      {(['Source', 'Process', 'Deliver'] as string[]).map((step, i) => (
        <g key={step}>
          <Box x={72 + i * 356} y={330} w={332} h={158} r={8} />
          <circle cx={104 + i * 356} cy={366} r={14} fill={NIHTEK.accent} opacity="0.35" />
          <T x={104 + i * 356} y={370} size={11} weight={700} anchor="middle">
            {String(i + 1)}
          </T>
          <T x={132 + i * 356} y={370} size={13} weight={600}>
            {step}
          </T>
          <Bar x={96 + i * 356} y={396} w={280} />
          <Bar x={96 + i * 356} y={412} w={280} />
          <Bar x={96 + i * 356} y={428} w={200} />
          <T x={96 + i * 356} y={462} size={9} fill={NIHTEK.body}>
            Explained without a single unexplained term.
          </T>
        </g>
      ))}

      {/* spec table — what a buyer actually asks */}
      <T x={72} y={548} size={16} weight={600}>
        What a formulator asks first
      </T>
      {specs.map(([k, v], i) => (
        <g key={k}>
          <line x1={72} y1={566 + i * 40} x2={704} y2={566 + i * 40} stroke={NIHTEK.line} />
          <T x={72} y={592 + i * 40} size={10.5} fill={NIHTEK.body}>
            {k}
          </T>
          <T x={704} y={592 + i * 40} size={10.5} weight={600} anchor="end">
            {v}
          </T>
        </g>
      ))}

      <Box x={760} y={548} w={368} h={182} r={8} fill={NIHTEK.ground} stroke="none" />
      <T x={790} y={586} size={13} weight={600}>
        Request the technical dossier
      </T>
      <T x={790} y={608} size={9.5} fill={NIHTEK.body}>
        Full spec sheet, COA and sampling terms.
      </T>
      {['Formulation support included', 'Samples shipped worldwide', 'NDA on request'].map((item, i) => (
        <g key={item}>
          <Check cx={798} cy={636 + i * 24} r={6} />
          <T x={814} y={639 + i * 24} size={9} fill={NIHTEK.body}>
            {item}
          </T>
        </g>
      ))}
      <Pill x={790} y={694} w={308} h={30} label="Download Brochure" />
    </Screen>
  );
}

export function PartnersScreen() {
  const certs: [string, string][] = [
    ['Kosher', 'Certified'],
    ['Halal', 'Certified'],
    ['Non-GMO', 'Verified'],
    ['Allergen-free', 'Zero major allergens'],
  ];
  return (
    <Screen palette={NIHTEK} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill={NIHTEK.ground} />
      <SiteNav brand="NiHTEK®" items={NAV} cta="Download Brochure" />

      <T x={600} y={122} size={9.5} weight={600} fill={NIHTEK.accentDeep} anchor="middle" spacing={2.4}>
        GLOBAL PARTNERS
      </T>
      <T x={600} y={166} size={32} weight={600} anchor="middle" spacing={-0.5}>
        Who already formulates with us
      </T>
      <T x={600} y={194} size={11} fill={NIHTEK.body} anchor="middle">
        The first question a manufacturer asks is not what it does — it is who else is using it.
      </T>

      {['NUTRITECH', 'DAY ONE', 'MY WELLNESS', 'VITALINE', 'PEAK LABS', 'CORE NUTRA', 'BIOFORM'].map((p, i) => (
        <g key={p}>
          <Box
            x={72 + (i % 4) * 268}
            y={226 + Math.floor(i / 4) * 116}
            w={244}
            h={96}
            r={8}
            fill="#fff"
          />
          <T
            x={194 + (i % 4) * 268}
            y={280 + Math.floor(i / 4) * 116}
            size={15}
            weight={600}
            anchor="middle"
            fill={NIHTEK.ink}
            spacing={1.2}
          >
            {p}
          </T>
        </g>
      ))}

      <rect x="0" y="470" width="1200" height="132" fill={NIHTEK.ink} />
      <T x={600} y={508} size={9.5} fill={NIHTEK.accent} anchor="middle" spacing={2.2}>
        MANUFACTURING & COMPLIANCE
      </T>
      {certs.map(([name, sub], i) => (
        <g key={name}>
          <T x={188 + i * 276} y={548} size={15} weight={600} fill="#fff" anchor="middle">
            {name}
          </T>
          <T x={188 + i * 276} y={570} size={9} fill="rgba(255,255,255,.6)" anchor="middle">
            {sub}
          </T>
        </g>
      ))}

      <T x={72} y={650} size={16} weight={600}>
        The science team behind it
      </T>
      {(['PhD, Food Technology', 'PhD, Nutritional Biochem', 'MSc, Process Engineering'] as string[]).map((r, i) => (
        <g key={r}>
          <Box x={72 + i * 356} y={670} w={332} h={76} r={8} fill="#fff" />
          <circle cx={110 + i * 356} cy={708} r={18} fill={TEAL} opacity="0.3" />
          <T x={142 + i * 356} y={704} size={11} weight={600}>
            {r}
          </T>
          <T x={142 + i * 356} y={720} size={8.5} fill={NIHTEK.body}>
            100+ years combined R&amp;D
          </T>
        </g>
      ))}
    </Screen>
  );
}

export function InsightsScreen() {
  const posts: [string, string, string][] = [
    ['Video · 8 min', 'Why bioavailability beats', 'raw protein percentage'],
    ['Article · 6 min', 'Reading a COA:', 'what actually matters'],
    ['Video · 11 min', 'Formulating an RTD', 'without the chalk'],
    ['Article · 5 min', 'Allergen-free claims', 'and what they legally require'],
    ['Video · 7 min', 'Inside the KARBFiX®', 'release curve'],
    ['Article · 9 min', 'Branded ingredients', 'and shelf-facing value'],
  ];
  return (
    <Screen palette={NIHTEK} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="NiHTEK®" items={NAV} cta="Download Brochure" />
      <T x={72} y={122} size={9.5} weight={600} fill={NIHTEK.accentDeep} spacing={2.4}>
        INSIGHTS HUB
      </T>
      <T x={72} y={166} size={32} weight={600} spacing={-0.5}>
        Category authority, on video
      </T>
      {['All', 'Video', 'Articles', 'Technical'].map((t, i) => (
        <g key={t}>
          <rect x={72 + i * 112} y={190} width={102} height={26} rx={4} fill={i === 0 ? NIHTEK.ink : NIHTEK.ground} />
          <T x={123 + i * 112} y={207} size={9} weight={600} anchor="middle" fill={i === 0 ? '#fff' : NIHTEK.body}>
            {t}
          </T>
        </g>
      ))}
      {posts.map(([meta, l1, l2], i) => {
        const x = 72 + (i % 3) * 356;
        const y = 244 + Math.floor(i / 3) * 248;
        const isVideo = meta.startsWith('Video');
        return (
          <g key={l1}>
            <Box x={x} y={y} w={332} h={224} r={8} />
            <rect x={x + 1} y={y + 1} width={330} height={104} rx={7} fill={NIHTEK.ink} />
            {isVideo && (
              <>
                <circle cx={x + 166} cy={y + 53} r={20} fill="#fff" opacity="0.9" />
                <path d={`M${x + 160} ${y + 44} l16 9 l-16 9 z`} fill={NIHTEK.ink} />
              </>
            )}
            {!isVideo && <rect x={x + 130} y={y + 36} width={72} height={34} rx={4} fill={TEAL} opacity="0.5" />}
            <T x={x + 22} y={y + 132} size={9} fill={NIHTEK.accentDeep}>
              {meta}
            </T>
            <T x={x + 22} y={y + 156} size={12.5} weight={600}>
              {l1}
            </T>
            <T x={x + 22} y={y + 174} size={12.5} weight={600}>
              {l2}
            </T>
            <Bar x={x + 22} y={y + 190} w={272} />
            <Bar x={x + 22} y={y + 204} w={214} />
          </g>
        );
      })}
    </Screen>
  );
}

/* -------------------------------------------------------------------- mobile */

export function MobileHome() {
  return (
    <Screen palette={NIHTEK} viewBox="0 0 320 690">
      <rect width="320" height="690" fill="#fff" />
      <HeroField w={320} h={300} />
      <path d="M20 34 l8 -12 l4 13 l8 -12" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={262} y={26 + i * 5} width={18} height={1.8} rx={1} fill="#fff" />
      ))}
      <circle cx={296} cy={32} r={8} fill="none" stroke="#fff" strokeWidth="1.3" />
      <T x={160} y={158} size={20} weight={500} fill="#fff" anchor="middle" spacing={-0.2}>
        Nature’s Innovative
      </T>
      <T x={160} y={184} size={20} weight={500} fill="#fff" anchor="middle" spacing={-0.2}>
        Health
      </T>
      <T x={160} y={208} size={8} fill="rgba(255,255,255,.85)" anchor="middle">
        Branded ingredient technology, B2B.
      </T>
      <rect x={86} y={226} width={148} height={30} rx={15} fill="#fff" />
      <T x={160} y={245} size={8.5} weight={600} anchor="middle">
        Download Brochure
      </T>
      <rect x="0" y="300" width="320" height="44" fill={NIHTEK.ink} />
      <T x={160} y={327} size={7} fill={NIHTEK.accent} anchor="middle" spacing={1.2}>
        PATENT-PENDING · 7+ GLOBAL PARTNERS
      </T>
      <T x={22} y={382} size={7} weight={600} fill={NIHTEK.accentDeep} spacing={1.8}>
        THE TECHNOLOGIES
      </T>
      {([['NiHPRO®', 'Protein technology', NIHTEK.accent], ['KARBFiX®', 'Clear energy technology', TEAL]] as [string, string, string][]).map(
        ([name, kind, c], i) => (
          <g key={name}>
            <Box x={16} y={398 + i * 96} w={288} h={82} r={8} />
            <rect x={16} y={398 + i * 96} width={288} height={3} fill={c} />
            <T x={36} y={432 + i * 96} size={16} weight={700}>
              {name}
            </T>
            <T x={36} y={450 + i * 96} size={8} fill={i === 0 ? NIHTEK.accentDeep : '#00868C'}>
              {kind}
            </T>
            <T x={36} y={468 + i * 96} size={7.5} fill={NIHTEK.body}>
              Translated for buyers, not chemists.
            </T>
            <T x={288} y={450 + i * 96} size={10} fill={NIHTEK.ink} anchor="end">
              ›
            </T>
          </g>
        ),
      )}
      <T x={160} y={614} size={7} fill={NIHTEK.body} anchor="middle" spacing={1.4}>
        KOSHER · HALAL · NON-GMO · ALLERGEN-FREE
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileTechnology() {
  const specs: [string, string][] = [
    ['Bioavailability', '+38%'],
    ['Allergens', 'Zero major'],
    ['Formats', 'Powder · RTD · bar'],
    ['Certification', 'Kosher · Halal'],
  ];
  return (
    <Screen palette={NIHTEK} viewBox="0 0 320 690">
      <MobileChrome brand="NiHTEK®" title="NiHPRO®" />
      <T x={22} y={136} size={26} weight={700} spacing={-0.5}>
        NiHPRO®
      </T>
      <rect x={22} y={148} width={104} height={20} rx={4} fill={NIHTEK.accent} opacity="0.3" />
      <T x={74} y={162} size={7} weight={600} fill={NIHTEK.accentDeep} anchor="middle">
        PATENT PENDING
      </T>
      <T x={22} y={192} size={8.5} fill={NIHTEK.body}>
        Protein technology for manufacturers who
      </T>
      <T x={22} y={206} size={8.5} fill={NIHTEK.body}>
        need performance without the aftertaste.
      </T>
      {(['Source', 'Process', 'Deliver'] as string[]).map((step, i) => (
        <g key={step}>
          <Box x={16} y={226 + i * 74} w={288} h={62} r={8} />
          <circle cx={44} cy={257 + i * 74} r={12} fill={NIHTEK.accent} opacity="0.35" />
          <T x={44} y={261 + i * 74} size={10} weight={700} anchor="middle">
            {String(i + 1)}
          </T>
          <T x={68} y={252 + i * 74} size={11} weight={600}>
            {step}
          </T>
          <T x={68} y={268 + i * 74} size={7.5} fill={NIHTEK.body}>
            No unexplained terms, anywhere.
          </T>
        </g>
      ))}
      <T x={22} y={476} size={10} weight={600}>
        What a formulator asks first
      </T>
      {specs.map(([k, v], i) => (
        <g key={k}>
          <line x1={22} y1={490 + i * 30} x2={298} y2={490 + i * 30} stroke={NIHTEK.line} />
          <T x={22} y={510 + i * 30} size={8.5} fill={NIHTEK.body}>
            {k}
          </T>
          <T x={298} y={510 + i * 30} size={8.5} weight={600} anchor="end">
            {v}
          </T>
        </g>
      ))}
      <Pill x={16} y={596} w={288} h={30} label="Download Brochure" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobilePartners() {
  return (
    <Screen palette={NIHTEK} viewBox="0 0 320 690">
      <MobileChrome brand="NiHTEK®" title="Global Partners" />
      <rect x="0" y="102" width="320" height="530" fill={NIHTEK.ground} />
      <T x={22} y={136} size={16} weight={600} spacing={-0.3}>
        Who formulates with us
      </T>
      <T x={22} y={154} size={8} fill={NIHTEK.body}>
        The first question is never what it does.
      </T>
      {['NUTRITECH', 'DAY ONE', 'MY WELLNESS', 'VITALINE', 'PEAK LABS', 'CORE NUTRA'].map((p, i) => (
        <g key={p}>
          <Box
            x={16 + (i % 2) * 148}
            y={176 + Math.floor(i / 2) * 84}
            w={140}
            h={70}
            r={8}
            fill="#fff"
          />
          <T
            x={86 + (i % 2) * 148}
            y={216 + Math.floor(i / 2) * 84}
            size={10}
            weight={600}
            anchor="middle"
            spacing={0.8}
          >
            {p}
          </T>
        </g>
      ))}
      <rect x="0" y="436" width="320" height="96" fill={NIHTEK.ink} />
      <T x={160} y={464} size={7} fill={NIHTEK.accent} anchor="middle" spacing={1.4}>
        MANUFACTURING & COMPLIANCE
      </T>
      {(['Kosher', 'Halal', 'Non-GMO', 'Allergen-free'] as string[]).map((c, i) => (
        <T
          key={c}
          x={80 + (i % 2) * 160}
          y={492 + Math.floor(i / 2) * 24}
          size={9.5}
          weight={600}
          fill="#fff"
          anchor="middle"
        >
          {c}
        </T>
      ))}
      <T x={22} y={568} size={10} weight={600}>
        100+ years combined R&amp;D
      </T>
      <T x={22} y={586} size={8} fill={NIHTEK.body}>
        A PhD science team, named on the site.
      </T>
      <Pill x={16} y={598} w={288} h={26} label="Meet the team" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileContact() {
  return (
    <Screen palette={NIHTEK} viewBox="0 0 320 690">
      <MobileChrome brand="NiHTEK®" title="Request a Sample" />
      <T x={22} y={132} size={16} weight={600} spacing={-0.3}>
        Request the dossier
      </T>
      <T x={22} y={150} size={8} fill={NIHTEK.body}>
        Spec sheet, COA and sampling terms.
      </T>
      {['Company name', 'Work email', 'Product category', 'Target format'].map((label, i) => (
        <g key={label}>
          <T x={22} y={186 + i * 62} size={7.5} fill={NIHTEK.body}>
            {label}
          </T>
          <rect x={22} y={194 + i * 62} width={276} height={32} rx={4} fill="#fff" stroke={NIHTEK.line} />
        </g>
      ))}
      <T x={22} y={434} size={7.5} fill={NIHTEK.body}>
        Interested in
      </T>
      {(['NiHPRO®', 'KARBFiX®', 'Both'] as string[]).map((t, i) => (
        <g key={t}>
          <rect
            x={22 + i * 94}
            y={442}
            width={84}
            height={30}
            rx={4}
            fill={i === 2 ? NIHTEK.ink : '#fff'}
            stroke={i === 2 ? NIHTEK.ink : NIHTEK.line}
          />
          <T x={64 + i * 94} y={461} size={8} weight={600} anchor="middle" fill={i === 2 ? '#fff' : NIHTEK.body}>
            {t}
          </T>
        </g>
      ))}
      {['Formulation support included', 'Samples shipped worldwide', 'NDA on request'].map((item, i) => (
        <g key={item}>
          <Check cx={30} cy={506 + i * 26} r={6} />
          <T x={46} y={509 + i * 26} size={8.5} fill={NIHTEK.body}>
            {item}
          </T>
        </g>
      ))}
      <Pill x={16} y={588} w={288} h={34} label="Download Brochure" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

/* --------------------------------------------------- diagrams and composites */

export const NihtekArchitecture = () => (
  <ArchitectureDiagram
    palette={NIHTEK}
    root="nihtek.com"
    endpoints={['Download Brochure', 'Request a Sample', 'Talk to the Science Team']}
    note="A B2B site with no cart: every branch ends at a dossier, a sample, or a conversation with a scientist."
    groups={[
      {
        branch: 'NiHPRO®',
        leaves: ['The technology', 'Bioavailability data', 'Formats & formulation', 'Spec sheet & COA'],
      },
      {
        branch: 'KARBFiX®',
        leaves: ['The technology', 'Release curve', 'Formats & formulation', 'Spec sheet & COA'],
      },
      {
        branch: 'Trust & Proof',
        leaves: ['Global partner wall', 'Certifications', 'Manufacturing', 'The science team'],
      },
      { branch: 'Insights Hub', leaves: ['Video explainers', 'Technical articles', 'Category notes'] },
      { branch: 'About', leaves: ['The company', 'R&D capability', 'Contact'] },
      { branch: 'Buyers', leaves: ['Brand owners', 'Contract manufacturers'] },
    ]}
  />
);

export const NihtekFlow = () => (
  <FlowDiagram
    palette={NIHTEK}
    note="B2B ingredient buying runs on evidence and reference, not persuasion — so the partner wall sits before the science, not after it."
    columns={[
      { title: 'Entry', items: ['Trade show floor', 'Search: branded protein', 'Distributor referral', 'LinkedIn'] },
      { title: 'Landing', items: ['Homepage', 'Technology page', 'Insights video'] },
      {
        title: 'Qualify',
        items: ['Who else uses it', 'Certifications & COA', 'Bioavailability data', 'Formats supported'],
      },
      { title: 'Decide', items: ['Download brochure', 'Request a sample', 'Book the science team'] },
      { title: 'Outcome', items: ['Dossier in hand', 'Sample shipped', 'Formulation call booked'] },
    ]}
  />
);

export const NihtekWireframes = () => (
  <WireframeScatter
    palette={NIHTEK}
    captions={[
      'Mobile home',
      'Technology page',
      'Partner wall',
      'Sample request',
      'Desktop technology',
      'Certifications',
      'Desktop home',
      'Insights hub',
    ]}
  />
);

export const NihtekResearch = () => <ResearchBackdrop palette={NIHTEK} />;
export const NihtekAudience = () => <AudienceBackdrop palette={NIHTEK} />;

export function NihtekDeviceStage() {
  return (
    <div className={styles.stage}>
      <div className={styles.stageArt}>
        <DeviceStage palette={NIHTEK} />
      </div>
      <div className={styles.stageInner}>
        <PhoneRow>
          <PhoneFrame>
            <MobileHome />
          </PhoneFrame>
          <PhoneFrame>
            <MobileTechnology />
          </PhoneFrame>
          <PhoneFrame>
            <MobilePartners />
          </PhoneFrame>
          <PhoneFrame>
            <MobileContact />
          </PhoneFrame>
        </PhoneRow>
      </div>
    </div>
  );
}

export function NihtekMobileRow() {
  return (
    <PhoneRow>
      <PhoneFrame caption="Home">
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame caption="NiHPRO®">
        <MobileTechnology />
      </PhoneFrame>
      <PhoneFrame caption="Partners">
        <MobilePartners />
      </PhoneFrame>
      <PhoneFrame caption="Request a sample">
        <MobileContact />
      </PhoneFrame>
    </PhoneRow>
  );
}

export function NihtekRoleDevices() {
  return (
    <PhoneRow>
      <PhoneFrame>
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame>
        <MobileTechnology />
      </PhoneFrame>
      <PhoneFrame>
        <MobilePartners />
      </PhoneFrame>
    </PhoneRow>
  );
}
