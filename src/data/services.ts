/* Icon and accent names from the v3 site; kept as data, not rendered. */
type IconName = string;
type AccentName = string;

/** Keys match the studio stations in `three/layout.ts`, in the same order. */
export type ServiceKey = 'brand' | 'web' | 'uiux' | 'motion' | 'print' | 'social';

export type Service = {
  key: ServiceKey;
  icon: IconName;
  /** The light the service's station takes on the 3D stage, and its marker colour. */
  accent: AccentName;
  name: string;
  /** The claim, in one line, for display type. */
  line: string;
  desc: string;
  tags: string[];
};

export const services: Service[] = [
  {
    key: 'brand',
    icon: 'brand',
    accent: 'orange',
    name: 'Brand Identity',
    line: "The visual foundation of how you're recognised.",
    desc: 'Logo, typography, colour and brand guidelines — designed as a single system, applied consistently across every surface.',
    tags: ['Logo Design', 'Brand Guide', 'Typography', 'Color Systems'],
  },
  {
    key: 'web',
    icon: 'web',
    accent: 'blue',
    name: 'Web Design & Dev',
    line: 'Websites built, not assembled.',
    desc: 'Custom design and development in Next.js and React, with animation considered from the first sketch, not added at the end.',
    tags: ['Next.js', 'React', 'Three.js', 'GSAP'],
  },
  {
    key: 'uiux',
    icon: 'uiux',
    accent: 'purple',
    name: 'UI/UX Design',
    line: 'Interfaces shaped by how people actually work.',
    desc: 'Research, wireframes and prototypes inform every interface decision — designed for use, not just for the portfolio shot.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    key: 'motion',
    icon: 'motion',
    accent: 'pink',
    name: 'Motion & Video',
    line: 'Motion with a point to make.',
    desc: 'Animated identities, brand films and social content, edited with intent — built to communicate quickly and clearly.',
    tags: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
  },
  {
    key: 'print',
    icon: 'print',
    accent: 'yellow',
    name: 'Packaging & Print',
    line: 'Where the brand becomes physical.',
    desc: 'Packaging, stationery, signage and print — designed for weight, texture and finish, not just colour on a screen.',
    tags: ['Packaging', 'Stationery', 'Signage'],
  },
  {
    key: 'social',
    icon: 'social',
    accent: 'pink',
    name: 'Social Media Creative',
    line: 'Content built for the feed it lives in.',
    desc: 'Platform-specific strategy and design — post systems, reels and campaigns shaped around how each platform actually performs.',
    tags: ['Instagram', 'LinkedIn', 'Campaigns'],
  },
];
