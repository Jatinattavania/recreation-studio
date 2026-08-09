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
 * Unicorn Medi Spa — screens, diagrams and composites.
 *
 * Palette and typefaces are lifted from the live site's own stylesheet: cream
 * ground, soft pink accent, near-black primary, Playfair Display headlines.
 */
export const UNICORN: Palette = {
  ink: '#1A1A1A',
  body: '#505050',
  accent: '#EA8BBA',
  accentDeep: '#B4557F',
  ground: '#F5F1E8',
  paper: '#FFFFFF',
  line: '#ECECEC',
  night: '#120A0E',
  display: 'serif',
  ui: 'sans',
};

const OFFWHITE = '#FAFAFA';
const STAR = '#F4BE28';
const NAV = ['Weight Loss', 'Aesthetics', 'Products', 'Financing', 'About', 'Contact Us'];
const TABS = ['Home', 'Services', 'Book', 'Team'];

/* ------------------------------------------------------------------- desktop */

export function HomeScreen() {
  const stats: [string, string][] = [
    ['4.8 ★', 'Google Rating'],
    ['30+', 'Years in Vegas'],
    ['20+', 'Services'],
    ['8', 'Providers'],
  ];
  const cats: [string, string][] = [
    ['Medical Weight Loss', 'GLP-1 therapy, appetite support, labs'],
    ['Aesthetics', 'Injectables, fillers, contouring'],
    ['Products & Financing', 'Nutrafol®, PatientFi plans'],
  ];
  return (
    <Screen palette={UNICORN} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Unicorn" items={NAV} cta="Book Online" />

      <rect x="0" y="54" width="1200" height="386" fill={UNICORN.ground} />
      <ellipse cx="990" cy="250" rx="270" ry="190" fill={UNICORN.accent} opacity="0.3" />
      <ellipse cx="1090" cy="330" rx="170" ry="120" fill="#fff" opacity="0.45" />

      <T x={72} y={132} size={10.5} weight={600} fill={UNICORN.accentDeep} spacing={2.6}>
        LAS VEGAS · SINCE 1993
      </T>
      <T x={72} y={196} size={50} weight={700} face="display" spacing={-1}>
        Look Better.
      </T>
      <T x={72} y={250} size={50} weight={700} face="display" spacing={-1}>
        Feel Better.
      </T>
      <T x={72} y={286} size={12.5} fill={UNICORN.body}>
        Physician-supervised weight loss and aesthetic care from board-certified providers.
      </T>
      <Pill x={72} y={310} w={168} h={34} label="Book a Free Consultation" />
      <rect x={252} y={310} width={132} height={34} rx={17} fill="none" stroke={UNICORN.ink} />
      <T x={318} y={331} size={9} weight={600} anchor="middle">
        Weight Loss Calculator
      </T>

      {stats.map(([val, lbl], i) => (
        <g key={lbl}>
          <Box x={640 + (i % 2) * 156} y={150 + Math.floor(i / 2) * 74} w={140} h={62} r={12} />
          <T
            x={710 + (i % 2) * 156}
            y={186 + Math.floor(i / 2) * 74}
            size={19}
            weight={700}
            anchor="middle"
            face="display"
          >
            {val}
          </T>
          <T
            x={710 + (i % 2) * 156}
            y={202 + Math.floor(i / 2) * 74}
            size={8.5}
            fill={UNICORN.body}
            anchor="middle"
          >
            {lbl}
          </T>
        </g>
      ))}

      <T x={72} y={492} size={22} weight={700} face="display" spacing={-0.4}>
        20+ treatments, three clear paths
      </T>
      {cats.map(([title, sub], i) => (
        <g key={title}>
          <Box x={72 + i * 356} y={516} w={332} h={168} />
          <rect x={72 + i * 356} y={516} width={332} height={4} rx={2} fill={UNICORN.accent} />
          <circle cx={104 + i * 356} cy={556} r={13} fill={UNICORN.accent} opacity="0.3" />
          <T x={94 + i * 356} y={592} size={14} weight={600} face="display">
            {title}
          </T>
          <T x={94 + i * 356} y={612} size={9.5} fill={UNICORN.body}>
            {sub}
          </T>
          <Bar x={94 + i * 356} y={630} w={250} />
          <Bar x={94 + i * 356} y={644} w={196} />
          <T x={94 + i * 356} y={670} size={9} weight={600} fill={UNICORN.accentDeep}>
            Explore treatments →
          </T>
        </g>
      ))}

      <rect x="0" y="712" width="1200" height="68" fill={OFFWHITE} />
      <T x={600} y={742} size={10} fill={UNICORN.body} anchor="middle">
        “Hundreds of five-star reviews from Las Vegas patients since 1993”
      </T>
      <T x={600} y={758} size={12} weight={700} fill={STAR} anchor="middle">
        ★★★★★
      </T>
    </Screen>
  );
}

