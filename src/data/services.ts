export type Service = {
  icon: string;
  iconBg: string;
  accentFrom: string;
  name: string;
  desc: string;
  tags: string[];
};

export const services: Service[] = [
  {
    icon: '🎨',
    iconBg: 'rgba(255,138,0,.1)',
    accentFrom: 'rgba(255,138,0,0.05)',
    name: 'Brand Identity',
    desc: 'Logo systems, visual identity, brand guidelines, and messaging architecture — everything a brand needs to be unmistakable.',
    tags: ['Logo Design', 'Brand Guide', 'Typography', 'Color Systems'],
  },
  {
    icon: '🖥️',
    iconBg: 'rgba(255,38,184,.1)',
    accentFrom: 'rgba(255,38,184,0.05)',
    name: 'Web Design & Dev',
    desc: 'Custom websites built from scratch with Next.js, React, and modern animation — fast, accessible, and visually exceptional.',
    tags: ['Next.js', 'React', 'Three.js', 'GSAP'],
  },
  {
    icon: '📱',
    iconBg: 'rgba(122,60,255,.1)',
    accentFrom: 'rgba(122,60,255,0.05)',
    name: 'UI/UX Design',
    desc: 'Product interfaces designed around real user behavior — wireframes, prototypes, and design systems that work beautifully.',
    tags: ['Figma', 'Prototyping', 'Design Systems'],
  },
  {
    icon: '🎬',
    iconBg: 'rgba(46,123,255,.1)',
    accentFrom: 'rgba(46,123,255,0.05)',
    name: 'Motion & Video',
    desc: 'Brand films, animated logos, explainers, and social reels that communicate your message in seconds and stay memorable for years.',
    tags: ['After Effects', 'Premiere Pro', 'Motion Graphics'],
  },
  {
    icon: '📦',
    iconBg: 'rgba(255,193,7,.1)',
    accentFrom: 'rgba(255,193,7,0.05)',
    name: 'Packaging & Print',
    desc: 'Physical brand touchpoints — packaging, stationery, signage, and collateral — designed to create impact at first sight.',
    tags: ['Packaging', 'Stationery', 'Signage'],
  },
  {
    icon: '📣',
    iconBg: 'rgba(255,38,184,.1)',
    accentFrom: 'rgba(255,38,184,0.04)',
    name: 'Social Media Creative',
    desc: 'Platform-specific creative strategy, post design, reels, and campaigns that grow audiences and convert followers into customers.',
    tags: ['Instagram', 'LinkedIn', 'Campaigns'],
  },
];
