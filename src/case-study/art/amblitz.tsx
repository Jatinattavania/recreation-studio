import {
  ArchitectureDiagram,
  Bar,
  Box,
  FlowDiagram,
  MobileTabBar,
  Pill,
  Screen,
  SiteNav,
  T,
  WireframeScatter,
  type Palette,
} from './primitives';
import { PhoneFrame, PhoneRow } from './frames';
import styles from '../CaseStudy.module.css';

/**
 * Amblitz Design — screens, diagrams and composites.
 *
 * Palette and faces are lifted from the studio's own stylesheet, not chosen:
 * `--gold: #AA8901` over `--black: #0A0A0A`, `--white-off: #F5F5F5`, with
 * Playfair Display for headings and Lato for body — exactly the variables the
 * site declares in its `:root`.
 *
 * Two palettes, for the same reason Not Gone Yet needs two: the live site is
 * near-black, but the architecture and flow diagrams render on the case study's
 * *white* slides, so they take a light variant of the same brand colours.
 */
export const AMB: Palette = {
  ink: '#FFFFFF',
  body: '#CCCCCC',
  accent: '#AA8901',
  accentDeep: '#E8C547',
  ground: '#1A1A1A',
  paper: '#0A0A0A',
  line: '#2A2A2A',
  night: '#0A0A0A',
  display: 'serif',
  ui: 'lato',
};

const AMB_DOC: Palette = {
  ink: '#0A0A0A',
  body: '#5A5A5A',
  accent: '#AA8901',
  accentDeep: '#6E5800',
  ground: '#F5F5F5',
  paper: '#FFFFFF',
  line: '#E4E0D6',
  night: '#0A0A0A',
  display: 'serif',
  ui: 'lato',
};

const GOLD_LIGHT = '#E8C547';
const GRAY = '#888888';
const NAV = ['Home', 'Portfolio', 'Services', 'About', 'Contact'];
/* `MobileTabBar` is drawn for a 320×690 phone viewBox — every phone screen
   below has to use those dimensions or the bar lands off-canvas. */
const TABS = ['Home', 'Work', 'Services', 'Contact'];

/**
 * A photograph, drawn rather than loaded. The live site runs full-bleed
 * interior photography; a flat grey rectangle would misrepresent how the page
 * actually reads, so these stand in as tonal blocks with a warm gradient and a
 * horizon line — enough to show the composition without pretending to be the
 * image.
 */
function Plate({
  x,
  y,
  w,
  h,
  tone = 0.22,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  tone?: number;
}) {
  const id = `pl${x}${y}${w}`;
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0%" stopColor="#3A342A" stopOpacity={tone + 0.3} />
          <stop offset="60%" stopColor="#1F1B15" stopOpacity={tone + 0.12} />
          <stop offset="100%" stopColor="#0A0A0A" stopOpacity={tone} />
        </linearGradient>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#2A2A2A" strokeWidth="1" />
      {/* horizon + a hint of furniture mass, so it reads as a room */}
      <line
        x1={x}
        y1={y + h * 0.66}
        x2={x + w}
        y2={y + h * 0.66}
        stroke="#4A4238"
        strokeWidth="1"
        opacity="0.6"
      />
      <rect
        x={x + w * 0.12}
        y={y + h * 0.52}
        width={w * 0.34}
        height={h * 0.2}
        fill="#4A4238"
        opacity="0.35"
      />
      <circle cx={x + w * 0.74} cy={y + h * 0.36} r={Math.min(w, h) * 0.07} fill={GOLD_LIGHT} opacity="0.18" />
    </>
  );
}

/* ------------------------------------------------------------------ screens */