export function CalculatorScreen() {
  const bars = [42, 58, 72, 84, 94, 100];
  const inputs: [string, string, number][] = [
    ['Current weight', '218 lb', 0.72],
    ['Goal weight', '165 lb', 0.34],
  ];
  const results: [string, string][] = [
    ['Month 6', '165 lb'],
    ['Avg. weekly', '−2.1 lb'],
    ['Check-ins', 'Every 4 wks'],
  ];
  return (
    <Screen palette={UNICORN} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Unicorn" items={NAV} cta="Book Online" />
      <rect x="0" y="54" width="1200" height="726" fill={OFFWHITE} />

      <T x={600} y={116} size={10.5} weight={600} fill={UNICORN.accentDeep} anchor="middle" spacing={2.4}>
        INTERACTIVE TOOL
      </T>
      <T x={600} y={158} size={34} weight={700} anchor="middle" face="display" spacing={-0.6}>
        Your Weight Loss Projection
      </T>
      <T x={600} y={182} size={11} fill={UNICORN.body} anchor="middle">
        See a realistic timeline before you book — no phone call required.
      </T>

      <Box x={110} y={216} w={420} h={330} r={14} />
      <T x={140} y={252} size={14} weight={600} face="display">
        Tell us where you are
      </T>
      {inputs.map(([label, val, pos], i) => (
        <g key={label}>
          <T x={140} y={296 + i * 92} size={9.5} fill={UNICORN.body}>
            {label}
          </T>
          <T x={500} y={296 + i * 92} size={13} weight={700} anchor="end" face="display">
            {val}
          </T>
          <rect x={140} y={310 + i * 92} width={360} height={6} rx={3} fill={UNICORN.line} />
          <rect x={140} y={310 + i * 92} width={360 * pos} height={6} rx={3} fill={UNICORN.accent} />
          <circle cx={140 + 360 * pos} cy={313 + i * 92} r={9} fill="#fff" stroke={UNICORN.ink} strokeWidth="2" />
        </g>
      ))}
      <T x={140} y={462} size={9.5} fill={UNICORN.body}>
        Programme
      </T>
      {['Appetite Suppressant', 'Compounded GLP-1', 'Lipotropic'].map((p, i) => (
        <g key={p}>
          <rect
            x={140 + i * 122}
            y={474}
            width={112}
            height={30}
            rx={8}
            fill={i === 1 ? UNICORN.ink : '#fff'}
            stroke={i === 1 ? UNICORN.ink : UNICORN.line}
          />
          <T x={196 + i * 122} y={493} size={8} weight={600} anchor="middle" fill={i === 1 ? '#fff' : UNICORN.body}>
            {p}
          </T>
        </g>
      ))}
      <Pill x={140} y={516} w={360} h={30} label="Calculate My Timeline" />

      <Box x={570} y={216} w={520} h={330} r={14} />
      <T x={600} y={252} size={14} weight={600} face="display">
        Projected progress
      </T>
      <T x={1060} y={252} size={9} fill={UNICORN.accentDeep} anchor="end">
        −53 lb goal
      </T>
      {bars.map((h, i) => (
        <g key={i}>
          <rect
            x={606 + i * 78}
            y={430 - (h / 100) * 140}
            width={44}
            height={(h / 100) * 140}
            rx={6}
            fill={UNICORN.accent}
            opacity={0.35 + i * 0.13}
          />
          <T x={628 + i * 78} y={448} size={8} fill={UNICORN.body} anchor="middle">
            {`M${i + 1}`}
          </T>
        </g>
      ))}
      <line x1="600" y1="434" x2="1064" y2="434" stroke={UNICORN.line} />
      {results.map(([k, v], i) => (
        <g key={k}>
          <rect x={600 + i * 158} y={470} width={148} height={56} rx={10} fill={UNICORN.ground} />
          <T x={674 + i * 158} y={494} size={13} weight={700} anchor="middle" face="display">
            {v}
          </T>
          <T x={674 + i * 158} y={510} size={8.5} fill={UNICORN.body} anchor="middle">
            {k}
          </T>
        </g>
      ))}

      <Box x={110} y={578} w={980} h={92} r={14} fill={UNICORN.ground} stroke="none" />
      <T x={144} y={614} size={14} weight={600} face="display">
        Ready to start? Your first consultation is free.
      </T>
      <T x={144} y={636} size={10} fill={UNICORN.body}>
        Projections are estimates reviewed by a provider at your visit — not medical advice.
      </T>
      <Pill x={906} y={606} w={152} h={34} label="Book My Consultation" />
    </Screen>
  );
}

