export type Tool = {
  name: string;
  /** What we actually reach for it for — surfaced on hover. */
  use: string;
};

export type TechRail = {
  label: string;
  tools: Tool[];
};

/**
 * Grouped into rails rather than one flat list: each rail is a craft, and the
 * `use` line is what turns a logo wall into an answer to "what do you do with
 * it?". `Tech` scrolls the rails past each other, so keep them roughly the
 * same length or one runs out of runway before the others.
 */
export const techRails: TechRail[] = [
  {
    label: 'Engineering',
    tools: [
      { name: 'Next.js', use: 'production sites' },
      { name: 'React', use: 'component systems' },
      { name: 'TypeScript', use: 'everything, typed' },
      { name: 'Tailwind CSS', use: 'rapid styling' },
      { name: 'shadcn/ui', use: 'accessible primitives' },
      { name: 'Vercel', use: 'ship & scale' },
    ],
  },
  {
    label: 'Motion & 3D',
    tools: [
      { name: 'Three.js', use: 'real-time 3D' },
      { name: 'React Three Fiber', use: '3D in React' },
      { name: 'GSAP', use: 'timeline animation' },
      { name: 'Framer Motion', use: 'interface motion' },
      { name: 'Lenis', use: 'smooth scrolling' },
      { name: 'Blender', use: 'modelling & render' },
    ],
  },
  {
    label: 'Design & Craft',
    tools: [
      { name: 'Figma', use: 'design systems' },
      { name: 'Illustrator', use: 'logos & marks' },
      { name: 'Photoshop', use: 'image craft' },
      { name: 'After Effects', use: 'motion graphics' },
      { name: 'Premiere Pro', use: 'film editing' },
      { name: 'InDesign', use: 'print & layout' },
    ],
  },
];
