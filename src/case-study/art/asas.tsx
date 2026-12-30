import { FlowBoard, RoadmapBoard, SiteMap, WireframeBoard } from './boards';
import type { Palette } from './primitives';
import { roadmaps } from '../../data/roadmaps';

/**
 * ASAS Capital: palette and planning boards.
 *
 * Palette from the live site: the signature tan of its buttons and plates, a
 * near-black navy, warm paper. Playfair Display and General Sans are the two
 * faces the site ships.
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
  ui: 'general',
};

export const AsasSiteMap = () => (
  <SiteMap
    palette={ASAS}
    root="asascapital.com"
    groups={[
      { branch: 'Corporates', leaves: ['Capital Raising', 'M&A Advisory', 'IPO Readiness', 'Debt & Structured Finance'] },
      { branch: 'Family Office', leaves: ['Wealth Structuring', 'Eton Solutions Platform', 'Succession & Governance', 'Consolidated Reporting'] },
      { branch: 'Private Wealth', leaves: ['Discretionary Portfolios', 'Advisory Mandates', 'Multi-bank Reporting'] },
      { branch: 'About Us', leaves: ['The Firm', 'Leadership', 'Track Record', 'Regulation & Licences'] },
      { branch: 'Resources', leaves: ['Weekly Newsletter', 'Blogs', 'Market Notes'] },
      { branch: 'Contact', leaves: ['Consultation Request', 'Dubai Office'] },
    ]}
    endLabel="Ways to stay in touch"
    endpoints={['Request a Consultation', 'Subscribe to Insights', 'Contact the Desk']}
    note="Three mandates, never mixed: a corporate visitor and a family-office visitor never share a page after the homepage."
  />
);

export const AsasFlowBoard = () => (
  <FlowBoard
    palette={ASAS}
    stages={[
      { title: 'Entry', items: ['Referral from a banker', 'Search: DIFC advisory', 'Press & interviews', 'LinkedIn'] },
      { title: 'Landing', items: ['Homepage', 'Mandate page', 'Newsletter issue'] },
      { title: 'Qualify', items: ['Which of three mandates', 'Regulation & licences', 'Track record', 'Leadership credentials'] },
      { title: 'Decide', items: ['Request consultation', 'Subscribe & wait', 'Call the desk'] },
      { title: 'Outcome', items: ['Private meeting booked', 'On the weekly list', 'Referred onward'] },
    ]}
    note="High-net-worth visitors do not fill in forms on a first visit. The flow is built to be left and re-entered, and the newsletter exists to make the second visit happen."
  />
);

export const AsasWireframeBoard = () => (
  <WireframeBoard
    palette={ASAS}
    captions={['Mobile home', 'Mandate chooser', 'Track record', 'Consultation request', 'Desktop mandate page', 'Insights hub', 'Desktop home', 'Leadership']}
  />
);

export const AsasRoadmapBoard = () => <RoadmapBoard palette={ASAS} roadmap={roadmaps['asas-capital']} />;