export function TeamScreen() {
  const team: [string, string][] = [
    ['Dr. A. Reyes, MD', 'Medical Director'],
    ['Dr. M. Halston, DO', 'Weight Loss Physician'],
    ['J. Okafor, NP', 'Nurse Practitioner'],
    ['S. Delgado, RN', 'Aesthetics Nurse'],
    ['P. Nair, PA-C', 'Physician Assistant'],
    ['L. Brennan, RN', 'Injector'],
    ['C. Moreau, LE', 'Lead Esthetician'],
    ['T. Whitfield', 'Patient Care Lead'],
  ];
  return (
    <Screen palette={UNICORN} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Unicorn" items={NAV} cta="Book Online" />
      <T x={72} y={124} size={10.5} weight={600} fill={UNICORN.accentDeep} spacing={2.4}>
        THE PEOPLE BEHIND THE CARE
      </T>
      <T x={72} y={168} size={34} weight={700} face="display" spacing={-0.6}>
        Eight board-certified providers
      </T>
      <T x={72} y={194} size={11} fill={UNICORN.body}>
        Credentials, specialisms and years of practice — stated up front, on one page.
      </T>
      {team.map(([name, role], i) => {
        const x = 72 + (i % 4) * 268;
        const y = 226 + Math.floor(i / 4) * 268;
        return (
          <g key={name}>
            <Box x={x} y={y} w={244} h={244} r={14} />
            <rect x={x + 1} y={y + 1} width={242} height={132} rx={13} fill={UNICORN.ground} />
            <circle cx={x + 122} cy={y + 66} r={34} fill={UNICORN.accent} opacity="0.3" />
            <circle cx={x + 122} cy={y + 56} r={13} fill={UNICORN.accentDeep} opacity="0.45" />
            <path d={`M${x + 100} ${y + 92} a22 22 0 0 1 44 0 z`} fill={UNICORN.accentDeep} opacity="0.45" />
            <T x={x + 20} y={y + 162} size={13} weight={600} face="display">
              {name}
            </T>
            <T x={x + 20} y={y + 180} size={9.5} fill={UNICORN.accentDeep}>
              {role}
            </T>
            <Bar x={x + 20} y={y + 194} w={196} />
            <Bar x={x + 20} y={y + 208} w={160} />
            <T x={x + 20} y={y + 232} size={9} weight={600} fill={UNICORN.body}>
              View profile →
            </T>
          </g>
        );
      })}
    </Screen>
  );
}

export function FinancingScreen() {
  return (
    <Screen palette={UNICORN} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Unicorn" items={NAV} cta="Book Online" />
      <rect x="0" y="54" width="1200" height="726" fill={UNICORN.ground} />

      <T x={72} y={128} size={10.5} weight={600} fill={UNICORN.accentDeep} spacing={2.4}>
        BUY NOW, PAY LATER
      </T>
      <T x={72} y={178} size={38} weight={700} face="display" spacing={-0.8}>
        Cost shouldn’t be
      </T>
      <T x={72} y={222} size={38} weight={700} face="display" spacing={-0.8} fill={UNICORN.accentDeep}>
        the reason you wait.
      </T>
      <T x={72} y={252} size={11.5} fill={UNICORN.body}>
        Apply in minutes, use your funds the same day, pay in manageable monthly amounts.
      </T>
      {['Apply in ~2 minutes', 'No hard credit check to check rates', 'Funds usable same day'].map((item, i) => (
        <g key={item}>
          <Check cx={80} cy={288 + i * 30} />
          <T x={96} y={291 + i * 30} size={10.5} fill={UNICORN.body}>
            {item}
          </T>
        </g>
      ))}
      <Pill x={72} y={384} w={168} h={36} label="Check My Rate" />

      <Box x={640} y={116} w={470} h={368} r={16} />
      <T x={676} y={156} size={14} weight={600} face="display">
        Estimate your monthly payment
      </T>
      <T x={676} y={192} size={9.5} fill={UNICORN.body}>
        Treatment total
      </T>
      <T x={1074} y={192} size={14} weight={700} anchor="end" face="display">
        $3,600
      </T>
      <rect x={676} y={204} width={398} height={6} rx={3} fill={UNICORN.line} />
      <rect x={676} y={204} width={252} height={6} rx={3} fill={UNICORN.accent} />
      <circle cx={928} cy={207} r={9} fill="#fff" stroke={UNICORN.ink} strokeWidth="2" />
      <T x={676} y={248} size={9.5} fill={UNICORN.body}>
        Term
      </T>
      {['12 mo', '24 mo', '36 mo'].map((t, i) => (
        <g key={t}>
          <rect
            x={676 + i * 134}
            y={260}
            width={124}
            height={30}
            rx={8}
            fill={i === 1 ? UNICORN.ink : '#fff'}
            stroke={i === 1 ? UNICORN.ink : UNICORN.line}
          />
          <T x={738 + i * 134} y={279} size={9.5} weight={600} anchor="middle" fill={i === 1 ? '#fff' : UNICORN.body}>
            {t}
          </T>
        </g>
      ))}
      <rect x={676} y={312} width={398} height={92} rx={12} fill={UNICORN.accent} opacity="0.18" />
      <T x={700} y={348} size={10} fill={UNICORN.body}>
        Estimated monthly
      </T>
      <T x={700} y={384} size={30} weight={700} face="display" spacing={-0.6}>
        $158/mo
      </T>
      <T x={1050} y={384} size={9.5} fill={UNICORN.body} anchor="end">
        24 months · APR varies
      </T>
      <Pill x={676} y={424} w={398} h={34} label="Apply with PatientFi" />

      <Box x={72} y={520} w={1038} h={148} r={16} fill="#fff" />
      <T x={104} y={558} size={14} weight={600} face="display">
        Every treatment page shows a financed price
      </T>
      <T x={104} y={580} size={10.5} fill={UNICORN.body}>
        The monthly figure sits next to the total on all 20+ service pages, so cost anxiety never
      </T>
      <T x={104} y={598} size={10.5} fill={UNICORN.body}>
        forces a visitor to call just to find out whether they can afford to start.
      </T>
      {['Weight Loss', 'Injectables', 'Body Contouring', 'Facial Rejuvenation'].map((s, i) => (
        <g key={s}>
          <rect x={104 + i * 176} y={618} width={164} height={30} rx={8} fill={OFFWHITE} />
          <T x={120 + i * 176} y={637} size={9} fill={UNICORN.body}>
            {s}
          </T>
          <T x={252 + i * 176} y={637} size={9} weight={600} fill={UNICORN.accentDeep} anchor="end">
            from $49/mo
          </T>
        </g>
      ))}
    </Screen>
  );
}

