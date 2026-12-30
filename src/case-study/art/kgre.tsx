import { FlowBoard, RoadmapBoard, SiteMap, WireframeBoard } from './boards';
import type { Palette } from './primitives';
import { roadmaps } from '../../data/roadmaps';

/**
 * Krypton Global Real Estates: palette and planning boards.
 *
 * Palette from the live site: deep navy, the gold of its logotype and section
 * numerals, warm paper. The headlines there are Allrounder Monument, an
 * inscriptional capitals face; Cinzel, its nearest open match, stands in for
 * it. Hind Vadodara is the site's own body face.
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
  display: 'caps',
  ui: 'hind',
};

export const KgreSiteMap = () => (
  <SiteMap
    palette={KGRE}
    root="kgre.co"
    groups={[
      { branch: 'Real Estate', leaves: ['Property Purchase & Sales', 'Property Investment', 'Property Management', 'Mortgage Solutions'] },
      { branch: 'Immigration', leaves: ['Residence Permits', 'Citizenship by Investment', 'Relocation Support', 'Legal & Tax Partners'] },
      { branch: 'Featured Projects', leaves: ['UAE', 'India', 'UK', 'USA'] },
      { branch: 'About', leaves: ['Mona Jalota, Founder', 'Partner Network', 'Press & Media'] },
      { branch: 'Insights', leaves: ['Blogs', 'Market Notes'] },
      { branch: 'Contact', leaves: ['Consultation Request', 'Dubai Office'] },
    ]}
    endLabel="Ways to enquire"
    endpoints={['Book a Consultation', 'Enquire on a Project', 'WhatsApp the Desk']}
    note="Two service lines that most visitors need together, so neither is ever a dead end for the other."
  />
);

export const KgreFlowBoard = () => (
  <FlowBoard
    palette={KGRE}
    stages={[
      { title: 'Entry', items: ['Press feature', 'Search: Dubai property', 'Referral', 'Instagram / LinkedIn'] },
      { title: 'Landing', items: ['Homepage', 'Featured project', 'Immigration programme'] },
      { title: 'Qualify', items: ['Which market', 'Property or residence', 'Founder credibility', 'Partner network'] },
      { title: 'Decide', items: ['Book consultation', 'Enquire on a project', 'WhatsApp the desk'] },
      { title: 'Outcome', items: ['Consultation booked', 'Portfolio requested', 'Added to the list'] },
    ]}
    note="Property and residence are one decision for this buyer, so the flow refuses to treat them as two funnels."
  />
);

export const KgreWireframeBoard = () => (
  <WireframeBoard
    palette={KGRE}
    captions={['Mobile home', 'Solutions split', 'Project card', 'Consultation form', 'Desktop project grid', 'Founder block', 'Desktop home', 'Partner wall']}
  />
);

export const KgreRoadmapBoard = () => <RoadmapBoard palette={KGRE} roadmap={roadmaps['krypton-global-re']} />;
