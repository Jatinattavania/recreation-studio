import { FlowBoard, RoadmapBoard, SiteMap, WireframeBoard } from './boards';
import type { Palette } from './primitives';
import { roadmaps } from '../../data/roadmaps';

/**
 * NiHTEK®: palette and planning boards.
 *
 * Palette from the live site: institutional navy, the gold used on product
 * marks and an off-white ground. Montserrat is the one face the site ships.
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

export const NihtekSiteMap = () => (
  <SiteMap
    palette={NIHTEK}
    root="nihtek.com"
    groups={[
      { branch: 'NiHPRO®', leaves: ['The technology', 'Bioavailability data', 'Formats & formulation', 'Spec sheet & COA'] },
      { branch: 'KARBFiX®', leaves: ['The technology', 'Release curve', 'Formats & formulation', 'Spec sheet & COA'] },
      { branch: 'Trust & Proof', leaves: ['Global partner wall', 'Certifications', 'Manufacturing', 'The science team'] },
      { branch: 'Insights Hub', leaves: ['Video explainers', 'Technical articles', 'Category notes'] },
      { branch: 'About', leaves: ['The company', 'R&D capability', 'Contact'] },
      { branch: 'Buyers', leaves: ['Brand owners', 'Contract manufacturers'] },
    ]}
    endLabel="Three exits"
    endpoints={['Download Brochure', 'Request a Sample', 'Talk to the Science Team']}
    note="A B2B site with no cart: every branch ends at a dossier, a sample, or a conversation with a scientist."
  />
);

export const NihtekFlowBoard = () => (
  <FlowBoard
    palette={NIHTEK}
    stages={[
      { title: 'Entry', items: ['Trade show floor', 'Search: branded protein', 'Distributor referral', 'LinkedIn'] },
      { title: 'Landing', items: ['Homepage', 'Technology page', 'Insights video'] },
      { title: 'Qualify', items: ['Who else uses it', 'Certifications & COA', 'Bioavailability data', 'Formats supported'] },
      { title: 'Decide', items: ['Download brochure', 'Request a sample', 'Book the science team'] },
      { title: 'Outcome', items: ['Dossier in hand', 'Sample shipped', 'Formulation call booked'] },
    ]}
    note="B2B ingredient buying runs on evidence and reference, not persuasion, so the partner wall sits before the comparison, not after it."
  />
);

export const NihtekWireframeBoard = () => (
  <WireframeBoard
    palette={NIHTEK}
    captions={['Mobile home', 'Technology page', 'Partner wall', 'Sample request', 'Desktop technology', 'Certifications', 'Desktop home', 'Insights hub']}
  />
);

export const NihtekRoadmapBoard = () => <RoadmapBoard palette={NIHTEK} roadmap={roadmaps['nihtek']} />;