export function ServiceScreen() {
  return (
    <Screen palette={UNICORN} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Unicorn" items={NAV} cta="Book Online" />

      <T x={72} y={92} size={9} fill={UNICORN.body}>
        Home / Weight Loss / Compounded GLP-1 Injections
      </T>
      <T x={72} y={148} size={32} weight={700} face="display" spacing={-0.6}>
        Compounded GLP-1 Injections
      </T>
      <T x={72} y={176} size={11} fill={UNICORN.body}>
        Physician-supervised GLP-1 therapy with monthly check-ins and dose management.
      </T>
      {([['How it works', 3], ['Who it suits', 3], ['What to expect', 4]] as [string, number][]).map(
        ([heading, rows], i) => (
          <g key={heading}>
            <T x={72} y={228 + i * 132} size={14} weight={600} face="display">
              {heading}
            </T>
            {Array.from({ length: rows }).map((_, r) => (
              <Bar key={r} x={72} y={244 + i * 132 + r * 18} w={r === rows - 1 ? 380 : 560} />
            ))}
          </g>
        ),
      )}
      <Box x={72} y={620} w={632} h={112} r={12} />
      <T x={98} y={650} size={12} weight={600} face="display">
        GLP-1 vs. Appetite Suppressants
      </T>
      {[0, 1].map((r) => (
        <g key={r}>
          <line x1="88" y1={668 + r * 26} x2="688" y2={668 + r * 26} stroke={UNICORN.line} />
          <Bar x={98} y={676 + r * 26} w={150} />
          <Bar x={330} y={676 + r * 26} w={110} />
          <Bar x={520} y={676 + r * 26} w={110} />
        </g>
      ))}

      <Box x={736} y={216} w={392} h={324} r={14} />
      <T x={766} y={252} size={13} weight={600} face="display">
        Start this programme
      </T>
      <rect x={766} y={268} width={332} height={62} rx={10} fill={UNICORN.ground} />
      <T x={790} y={294} size={9.5} fill={UNICORN.body}>
        From
      </T>
      <T x={790} y={318} size={19} weight={700} face="display">
        $349/mo
      </T>
      <T x={1074} y={318} size={9.5} fill={UNICORN.accentDeep} anchor="end">
        or $49/mo financed
      </T>
      {['Free initial consultation', 'Labs & dosing included', 'Cancel anytime'].map((item, i) => (
        <g key={item}>
          <Check cx={772} cy={356 + i * 26} r={6} />
          <T x={788} y={359 + i * 26} size={9.5} fill={UNICORN.body}>
            {item}
          </T>
        </g>
      ))}
      <Pill x={766} y={442} w={332} h={34} label="Book Online" />
      <rect x={766} y={484} width={332} height={32} rx={16} fill="#fff" stroke={UNICORN.ink} />
      <T x={932} y={504} size={9} weight={600} anchor="middle">
        Call (702) 000-0000
      </T>

      <Box x={736} y={564} w={392} h={168} r={14} fill={OFFWHITE} stroke="none" />
      <T x={766} y={600} size={12} weight={600} face="display">
        Your provider for this programme
      </T>
      <circle cx={790} cy={640} r={20} fill={UNICORN.accent} opacity="0.32" />
      <T x={822} y={638} size={11.5} weight={600} face="display">
        Dr. M. Halston, DO
      </T>
      <T x={822} y={654} size={9} fill={UNICORN.accentDeep}>
        Weight Loss Physician · 12 yrs
      </T>
      <T x={766} y={694} size={9.5} fill={UNICORN.body}>
        4.8 ★ Google · Hundreds of Las Vegas patients since 1993
      </T>
    </Screen>
  );
}

const ARTICLES: [string, string, string][] = [
  ['Weight Loss · 6 min read', 'Will I regain the weight', 'if I stop my GLP-1?'],
  ['Weight Loss · 5 min read', 'Managing GLP-1 nausea', 'through what you eat'],
  ['Aesthetics · 7 min read', 'Ozempic face: what causes it', 'and how aesthetics can help'],
  ['Aesthetics · 6 min read', 'Skin tightening after', 'major weight loss'],
  ['Weight Loss · 8 min read', 'Medical weight loss in', 'Summerlin and Henderson'],
  ['Injectables · 5 min read', 'Choosing an injector —', 'the questions to ask'],
];

