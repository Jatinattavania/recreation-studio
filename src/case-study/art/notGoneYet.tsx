import { FlowBoard, RoadmapBoard, SiteMap, WireframeBoard } from './boards';
import type { Palette } from './primitives';
import { roadmaps } from '../../data/roadmaps';

/**
 * Not Gone Yet: palette and planning boards.
 *
 * The live site is dark: near-black ground, warm cream text, the book cover's
 * yellow on every action and a soft blue on section labels. The boards sit on
 * white, so they use a light version of the same colours. Poppins throughout.
 */
export const NGY: Palette = {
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

/** The nine sections of the live page, grouped by the job each one does. */
export const NgySiteMap = () => (
  <SiteMap
    palette={NGY}
    root="notgoneyet.au"
    groups={[
      { branch: 'Meet the book', leaves: ['01 The Memoir', '02 The Gap'] },
      { branch: 'Meet Bobby', leaves: ['03 The Origin', '07 The Author'] },
      { branch: 'Find yourself in it', leaves: ['04 Recognition', '08 For You'] },
      { branch: 'See what is inside', leaves: ['05 The Contents', '06 The Proof'] },
      { branch: 'Act', leaves: ['09 Take Action'] },
    ]}
    endLabel="One way out"
    endpoints={['Amazon Kindle', 'Amazon Paperback']}
    note="A one-product site on one page: every section is a different reason to trust the book, and all of them end at the same button."
  />
);

export const NgyFlowBoard = () => (
  <FlowBoard
    palette={NGY}
    stages={[
      { title: 'Entry', items: ['Search: life after stroke', 'Caregiver forum link', 'Clinician recommendation', 'Social share'] },
      { title: 'Landing', items: ['The first screen', 'The story'] },
      { title: 'Qualify', items: ['Is this person like me?', 'Is it honest or inspirational?', 'Who is Bobby?', 'What is in the chapters?'] },
      { title: 'Decide', items: ['Buy on Amazon', 'Read Bobby’s story', 'Save for later'] },
      { title: 'Outcome', items: ['Kindle edition bought', 'Paperback bought'] },
    ]}
    note="Every path is short on purpose. A reader who has just searched “life after stroke” at 2am will not survive a five-step funnel."
  />
);

export const NgyWireframeBoard = () => (
  <WireframeBoard
    palette={NGY}
    captions={['Mobile hero', 'The story', 'Chapter list', 'About Bobby', 'Desktop hero', 'Pull quote', 'What’s inside', 'Reader groups']}
  />
);

export const NgyRoadmapBoard = () => <RoadmapBoard palette={NGY} roadmap={roadmaps['not-gone-yet']} />;
