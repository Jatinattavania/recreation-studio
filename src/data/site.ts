import { STUDIO_EMAIL } from './contact';
import { projects } from './projects';

/** Site-wide links and lines. Copy only. */
export const site = {
  name: 'ReCreation Studio',
  email: STUDIO_EMAIL,
  statement: 'A designer-led studio for brand, web and film. Based in India, working worldwide.',
  replyPromise: 'A creative director replies personally within 24 hours.',
  place: 'India',
  socials: [
    { label: 'Behance', href: 'https://behance.net/jatinattavania1' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/jatinattavania' },
  ],
};

export type MenuLink = { label: string; to: string; count?: number };

export const menuLinks: MenuLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/projects', count: projects.length },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'Résumé', to: '/resume' },
  { label: 'Contact', to: '/contact' },
];