export function BlogScreen() {
  return (
    <Screen palette={UNICORN} viewBox="0 0 1200 780">
      <rect width="1200" height="780" fill="#fff" />
      <SiteNav brand="Unicorn" items={NAV} cta="Book Online" />
      <T x={72} y={124} size={10.5} weight={600} fill={UNICORN.accentDeep} spacing={2.4}>
        HEALTH LIBRARY
      </T>
      <T x={72} y={168} size={32} weight={700} face="display" spacing={-0.6}>
        50+ articles built for search
      </T>
      {['All', 'Weight Loss', 'Aesthetics', 'Injectables', 'Nutrition'].map((t, i) => (
        <g key={t}>
          <rect x={72 + i * 106} y={192} width={96} height={26} rx={13} fill={i === 0 ? UNICORN.ink : OFFWHITE} />
          <T x={120 + i * 106} y={209} size={9} weight={600} anchor="middle" fill={i === 0 ? '#fff' : UNICORN.body}>
            {t}
          </T>
        </g>
      ))}
      {ARTICLES.map(([meta, line1, line2], i) => {
        const x = 72 + (i % 3) * 356;
        const y = 246 + Math.floor(i / 3) * 250;
        return (
          <g key={meta + line1}>
            <Box x={x} y={y} w={332} h={226} r={14} />
            <rect x={x + 1} y={y + 1} width={330} height={106} rx={13} fill={UNICORN.ground} />
            <circle cx={x + 166} cy={y + 54} r={22} fill={UNICORN.accent} opacity="0.35" />
            <T x={x + 22} y={y + 136} size={9} fill={UNICORN.accentDeep}>
              {meta}
            </T>
            <T x={x + 22} y={y + 158} size={12} weight={600} face="display">
              {line1}
            </T>
            <T x={x + 22} y={y + 176} size={12} weight={600} face="display">
              {line2}
            </T>
            <Bar x={x + 22} y={y + 190} w={280} />
            <Bar x={x + 22} y={y + 204} w={224} />
          </g>
        );
      })}
    </Screen>
  );
}

/* -------------------------------------------------------------------- mobile */