/** Home — the hero over a full-bleed interior, with the studio's dual CTA. */
export function AmbHomeScreen() {
  return (
    <Screen palette={AMB} viewBox="0 0 1200 760">
      <rect width="1200" height="760" fill={AMB.paper} />
      <Plate x={0} y={0} w={1200} h={620} tone={0.3} />
      <rect width="1200" height="620" fill="#0A0A0A" opacity="0.42" />
      <SiteNav brand="AMBLITZ" items={NAV} cta="Get in Touch" />

      <T x={600} y={288} size={58} weight={600} face="display" anchor="middle" fill={AMB.ink}>
        Crafting Luxurious
      </T>
      <T x={600} y={352} size={58} weight={600} face="display" anchor="middle" fill={AMB.ink}>
        Living Spaces
      </T>
      <T x={600} y={396} size={14} anchor="middle" fill={AMB.body} spacing={3}>
        Modern luxury meets timeless sophistication
      </T>

      <Pill x={452} y={440} w={148} h={40} label="View Our Work" fill={AMB.accent} color="#0A0A0A" size={11} />
      <Box x={616} y={440} w={148} h={40} r={2} fill="none" stroke="#FFFFFF" />
      <T x={690} y={465} size={11} anchor="middle" fill={AMB.ink} spacing={2}>
        Get in Touch
      </T>

      {/* the three featured projects, cropped at the fold */}
      <T x={80} y={678} size={11} fill={AMB.accent} spacing={4}>
        FEATURED PORTFOLIO
      </T>
      {['Modern Luxury Villa', 'Contemporary Kitchen', 'Serene Master Suite'].map((label, i) => (
        <g key={label}>
          <Plate x={80 + i * 356} y={696} w={330} h={52} tone={0.24} />
          <T x={96 + i * 356} y={728} size={12} face="display" weight={500} fill={AMB.ink}>
            {label}
          </T>
        </g>
      ))}
    </Screen>
  );
}

/** Services — the four offerings, stated as the studio states them. */
export function AmbServicesScreen() {
  const services: [string, string][] = [
    ['Turnkey Project', 'Design through handover'],
    ['Bespoke Furniture', 'Custom pieces, made to the room'],
    ['Design Consultancy', 'Creative direction and guidance'],
    ['Furnishings & Styling', 'Accessories and finishing touches'],
  ];

  return (
    <Screen palette={AMB} viewBox="0 0 1200 760">
      <rect width="1200" height="760" fill={AMB.paper} />
      <SiteNav brand="AMBLITZ" items={NAV} cta="Get in Touch" />

      <T x={600} y={168} size={12} anchor="middle" fill={AMB.accent} spacing={5}>
        WHAT WE DO
      </T>
      <T x={600} y={222} size={44} weight={600} face="display" anchor="middle" fill={AMB.ink}>
        Our Services
      </T>
      <line x1={556} y1={248} x2={644} y2={248} stroke={AMB.accent} strokeWidth="1.5" />

      {services.map(([name, sub], i) => {
        const x = 80 + (i % 2) * 545;
        const y = 300 + Math.floor(i / 2) * 190;
        return (
          <g key={name}>
            <Box x={x} y={y} w={495} h={158} r={4} fill={AMB.ground} stroke={AMB.line} />
            <circle cx={x + 46} cy={y + 52} r={20} fill="none" stroke={AMB.accent} strokeWidth="1.5" />
            <circle cx={x + 46} cy={y + 52} r={6} fill={AMB.accent} />
            <T x={x + 86} y={y + 50} size={19} weight={600} face="display" fill={AMB.ink}>
              {name}
            </T>
            <T x={x + 86} y={y + 74} size={12} fill={AMB.body}>
              {sub}
            </T>
            <Bar x={x + 86} y={y + 98} w={330} h={5} fill={AMB.line} />
            <Bar x={x + 86} y={y + 112} w={252} h={5} fill={AMB.line} />
            <T x={x + 86} y={y + 140} size={10} fill={AMB.accent} spacing={2}>
              LEARN MORE →
            </T>
          </g>
        );
      })}
    </Screen>
  );
}

