/* Icon and accent names from the v3 site; kept as data, not rendered. */
type IconName = string;
type AccentName = string;

export type ProcessStep = {
  num: string;
  icon: IconName;
  accent: AccentName;
  name: string;
  desc: string;
  /** How long this stage usually runs. */
  duration: string;
  /** What you actually receive at the end of it. */
  deliverables: string[];
};

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    icon: 'discover',
    accent: 'blue',
    name: 'Discover',
    desc: 'Research into the business, competitors and audience — the foundation for every decision that follows.',
    duration: 'Week 1',
    deliverables: ['Brand audit', 'Competitor map', 'Audience profiles', 'Project brief'],
  },
  {
    num: '02',
    icon: 'strategize',
    accent: 'purple',
    name: 'Strategize',
    desc: 'Research becomes direction: messaging, visual strategy and a plan, agreed before design begins.',
    duration: 'Week 2',
    deliverables: ['Creative direction', 'Messaging framework', 'Moodboards', 'Sitemap'],
  },
  {
    num: '03',
    icon: 'create',
    accent: 'pink',
    name: 'Create',
    desc: 'Design and development, refined across structured review rounds — the longest stage, and the one that matters most.',
    duration: 'Weeks 3–6',
    deliverables: ['Design system', 'Full designs', 'Build & animation', 'Review rounds'],
  },
  {
    num: '04',
    icon: 'launch',
    accent: 'orange',
    name: 'Launch & Grow',
    desc: 'Handover, launch support, and continued availability as the brand evolves.',
    duration: 'Week 7 →',
    deliverables: ['Source files', 'Brand guidelines', 'Team handover', 'Ongoing support'],
  },
];
