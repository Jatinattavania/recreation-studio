import {
  ThumbApex,
  ThumbGreenPath,
  ThumbNovaTech,
  ThumbVelvet,
} from '../../works/thumbnails';
import type { SimpleProject } from '../../types/project';

export const simpleProjects: SimpleProject[] = [
  {
    kind: 'simple',
    cat: 'Brand Identity',
    title: 'Apex Ventures',
    sub: 'Complete brand system · Logo · Guidelines · Print',
    bg: 'linear-gradient(135deg,#1a0a00 0%,#2d1200 40%,#1a0800 100%)',
    thumb: <ThumbApex />,
    span: 'half',
    tags: ['Logo Design', 'Brand Guide', 'Typography', 'Print'],
    challenge:
      'Apex Ventures needed to position itself as a trustworthy, modern investment firm that could compete with established players. Their existing identity looked outdated and generic — nothing that said "we know what we\'re doing."',
    solution:
      'We built a complete brand system from the ground up — a bold geometric logo rooted in forward momentum, a refined typographic system using Poppins, and a brand guide covering every application from digital to print.',
    results: [
      { val: '3×', lbl: 'Investor inquiries', color: 'var(--orange)' },
      { val: '2 wks', lbl: 'Delivery time', color: 'var(--orange)' },
      { val: '100%', lbl: 'From scratch', color: 'var(--orange)' },
    ],
    cta: 'Start a similar project →',
  },
  {
    kind: 'simple',
    cat: 'Web Design & Dev',
    title: 'NovaTech Platform',
    sub: 'Next.js · Three.js · Custom CMS',
    bg: 'linear-gradient(135deg,#050a1a 0%,#0a1428 50%,#040810 100%)',
    thumb: <ThumbNovaTech />,
    span: 'half',
    tags: ['Next.js', 'Three.js', 'Custom CMS', 'React'],
    challenge:
      'NovaTech had a powerful SaaS product but a website that looked five years behind the competition. They were losing enterprise leads to better-looking rivals before a single demo call.',
    solution:
      'We designed and built a full Next.js website with Three.js hero animations, a custom CMS for their team to manage content, and a performance-optimised architecture scoring 98 on Lighthouse.',
    results: [
      { val: '+210%', lbl: 'Demo requests', color: 'var(--blue)' },
      { val: '98', lbl: 'Lighthouse score', color: 'var(--blue)' },
      { val: '6 wks', lbl: 'Delivery time', color: 'var(--blue)' },
    ],
    cta: 'Build my website →',
  },
  {
    kind: 'simple',
    cat: 'Brand Identity · Motion',
    title: 'Velvet Fashion',
    sub: 'Luxury rebrand · Social · Packaging',
    bg: 'linear-gradient(135deg,#0d0510 0%,#1a0b20 50%,#0a0510 100%)',
    thumb: <ThumbVelvet />,
    span: 'half',
    tags: ['Luxury Rebrand', 'Motion Graphics', 'Packaging', 'Social'],
    challenge:
      'Velvet Fashion had grown from a small boutique into a mid-size label but their branding still looked boutique. They needed a luxury identity that could walk into high-end retail conversations.',
    solution:
      'A full rebrand — refined logomark, premium packaging system, animated logo reveal for social, and an Instagram creative strategy that positioned them in the same visual tier as European luxury labels.',
    results: [
      { val: '4×', lbl: 'Social engagement', color: 'var(--pink)' },
      { val: '2', lbl: 'Retail partnerships', color: 'var(--pink)' },
      { val: '3 wks', lbl: 'Delivery time', color: 'var(--pink)' },
    ],
    cta: 'Rebrand my business →',
  },
  {
    kind: 'simple',
    cat: 'UI/UX · Web App',
    title: 'GreenPath Dashboard',
    sub: 'SaaS UI · Design System · Figma',
    bg: 'linear-gradient(135deg,#050d00 0%,#0a1800 50%,#040a00 100%)',
    thumb: <ThumbGreenPath />,
    span: 'half',
    tags: ['SaaS UI', 'Design System', 'Figma', 'UX Research'],
    challenge:
      "GreenPath's sustainability SaaS had powerful data but their interface was intimidating to non-technical users — the very audience they needed to sell to. Churn was high and demos were converting poorly.",
    solution:
      'We redesigned the full dashboard experience with a clear visual hierarchy, a component-based design system in Figma, and intuitive data visualisations that turned complex metrics into decisions anyone could act on.',
    results: [
      { val: '−38%', lbl: 'Churn rate', color: '#4caf50' },
      { val: '+55%', lbl: 'Demo conversions', color: '#4caf50' },
      { val: '5 wks', lbl: 'Delivery time', color: '#4caf50' },
    ],
    cta: 'Improve my product UI →',
  },
];