/** Portfolio — the work grid, which is the page the whole site funnels into. */
export function AmbPortfolioScreen() {
  const projects = ['Modern Luxury Villa', 'Contemporary Kitchen Design', 'Serene Master Suite'];
  return (
    <Screen palette={AMB} viewBox="0 0 1200 760">
      <rect width="1200" height="760" fill={AMB.paper} />
      <SiteNav brand="AMBLITZ" items={NAV} cta="Get in Touch" />

      <T x={80} y={182} size={12} fill={AMB.accent} spacing={5}>
        SELECTED PROJECTS
      </T>
      <T x={80} y={236} size={44} weight={600} face="display" fill={AMB.ink}>
        Portfolio
      </T>

      {['All', 'Residential', 'Commercial', 'Furniture'].map((tab, i) => (
        <g key={tab}>
          <Box
            x={80 + i * 118}
            y={272}
            w={106}
            h={34}
            r={2}
            fill={i === 0 ? AMB.accent : 'none'}
            stroke={i === 0 ? AMB.accent : AMB.line}
          />
          <T
            x={133 + i * 118}
            y={294}
            size={10}
            anchor="middle"
            spacing={2}
            fill={i === 0 ? '#0A0A0A' : AMB.body}
          >
            {tab}
          </T>
        </g>
      ))}

      {projects.map((name, i) => (
        <g key={name}>
          <Plate x={80 + i * 356} y={340} w={330} h={300} tone={0.26} />
          <T x={96 + i * 356} y={596} size={10} fill={GOLD_LIGHT} spacing={3}>
            RESIDENTIAL
          </T>
          <T x={96 + i * 356} y={624} size={16} weight={600} face="display" fill={AMB.ink}>
            {name}
          </T>
        </g>
      ))}

      <Box x={508} y={678} w={184} h={42} r={2} fill="none" stroke={AMB.accent} />
      <T x={600} y={704} size={11} anchor="middle" fill={AMB.accent} spacing={2}>
        View Full Portfolio
      </T>
    </Screen>
  );
}

/** Proof — the stats band and the client testimonials that close the page. */
export function AmbProofScreen() {
  const stats: [string, string][] = [
    ['150+', 'Projects Completed'],
    ['12', 'Years of Practice'],
    ['98%', 'Client Satisfaction'],
    ['25', 'Design Awards'],
  ];

  return (
    <Screen palette={AMB} viewBox="0 0 1200 760">
      <rect width="1200" height="760" fill={AMB.paper} />
      <Plate x={0} y={0} w={1200} h={260} tone={0.2} />
      <rect width="1200" height="260" fill="#0A0A0A" opacity="0.6" />

      {stats.map(([val, label], i) => (
        <g key={label}>
          <T x={150 + i * 300} y={132} size={42} weight={600} face="display" anchor="middle" fill={AMB.accent}>
            {val}
          </T>
          <T x={150 + i * 300} y={164} size={10} anchor="middle" fill={AMB.body} spacing={3}>
            {label.toUpperCase()}
          </T>
        </g>
      ))}

      <T x={600} y={332} size={12} anchor="middle" fill={AMB.accent} spacing={5}>
        CLIENT STORIES
      </T>
      <T x={600} y={382} size={36} weight={600} face="display" anchor="middle" fill={AMB.ink}>
        What Our Clients Say
      </T>

      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Box x={80 + i * 356} y={430} w={330} h={220} r={4} fill={AMB.ground} stroke={AMB.line} />
          <T x={104 + i * 356} y={484} size={34} face="display" fill={AMB.accent} opacity={0.5}>
            &quot;
          </T>
          <Bar x={104 + i * 356} y={504} w={280} h={5} fill={AMB.line} />
          <Bar x={104 + i * 356} y={520} w={262} h={5} fill={AMB.line} />
          <Bar x={104 + i * 356} y={536} w={214} h={5} fill={AMB.line} />
          <circle cx={124 + i * 356} cy={596} r={17} fill={AMB.line} />
          <Bar x={152 + i * 356} y={588} w={104} h={6} fill={AMB.line} />
          <Bar x={152 + i * 356} y={602} w={76} h={5} fill={AMB.line} />
        </g>
      ))}
    </Screen>
  );
}

/* ---------------------------------------------------------------- composites */

