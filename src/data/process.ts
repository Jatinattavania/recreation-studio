export type ProcessStep = {
  num: string;
  icon: string;
  name: string;
  desc: string;
  color: string;
};

export const processSteps: ProcessStep[] = [
  {
    num: '01',
    icon: '🔍',
    name: 'Discover',
    desc: 'We study your business, competitors, audience, and goals before touching a design tool. Research is the foundation of everything we create.',
    color: 'var(--orange)',
  },
  {
    num: '02',
    icon: '🗺️',
    name: 'Strategize',
    desc: 'We define the creative direction, messaging architecture, and visual strategy — turning insights into a clear plan for execution.',
    color: 'var(--pink)',
  },
  {
    num: '03',
    icon: '✏️',
    name: 'Create',
    desc: 'This is where ideas become visuals. We design, build, and refine with obsessive attention to detail across every deliverable.',
    color: 'var(--purple)',
  },
  {
    num: '04',
    icon: '🚀',
    name: 'Launch & Grow',
    desc: 'We hand over production-ready files, guide your team through the launch, and stay available for refinements as your brand evolves.',
    color: 'var(--blue)',
  },
];
