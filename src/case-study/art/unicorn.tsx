import { ArchitectureDiagram, FlowDiagram, WireframeScatter, type Palette } from './primitives';
import { roadmaps } from '../../data/roadmaps';
import { FlowBoard, RoadmapBoard, SiteMap, type FlowStage, type MapGroup, type WireCaptions, WireframeBoard } from './boards';
import { PhoneFrame, PhoneRow } from './frames';
import { Shot } from './shots';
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

/* ---------------------------------------------------------------- screens */

/*
 * Real captures of the live site rather than drawn approximations. The names
 * are unchanged so the case-study data and the composites below keep working;
 * only what they render has changed. Sources live in
 * `public/work/case-studies/unicorn-medi-spa/` — `d` for desktop, `m` for phone.
 */

export function HomeScreen() {
  return <Shot src="work/case-studies/unicorn-medi-spa/d01.webp" alt="Unicorn Medi Spa homepage — the hero and consultation form." />;
}

export function ServiceScreen() {
  return <Shot src="work/case-studies/unicorn-medi-spa/d12.webp" alt="Compounded GLP-1 Injections treatment page." />;
}

export function CalculatorScreen() {
  return <Shot src="work/case-studies/unicorn-medi-spa/d04.webp" alt="The weight-loss calculator and projected goal date." />;
}

export function FinancingScreen() {
  return <Shot src="work/case-studies/unicorn-medi-spa/d03.webp" alt="Monthly payment plans and the financing calculator." />;
}

export function TeamScreen() {
  return <Shot src="work/case-studies/unicorn-medi-spa/d09.webp" alt="A provider profile on the weight-loss programme page." />;
}

export function BlogScreen() {
  return <Shot src="work/case-studies/unicorn-medi-spa/d07.webp" alt="Patient results, with before-and-after photographs." />;
}

export function MobileHome() {
  return <Shot src="work/case-studies/unicorn-medi-spa/m01.webp" alt="The homepage on a phone." />;
}

export function MobileServices() {
  return <Shot src="work/case-studies/unicorn-medi-spa/m05.webp" alt="The mobile menu, listing every service." />;
}

export function MobileCalculator() {
  return <Shot src="work/case-studies/unicorn-medi-spa/m04.webp" alt="The weight-loss calculator on a phone." />;
}

export function MobileTeam() {
  return <Shot src="work/case-studies/unicorn-medi-spa/m06.webp" alt="Patient results on a phone." />;
}

export function MobileFinancing() {
  return <Shot src="work/case-studies/unicorn-medi-spa/m03.webp" alt="Monthly plans on a phone." />;
}

export function MobileBooking() {
  return <Shot src="work/case-studies/unicorn-medi-spa/m08.webp" alt="Appointment booking questions on a phone." />;
}

/* --------------------------------------------------- diagrams and composites */

/** Taken from the live site's own navigation, not invented. */
const GROUPS: MapGroup[] = [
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
];

const ENDPOINTS = ['Book Online', 'Financing Estimate', 'Call the Clinic'];

const STAGES: FlowStage[] = [
  { title: 'Entry', items: ['Google Search', 'Google Business Profile', 'Referral / word of mouth', 'Paid social'] },
  { title: 'Landing', items: ['Homepage', 'Treatment page', 'Health-library article'] },
  {
    title: 'Qualify',
    items: ['Three-category chooser', 'Weight Loss Calculator', 'Provider credentials', 'Price + financed price'],
  },
  { title: 'Decide', items: ['Book online', 'Call the clinic', 'Save & return later'] },
  { title: 'Outcome', items: ['Consultation booked', 'Financing pre-approved', 'Email captured'] },
];

const WIRES: WireCaptions = [
  'Mobile home',
  'Category chooser',
  'Calculator',
  'Booking step',
  'Desktop treatment page',
  'Financing',
  'Desktop home',
  'Team grid',
];

export const UnicornArchitecture = () => (
  <ArchitectureDiagram
    palette={UNICORN}
    root="unicornmedispa.com"
    endpoints={ENDPOINTS}
    note="Any treatment is reachable in two clicks from any page — and every branch ends at a booking surface."
    groups={GROUPS}
  />
);

export const UnicornFlow = () => (
  <FlowDiagram
    palette={UNICORN}
    note="The calculator and the financed price sit before the decision point on purpose — they remove the two questions that used to end in a phone call."
    columns={STAGES}
  />
);

export const UnicornWireframes = () => (
  <WireframeScatter
    palette={UNICORN}
    captions={WIRES}
  />
);

/* The same three diagrams for the v5 case study, in text that keeps its size. */

export const UnicornSiteMap = () => (
  <SiteMap
    palette={UNICORN}
    root="unicornmedispa.com"
    groups={GROUPS}
    endLabel="Booking surfaces"
    endpoints={ENDPOINTS}
    note="Any treatment is reachable in two clicks from any page, and every branch ends at a booking surface."
  />
);

export const UnicornFlowBoard = () => (
  <FlowBoard
    palette={UNICORN}
    stages={STAGES}
    note="The calculator and the financed price sit before the decision point on purpose: they remove the two questions that used to end in a phone call."
  />
);

export const UnicornWireframeBoard = () => <WireframeBoard palette={UNICORN} captions={WIRES} />;

/** The responsive lineup, lit on a dark stage — the case study's one hero shot. */
export function UnicornDeviceStage() {
  return (
    <div className={styles.stage}>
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
      <PhoneFrame caption="Results">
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

export const UnicornRoadmapBoard = () => <RoadmapBoard palette={UNICORN} roadmap={roadmaps['unicorn-medi-spa']} />;