export function AmbRoleDevices() {
  return (
    <div className={styles.artRow}>
      <PhoneFrame>
        <Screen palette={AMB} viewBox="0 0 320 690">
          <rect width="320" height="690" fill={AMB.paper} />
          <Plate x={0} y={0} w={320} h={372} tone={0.3} />
          <rect width="320" height="372" fill="#0A0A0A" opacity="0.45" />
          <T x={160} y={46} size={13} weight={700} face="display" anchor="middle" fill={AMB.ink} spacing={4}>
            AMBLITZ
          </T>
          <T x={160} y={196} size={26} weight={600} face="display" anchor="middle" fill={AMB.ink}>
            Crafting
          </T>
          <T x={160} y={228} size={26} weight={600} face="display" anchor="middle" fill={AMB.ink}>
            Luxurious
          </T>
          <T x={160} y={260} size={26} weight={600} face="display" anchor="middle" fill={AMB.ink}>
            Living Spaces
          </T>
          <Pill x={90} y={288} w={140} h={34} label="View Our Work" fill={AMB.accent} color="#0A0A0A" size={10} />
          <T x={24} y={416} size={9} fill={AMB.accent} spacing={3}>
            FEATURED
          </T>
          <Plate x={24} y={432} w={272} h={150} tone={0.24} />
          <T x={24} y={606} size={13} weight={600} face="display" fill={AMB.ink}>
            Modern Luxury Villa
          </T>
          <MobileTabBar tabs={TABS} />
        </Screen>
      </PhoneFrame>
      <PhoneFrame>
        <Screen palette={AMB} viewBox="0 0 320 690">
          <rect width="320" height="690" fill={AMB.paper} />
          <T x={160} y={62} size={10} anchor="middle" fill={AMB.accent} spacing={4}>
            WHAT WE DO
          </T>
          <T x={160} y={98} size={23} weight={600} face="display" anchor="middle" fill={AMB.ink}>
            Our Services
          </T>
          {['Turnkey Project', 'Bespoke Furniture', 'Design Consultancy', 'Furnishings & Styling'].map(
            (name, i) => (
              <g key={name}>
                <Box x={24} y={134 + i * 118} w={272} h={102} r={4} fill={AMB.ground} stroke={AMB.line} />
                <circle cx={54} cy={172 + i * 118} r={13} fill="none" stroke={AMB.accent} strokeWidth="1.5" />
                <T x={80} y={170 + i * 118} size={13} weight={600} face="display" fill={AMB.ink}>
                  {name}
                </T>
                <Bar x={80} y={186 + i * 118} w={170} h={5} fill={AMB.line} />
                <Bar x={80} y={200 + i * 118} w={126} h={5} fill={AMB.line} />
              </g>
            )
          )}
          <MobileTabBar tabs={TABS} />
        </Screen>
      </PhoneFrame>
    </div>
  );
}

