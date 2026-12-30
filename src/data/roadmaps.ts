/**
 * How each UI/UX project ran, phase by phase.
 *
 * One source for two places: the "Project roadmap" row in every v5 case study
 * and the roadmap boards in Figma (`docs/figma/`).
 *
 * The phases, the work in them and the total length come from the original case
 * studies. No record gives a week for each phase, so none is shown here; add
 * them only from the owner's own files. The last phase is a plan, taken from
 * each study's measures, and is drawn as one.
 */

export type RoadmapPhase = {
  title: string;
  did: string[];
  /** What the phase left behind. */
  out: string;
  /** Not done yet: drawn with a dashed line. */
  planned?: boolean;
};

export type Roadmap = {
  /** Total length, as recorded. */
  total: string;
  /** The label over the planned phase. */
  after: string;
  phases: RoadmapPhase[];
  note: string;
};

export const roadmaps: Record<string, Roadmap> = {
  'unicorn-medi-spa': {
    total: '14 weeks',
    after: 'After launch',
    phases: [
      { title: 'Discover', did: ['Patient interviews', 'Competitor audits', 'Heatmaps and Google Analytics', 'UX audit of the old site'], out: 'One rule: credibility before the service list' },
      { title: 'Structure', did: ['Six page groups in three paths', 'Five stages to a booking', 'Eight key screens wireframed'], out: 'Architecture, flow and wireframes' },
      { title: 'Design', did: ['Layouts resolved at 390px first', 'Weight-loss calculator', 'Financing in three steps', 'Eight provider profiles'], out: 'Full desktop and phone UI, with a design system' },
      { title: 'Launch', did: ['Hand-off from the Figma file', 'Built on WordPress and Elementor'], out: 'Live at unicorn\u200bmedispa.com' },
      { title: 'Measure', did: ['Consultations booked per visit', 'Calculator to consultation', 'Mobile booking completion'], out: 'Which path brings patients in', planned: true },
    ],
    note: 'Fourteen weeks is the length of the whole project. The last phase is a plan: nothing in it is claimed as a result.',
  },
  'asas-capital': {
    total: '12 weeks',
    after: 'After launch',
    phases: [
      { title: 'Discover', did: ['Partner interviews', 'Referral-path analysis', 'Audit of the old site'], out: 'The questions a wealth owner checks first' },
      { title: 'Structure', did: ['Three mandates, kept apart', 'A flow built to be left and re-entered', 'Eight key screens wireframed'], out: 'Architecture, flow and wireframes' },
      { title: 'Design', did: ['A film-led first screen', 'Proof set as plates', 'Regulators stated on the homepage', 'Blog and weekly newsletter'], out: 'Full desktop and phone UI' },
      { title: 'Launch', did: ['Mandate pages', 'Leadership and blog', 'Newsletter sign-up'], out: 'Live at asascapital.com' },
      { title: 'Measure', did: ['Returning visitors', 'Newsletter sign-ups per first visit', 'Consultation requests by mandate'], out: 'Which door brings meetings', planned: true },
    ],
    note: 'Twelve weeks is the length of the whole project. The last phase is a plan: nothing in it is claimed as a result.',
  },
  'krypton-global-re': {
    total: '10 weeks',
    after: 'After launch',
    phases: [
      { title: 'Discover', did: ['Enquiry logs', 'Founder interviews', 'Audit of both funnels'], out: 'Property and residence are one decision' },
      { title: 'Structure', did: ['Two service lines, one menu', 'Five stages, three ways to enquire', 'Eight key screens wireframed'], out: 'Architecture, flow and wireframes' },
      { title: 'Design', did: ['Two homepage versions', 'Four markets in one grid', 'The founder, with a face', 'Form and WhatsApp enquiries'], out: 'Full desktop and phone UI, with a design system' },
      { title: 'Launch', did: ['Solutions and featured projects', 'Insights', 'Enquiry routes'], out: 'Live at kgre.co' },
      { title: 'Measure', did: ['Visits that see both lines', 'Consultation requests per visit', 'WhatsApp taps by page'], out: 'Whether joining the two lines works', planned: true },
    ],
    note: 'Ten weeks is the length of the whole project. The last phase is a plan: nothing in it is claimed as a result.',
  },
  nihtek: {
    total: '11 weeks',
    after: 'After launch',
    phases: [
      { title: 'Discover', did: ['Eight buyer and partner interviews', 'Three markets', 'Audit of the old site'], out: 'Buyers ask who trusts it before how it works' },
      { title: 'Structure', did: ['Architecture around two technologies', 'Brochure, sample or call', 'Eight key screens wireframed'], out: 'Architecture, flow and wireframes' },
      { title: 'Design', did: ['One explainer layout for both', 'Partner wall', 'Certifications section', 'Comparison table'], out: 'Full desktop and phone UI' },
      { title: 'Launch', did: ['Ingredient pages', 'Brochure download', 'Video-led insights'], out: 'Live at nihtek.com' },
      { title: 'Measure', did: ['Brochure downloads per visit', 'Sample requests by technology', 'Phone visits during trade shows'], out: 'Which technology is easier to understand', planned: true },
    ],
    note: 'Eleven weeks is the length of the whole project. The last phase is a plan: nothing in it is claimed as a result.',
  },
  'not-gone-yet': {
    total: '6 weeks',
    after: 'After launch',
    phases: [
      { title: 'Discover', did: ['Stroke-community research', 'Analysis of competing memoirs'], out: 'Honesty is what sells the book' },
      { title: 'Structure', did: ['Nine sections, five jobs', 'Five stages to one button', 'Eight key screens wireframed'], out: 'The order of the story' },
      { title: 'Design', did: ['Identity from the book cover', 'Phone layouts for a dark room', 'The author’s section'], out: 'Full desktop and phone UI' },
      { title: 'Launch', did: ['One page, one button', 'Kindle and paperback on Amazon'], out: 'Live at notgoneyet.au' },
      { title: 'Measure', did: ['Clicks through to Amazon', 'Readers who reach section four', 'Phone share after 10pm'], out: 'Whether the page earns the sale', planned: true },
    ],
    note: 'Six weeks is the length of the whole project. The last phase is a plan: nothing in it is claimed as a result.',
  },
  'amblitz-design': {
    total: 'Design and front-end build',
    after: 'Ongoing engagement',
    phases: [
      { title: 'Discover', did: ['How interiors clients choose a studio', 'Two clients: homeowners and developers'], out: 'The room has to speak first' },
      { title: 'Structure', did: ['Routes to the work, the studio, the enquiry', 'Portfolio before any explanation', 'Eight key screens wireframed'], out: 'Architecture, flow and wireframes' },
      { title: 'Design', did: ['Gold on near-black identity', 'One full-bleed room', 'Four services at equal weight', 'Proof before the ask'], out: 'Full desktop and phone UI' },
      { title: 'Build', did: ['Front-end build', 'Instagram feed'], out: 'The studio’s first website' },
      { title: 'Continue', did: ['Instagram feed between projects'], out: 'A site that stays current', planned: true },
    ],
    note: 'The record gives no length for this project; it lists the engagement as ongoing.',
  },
};
