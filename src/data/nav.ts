export type NavLink = {
  label: string;
  to: string;
  cursor: string;
};

export const navLinks: NavLink[] = [
  { label: 'Services', to: '/services', cursor: 'explore' },
  { label: 'Projects', to: '/projects', cursor: 'view' },
  { label: 'Process', to: '/process', cursor: 'explore' },
  { label: 'About', to: '/about', cursor: 'explore' },
  { label: 'Contact', to: '/contact', cursor: 'click' },
];