export function AmbMobileRow() {
  return (
    <PhoneRow>
      {[0, 1, 2].map((i) => (
        <PhoneFrame key={i}>
          <Screen palette={AMB} viewBox="0 0 320 690">
            <rect width="320" height="690" fill={AMB.paper} />
            {i === 0 && (
              <>
                <Plate x={0} y={0} w={320} h={410} tone={0.3} />
                <rect width="320" height="410" fill="#0A0A0A" opacity="0.45" />
                <T x={160} y={216} size={24} weight={600} face="display" anchor="middle" fill={AMB.ink}>
                  Crafting
                </T>
                <T x={160} y={248} size={24} weight={600} face="display" anchor="middle" fill={AMB.ink}>
                  Luxurious Spaces
                </T>
                <Pill x={90} y={276} w={140} h={34} label="View Our Work" fill={AMB.accent} color="#0A0A0A" size={10} />
                <T x={24} y={456} size={9} fill={AMB.accent} spacing={3}>
                  FOUR SERVICES
                </T>
                {['Turnkey Project', 'Bespoke Furniture', 'Consultancy'].map((name, j) => (
                  <g key={name}>
                    <Bar x={24} y={476 + j * 34} w={272} h={1} fill={AMB.line} />
                    <T x={24} y={500 + j * 34} size={12} face="display" fill={AMB.body}>
                      {name}
                    </T>
                  </g>
                ))}
              </>
            )}
            {i === 1 && (
              <>
                <T x={24} y={66} size={10} fill={AMB.accent} spacing={4}>
                  PORTFOLIO
                </T>
                {['Modern Luxury Villa', 'Contemporary Kitchen', 'Serene Master Suite'].map(
                  (name, j) => (
                    <g key={name}>
                      <Plate x={24} y={90 + j * 176} w={272} h={132} tone={0.24} />
                      <T x={24} y={244 + j * 176} size={13} weight={600} face="display" fill={AMB.ink}>
                        {name}
                      </T>
                    </g>
                  )
                )}
              </>
            )}
            {i === 2 && (
              <>
                <T x={160} y={78} size={10} anchor="middle" fill={AMB.accent} spacing={4}>
                  CLIENT STORIES
                </T>
                {[0, 1].map((j) => (
                  <g key={j}>
                    <Box x={24} y={110 + j * 196} w={272} h={172} r={4} fill={AMB.ground} stroke={AMB.line} />
                    <T x={46} y={158 + j * 196} size={26} face="display" fill={AMB.accent} opacity={0.5}>
                      &quot;
                    </T>
                    <Bar x={46} y={172 + j * 196} w={228} h={5} fill={AMB.line} />
                    <Bar x={46} y={188 + j * 196} w={204} h={5} fill={AMB.line} />
                    <Bar x={46} y={204 + j * 196} w={166} h={5} fill={AMB.line} />
                    <circle cx={62} cy={244 + j * 196} r={14} fill={AMB.line} />
                    <Bar x={86} y={238 + j * 196} w={86} h={6} fill={AMB.line} />
                    <Bar x={86} y={252 + j * 196} w={62} h={5} fill={AMB.line} />
                  </g>
                ))}
              </>
            )}
            <MobileTabBar tabs={TABS} />
          </Screen>
        </PhoneFrame>
      ))}
    </PhoneRow>
  );
}

/*
 * No `AmbDeviceStage` here on purpose. `DeviceStage` is only the lit backdrop —
 * gradient and shadow ellipse — and the other case studies layer phone frames
 * over it inside `.stage`/`.stageInner`. Passing the backdrop on its own gives
 * a slide with nothing standing on it, which is exactly what it looked like.
 */

/* ----------------------------------------------------------------- diagrams */

/* These render on the case study's white slides, so they take the light
   palette — see the note at the top of this file. */

export function AmbArchitecture() {
  return (
    <ArchitectureDiagram
      palette={AMB_DOC}
      root="amblitzdesign.com"
      groups={[
        { branch: 'Work', leaves: ['Portfolio grid', 'Project detail', 'Filters by type'] },
        { branch: 'Services', leaves: ['Turnkey Project', 'Bespoke Furniture', 'Consultancy', 'Styling'] },
        { branch: 'Studio', leaves: ['About', 'Process', 'Instagram feed'] },
        { branch: 'Proof', leaves: ['Statistics', 'Testimonials'] },
      ]}
      endpoints={['Get in Touch', 'Enquiry form']}
      note="Everything funnels to one enquiry — an interiors studio converts by conversation, not by cart."
    />
  );
}

export function AmbFlow() {
  return (
    <FlowDiagram
      palette={AMB_DOC}
      columns={[
        { title: 'Arrive', items: ['Referral', 'Instagram', 'Search'] },
        { title: 'Judge the taste', items: ['Hero room', 'Portfolio grid', 'Project detail'] },
        { title: 'Find the fit', items: ['Four services', 'Scope of each', 'Turnkey or partial'] },
        { title: 'Trust it', items: ['Statistics band', 'Client testimonials', 'Live feed'] },
        { title: 'Enquire', items: ['Get in Touch', 'Brief the studio'] },
      ]}
      note="Taste is judged before anything is read — the portfolio has to land before a single service is explained."
    />
  );
}

export function AmbWireframes() {
  return (
    <WireframeScatter
      palette={AMB_DOC}
      captions={[
        'Hero — one room, full bleed',
        'Dual CTA — see work, or talk',
        'Featured three, above the fold',
        'Portfolio grid with filters',
        'Services — four, equal weight',
        'Statistics band',
        'Testimonials, three across',
        'Enquiry close',
      ]}
    />
  );
}

export const AMBLITZ_GRAY = GRAY;