export function MobileHome() {
  return (
    <Screen palette={UNICORN} viewBox="0 0 320 690">
      <MobileChrome brand="Unicorn" title="unicornmedispa.com" />
      <rect x="0" y="102" width="320" height="252" fill={UNICORN.ground} />
      <ellipse cx="286" cy="210" rx="110" ry="88" fill={UNICORN.accent} opacity="0.32" />
      <T x={22} y={142} size={7} weight={600} fill={UNICORN.accentDeep} spacing={1.8}>
        LAS VEGAS · SINCE 1993
      </T>
      <T x={22} y={178} size={26} weight={700} face="display" spacing={-0.5}>
        Look Better.
      </T>
      <T x={22} y={206} size={26} weight={700} face="display" spacing={-0.5}>
        Feel Better.
      </T>
      <T x={22} y={228} size={8.5} fill={UNICORN.body}>
        Physician-supervised weight loss &amp; aesthetics.
      </T>
      <Pill x={22} y={244} w={150} h={30} label="Book Free Consultation" />
      <Box x={22} y={286} w={276} h={50} r={10} />
      {([['4.8 ★', 'Rating'], ['30+', 'Years'], ['20+', 'Services']] as [string, string][]).map(
        ([v, l], i) => (
          <g key={l}>
            <T x={68 + i * 92} y={308} size={12} weight={700} anchor="middle" face="display">
              {v}
            </T>
            <T x={68 + i * 92} y={322} size={7} fill={UNICORN.body} anchor="middle">
              {l}
            </T>
          </g>
        ),
      )}
      <T x={22} y={386} size={14} weight={700} face="display">
        Where would you like to start?
      </T>
      {['Medical Weight Loss', 'Aesthetics', 'Products & Financing'].map((label, i) => (
        <g key={label}>
          <Box x={22} y={402 + i * 62} w={276} h={52} r={12} />
          <rect x={22} y={402 + i * 62} width={4} height={52} rx={2} fill={UNICORN.accent} />
          <circle cx={52} cy={428 + i * 62} r={12} fill={UNICORN.accent} opacity="0.3" />
          <T x={74} y={425 + i * 62} size={11} weight={600} face="display">
            {label}
          </T>
          <T x={74} y={440 + i * 62} size={7.5} fill={UNICORN.body}>
            8 treatments · from $49/mo
          </T>
          <T x={284} y={432 + i * 62} size={11} fill={UNICORN.accentDeep} anchor="end">
            ›
          </T>
        </g>
      ))}
      <rect x={22} y={592} width={276} height={30} rx={8} fill={UNICORN.ground} />
      <T x={160} y={611} size={8.5} weight={600} anchor="middle">
        Try the Weight Loss Calculator →
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileServices() {
  const groups: [string, string[]][] = [
    ['MEDICAL WEIGHT LOSS', ['Appetite Suppressants', 'Compounded GLP-1', 'MD Consultation', 'Lab Services']],
    ['AESTHETICS', ['BOTOX® Cosmetic', 'JUVÉDERM® XC', 'Restylane®', 'truSculpt® Fat Reduction']],
    ['VITAMIN SHOTS', ['Lipotropic', 'Vitamin B12', 'Kenalog']],
  ];
  return (
    <Screen palette={UNICORN} viewBox="0 0 320 690">
      <MobileChrome brand="Unicorn" title="All Services" />
      <T x={22} y={128} size={17} weight={700} face="display" spacing={-0.3}>
        20+ services, 3 groups
      </T>
      <rect x={22} y={142} width={276} height={28} rx={8} fill={UNICORN.ground} />
      <circle cx={40} cy={156} r={5} fill="none" stroke={UNICORN.body} strokeWidth="1.4" />
      <T x={54} y={159} size={8} fill={UNICORN.body}>
        Search treatments
      </T>
      {groups.map(([title, items], gi) => {
        const top = 190 + gi * 152;
        return (
          <g key={title}>
            <T x={22} y={top} size={7} weight={600} fill={UNICORN.accentDeep} spacing={1.4}>
              {title}
            </T>
            {items.map((item, i) => (
              <g key={item}>
                <line x1={22} y1={top + 12 + i * 30} x2={298} y2={top + 12 + i * 30} stroke={UNICORN.line} />
                <T x={22} y={top + 31 + i * 30} size={9.5}>
                  {item}
                </T>
                <T x={298} y={top + 31 + i * 30} size={9} fill={UNICORN.body} anchor="end">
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

export function MobileCalculator() {
  const bars = [40, 56, 70, 82, 92, 100];
  const inputs: [string, string, number][] = [
    ['Current weight', '218 lb', 0.72],
    ['Goal weight', '165 lb', 0.34],
  ];
  return (
    <Screen palette={UNICORN} viewBox="0 0 320 690">
      <MobileChrome brand="Unicorn" title="Weight Loss Calculator" />
      <rect x="0" y="102" width="320" height="530" fill={OFFWHITE} />
      <T x={22} y={136} size={16} weight={700} face="display" spacing={-0.3}>
        Your projection
      </T>
      <Box x={16} y={150} w={288} h={166} r={12} />
      {inputs.map(([label, val, pos], i) => (
        <g key={label}>
          <T x={36} y={182 + i * 62} size={8} fill={UNICORN.body}>
            {label}
          </T>
          <T x={284} y={182 + i * 62} size={11} weight={700} anchor="end" face="display">
            {val}
          </T>
          <rect x={36} y={192 + i * 62} width={248} height={5} rx={2.5} fill={UNICORN.line} />
          <rect x={36} y={192 + i * 62} width={248 * pos} height={5} rx={2.5} fill={UNICORN.accent} />
          <circle cx={36 + 248 * pos} cy={194.5 + i * 62} r={7} fill="#fff" stroke={UNICORN.ink} strokeWidth="1.8" />
        </g>
      ))}
      <Pill x={36} y={276} w={248} h={28} label="Calculate My Timeline" />
      <Box x={16} y={330} w={288} h={182} r={12} />
      <T x={36} y={358} size={11} weight={600} face="display">
        Projected progress
      </T>
      <T x={284} y={358} size={8} fill={UNICORN.accentDeep} anchor="end">
        −53 lb
      </T>
      {bars.map((h, i) => (
        <g key={i}>
          <rect
            x={40 + i * 42}
            y={452 - (h / 100) * 74}
            width={26}
            height={(h / 100) * 74}
            rx={4}
            fill={UNICORN.accent}
            opacity={0.35 + i * 0.13}
          />
          <T x={53 + i * 42} y={466} size={6.5} fill={UNICORN.body} anchor="middle">
            {`M${i + 1}`}
          </T>
        </g>
      ))}
      <line x1={34} y1={454} x2={286} y2={454} stroke={UNICORN.line} />
      <rect x={36} y={478} width={248} height={20} rx={6} fill={UNICORN.ground} />
      <T x={160} y={492} size={8} weight={600} anchor="middle">
        165 lb by month 6 · −2.1 lb / week
      </T>
      <Pill x={16} y={534} w={288} h={34} label="Book My Free Consultation" />
      <T x={160} y={590} size={7.5} fill={UNICORN.body} anchor="middle">
        Estimates only — reviewed by a provider at your visit.
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileTeam() {
  const team: [string, string][] = [
    ['Dr. A. Reyes, MD', 'Medical Director'],
    ['Dr. M. Halston, DO', 'Weight Loss Physician'],
    ['J. Okafor, NP', 'Nurse Practitioner'],
    ['S. Delgado, RN', 'Aesthetics Nurse'],
  ];
  return (
    <Screen palette={UNICORN} viewBox="0 0 320 690">
      <MobileChrome brand="Unicorn" title="About" />
      <T x={22} y={130} size={17} weight={700} face="display" spacing={-0.3}>
        Meet your providers
      </T>
      <T x={22} y={148} size={8} fill={UNICORN.body}>
        Board-certified · credentials shown up front
      </T>
      {team.map(([name, role], i) => (
        <g key={name}>
          <Box x={16} y={168 + i * 108} w={288} h={94} r={12} />
          <rect x={30} y={182 + i * 108} width={66} height={66} rx={10} fill={UNICORN.ground} />
          <circle cx={63} cy={206 + i * 108} r={13} fill={UNICORN.accentDeep} opacity="0.4" />
          <path d={`M42 ${244 + i * 108} a21 21 0 0 1 42 0 z`} fill={UNICORN.accentDeep} opacity="0.4" />
          <T x={110} y={202 + i * 108} size={11} weight={600} face="display">
            {name}
          </T>
          <T x={110} y={218 + i * 108} size={8} fill={UNICORN.accentDeep}>
            {role}
          </T>
          <Bar x={110} y={228 + i * 108} w={150} h={5} />
          <T x={110} y={252 + i * 108} size={8} weight={600} fill={UNICORN.body}>
            View profile →
          </T>
        </g>
      ))}
      <rect x={16} y={598} width={288} height={26} rx={8} fill={UNICORN.ground} />
      <T x={160} y={615} size={8} weight={600} anchor="middle">
        Book with a specific provider →
      </T>
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileFinancing() {
  return (
    <Screen palette={UNICORN} viewBox="0 0 320 690">
      <MobileChrome brand="Unicorn" title="Financing" />
      <rect x="0" y="102" width="320" height="530" fill={UNICORN.ground} />
      <T x={22} y={134} size={7} weight={600} fill={UNICORN.accentDeep} spacing={1.6}>
        BUY NOW, PAY LATER
      </T>
      <T x={22} y={162} size={19} weight={700} face="display" spacing={-0.4}>
        Start now,
      </T>
      <T x={22} y={186} size={19} weight={700} face="display" spacing={-0.4} fill={UNICORN.accentDeep}>
        pay monthly.
      </T>
      <Box x={16} y={206} w={288} h={228} r={12} />
      <T x={36} y={234} size={10.5} weight={600} face="display">
        Estimate your payment
      </T>
      <T x={36} y={262} size={8} fill={UNICORN.body}>
        Treatment total
      </T>
      <T x={284} y={262} size={12} weight={700} anchor="end" face="display">
        $3,600
      </T>
      <rect x={36} y={272} width={248} height={5} rx={2.5} fill={UNICORN.line} />
      <rect x={36} y={272} width={158} height={5} rx={2.5} fill={UNICORN.accent} />
      <circle cx={194} cy={274.5} r={7} fill="#fff" stroke={UNICORN.ink} strokeWidth="1.8" />
      {['12 mo', '24 mo', '36 mo'].map((t, i) => (
        <g key={t}>
          <rect
            x={36 + i * 84}
            y={294}
            width={76}
            height={24}
            rx={7}
            fill={i === 1 ? UNICORN.ink : '#fff'}
            stroke={i === 1 ? UNICORN.ink : UNICORN.line}
          />
          <T x={74 + i * 84} y={310} size={8} weight={600} anchor="middle" fill={i === 1 ? '#fff' : UNICORN.body}>
            {t}
          </T>
        </g>
      ))}
      <rect x={36} y={332} width={248} height={60} rx={10} fill={UNICORN.accent} opacity="0.18" />
      <T x={54} y={356} size={8} fill={UNICORN.body}>
        Estimated monthly
      </T>
      <T x={54} y={382} size={22} weight={700} face="display" spacing={-0.4}>
        $158/mo
      </T>
      <Pill x={36} y={402} w={248} h={26} label="Apply with PatientFi" />
      {['Apply in ~2 minutes', 'No hard credit check', 'Funds usable same day'].map((item, i) => (
        <g key={item}>
          <Check cx={30} cy={462 + i * 28} />
          <T x={46} y={465 + i * 28} size={9} fill={UNICORN.body}>
            {item}
          </T>
        </g>
      ))}
      <Pill x={16} y={556} w={288} h={34} label="Check My Rate" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

export function MobileBooking() {
  return (
    <Screen palette={UNICORN} viewBox="0 0 320 690">
      <MobileChrome brand="Unicorn" title="Book Online" />
      <T x={22} y={130} size={17} weight={700} face="display" spacing={-0.3}>
        Book in three taps
      </T>
      <rect x={22} y={144} width={276} height={4} rx={2} fill={UNICORN.line} />
      <rect x={22} y={144} width={184} height={4} rx={2} fill={UNICORN.accent} />
      <T x={22} y={166} size={8} fill={UNICORN.accentDeep}>
        Step 2 of 3 · Choose a time
      </T>
      <Box x={16} y={182} w={288} h={104} r={12} />
      <T x={36} y={208} size={10.5} weight={600} face="display">
        GLP-1 Consultation
      </T>
      <T x={36} y={226} size={8} fill={UNICORN.body}>
        Free · 30 minutes · In clinic
      </T>
      <circle cx={46} cy={254} r={14} fill={UNICORN.accent} opacity="0.32" />
      <T x={70} y={252} size={9.5} weight={600} face="display">
        Dr. M. Halston, DO
      </T>
      <T x={70} y={266} size={7.5} fill={UNICORN.accentDeep}>
        Weight Loss Physician
      </T>
      <T x={22} y={312} size={10} weight={600} face="display">
        March 2025
      </T>
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
        <T key={i} x={38 + i * 40} y={332} size={7} fill={UNICORN.body} anchor="middle">
          {d}
        </T>
      ))}
      {Array.from({ length: 14 }).map((_, i) => {
        const sel = i === 9;
        const off = i === 5 || i === 6 || i === 12 || i === 13;
        return (
          <g key={i}>
            <circle
              cx={38 + (i % 7) * 40}
              cy={352 + Math.floor(i / 7) * 40}
              r={13}
              fill={sel ? UNICORN.ink : off ? 'none' : OFFWHITE}
            />
            <T
              x={38 + (i % 7) * 40}
              y={355 + Math.floor(i / 7) * 40}
              size={8}
              anchor="middle"
              weight={sel ? 600 : 400}
              fill={sel ? '#fff' : UNICORN.body}
            >
              {String(i + 10)}
            </T>
          </g>
        );
      })}
      <T x={22} y={438} size={10} weight={600} face="display">
        Available times
      </T>
      {['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM', '5:30 PM'].map((t, i) => {
        const sel = i === 2;
        return (
          <g key={t}>
            <rect
              x={22 + (i % 3) * 94}
              y={450 + Math.floor(i / 3) * 40}
              width={84}
              height={30}
              rx={8}
              fill={sel ? UNICORN.ink : '#fff'}
              stroke={sel ? UNICORN.ink : UNICORN.line}
            />
            <T
              x={64 + (i % 3) * 94}
              y={469 + Math.floor(i / 3) * 40}
              size={8}
              weight={600}
              anchor="middle"
              fill={sel ? '#fff' : UNICORN.body}
            >
              {t}
            </T>
          </g>
        );
      })}
      <rect x={22} y={544} width={276} height={30} rx={8} fill={UNICORN.ground} />
      <T x={160} y={563} size={8} anchor="middle">
        Financing available — from $49/mo
      </T>
      <Pill x={16} y={586} w={288} h={34} label="Confirm Booking" />
      <MobileTabBar tabs={TABS} />
    </Screen>
  );
}

/* --------------------------------------------------- diagrams and composites */

/** Taken from the live site's own navigation, not invented. */
export const UnicornArchitecture = () => (
  <ArchitectureDiagram
    palette={UNICORN}
    root="unicornmedispa.com"
    endpoints={['Book Online', 'Financing Estimate', 'Call the Clinic']}
    note="Any treatment is reachable in two clicks from any page — and every branch ends at a booking surface."
    groups={[
      {
        branch: 'Weight Loss',
        leaves: [
          'Appetite Suppressants',
          'Compounded GLP-1 Injections',
          'MD Consultation',
          'Nutritional Counselling',
          'Lab Services',
        ],
      },
      { branch: 'Vitamin & Supplement Shots', leaves: ['Lipotropic', 'Vitamin B12', 'Vitamin B1 / B6', 'Kenalog'] },
      {
        branch: 'Body Contouring',
        leaves: [
          'truSculpt® Fat Reduction',
          'truFlex™ Muscle Sculpting',
          'truBody® Contouring',
          'Formostar Infrared Wrap',
        ],
      },
      {
        branch: 'Facial Rejuvenation',
        leaves: ['Exceed™ Microneedling', 'Microneedling + PRP', 'PRP Hair Restoration'],
      },
      {
        branch: 'Wrinkle & Filler Treatments',
        leaves: [
          'BOTOX® Cosmetic',
          'JUVÉDERM® Ultra XC · VOLUMA® XC',
          'Restylane® · Kysse · Lyft · Contour',
          'Radiesse® · Sculptra® · Revanesse®',
          'XEOMIN® · Dysport®',
        ],
      },
      { branch: 'Products & Info', leaves: ['Nutrafol®', 'Financing', 'About · Contact Us'] },
    ]}
  />
);

export const UnicornFlow = () => (
  <FlowDiagram
    palette={UNICORN}
    note="The calculator and the financed price sit before the decision point on purpose — they remove the two questions that used to end in a phone call."
    columns={[
      { title: 'Entry', items: ['Google Search', 'Google Business Profile', 'Referral / word of mouth', 'Paid social'] },
      { title: 'Landing', items: ['Homepage', 'Treatment page', 'Health-library article'] },
      {
        title: 'Qualify',
        items: ['Three-category chooser', 'Weight Loss Calculator', 'Provider credentials', 'Price + financed price'],
      },
      { title: 'Decide', items: ['Book online', 'Call the clinic', 'Save & return later'] },
      { title: 'Outcome', items: ['Consultation booked', 'Financing pre-approved', 'Email captured'] },
    ]}
  />
);

export const UnicornWireframes = () => (
  <WireframeScatter
    palette={UNICORN}
    captions={[
      'Mobile home',
      'Category chooser',
      'Calculator',
      'Booking step',
      'Desktop treatment page',
      'Financing',
      'Desktop home',
      'Team grid',
    ]}
  />
);

export const UnicornResearch = () => <ResearchBackdrop palette={UNICORN} />;
export const UnicornAudience = () => <AudienceBackdrop palette={UNICORN} />;

/** The responsive lineup, lit on a dark stage — the case study's one hero shot. */
export function UnicornDeviceStage() {
  return (
    <div className={styles.stage}>
      <div className={styles.stageArt}>
        <DeviceStage palette={UNICORN} />
      </div>
      <div className={styles.stageInner}>
        <PhoneRow>
          <PhoneFrame>
            <MobileHome />
          </PhoneFrame>
          <PhoneFrame>
            <MobileServices />
          </PhoneFrame>
          <PhoneFrame>
            <MobileCalculator />
          </PhoneFrame>
          <PhoneFrame>
            <MobileBooking />
          </PhoneFrame>
        </PhoneRow>
      </div>
    </div>
  );
}

export function UnicornMobileRow() {
  return (
    <PhoneRow>
      <PhoneFrame caption="Home">
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame caption="All services">
        <MobileServices />
      </PhoneFrame>
      <PhoneFrame caption="Calculator">
        <MobileCalculator />
      </PhoneFrame>
      <PhoneFrame caption="Our team">
        <MobileTeam />
      </PhoneFrame>
      <PhoneFrame caption="Financing">
        <MobileFinancing />
      </PhoneFrame>
      <PhoneFrame caption="Booking">
        <MobileBooking />
      </PhoneFrame>
    </PhoneRow>
  );
}

export function UnicornRoleDevices() {
  return (
    <PhoneRow>
      <PhoneFrame>
        <MobileHome />
      </PhoneFrame>
      <PhoneFrame>
        <MobileCalculator />
      </PhoneFrame>
      <PhoneFrame>
        <MobileBooking />
      </PhoneFrame>
    </PhoneRow>
  );
}
