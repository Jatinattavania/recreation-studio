export type Industry = {
  icon: string;
  label: string;
  /** The one thing that makes creative work for this sector different. */
  blurb: string;
  /** What we typically end up building for them. */
  work: string[];
};

export const industries: Industry[] = [
  {
    icon: '🛍️',
    label: 'Retail & Fashion',
    blurb:
      'Shelf presence and screen presence are the same fight. We build identities that survive being shrunk to a thumbnail and blown up to a storefront.',
    work: ['Identity', 'Packaging', 'Lookbooks', 'E-commerce'],
  },
  {
    icon: '💻',
    label: 'Technology & SaaS',
    blurb:
      'Complex products lose people at the first screen. We turn a feature list into a story a buyer can repeat to their own team.',
    work: ['Product UI', 'Design Systems', 'Marketing Site', 'Explainers'],
  },
  {
    icon: '🏥',
    label: 'Healthcare',
    blurb:
      'Trust is the whole product. Calm typography, honest photography and interfaces that never make a worried person guess.',
    work: ['Brand Identity', 'Patient Portals', 'Signage', 'Print'],
  },
  {
    icon: '🍔',
    label: 'Food & Hospitality',
    blurb:
      'Appetite is visual before it is anything else. Menus, packaging and reels built to be photographed by the people you serve.',
    work: ['Menus', 'Packaging', 'Social Reels', 'Interiors'],
  },
  {
    icon: '🏗️',
    label: 'Real Estate',
    blurb:
      'You are selling something that does not exist yet. Renders, films and brochures that let a buyer stand inside the idea.',
    work: ['Project Identity', 'Brochures', 'Walkthroughs', 'Web'],
  },
  {
    icon: '🎓',
    label: 'Education',
    blurb:
      'Two audiences, one brand — the student who has to want it and the parent who has to approve it. We design for both at once.',
    work: ['Identity', 'Prospectus', 'Campus Web', 'Campaigns'],
  },
  {
    icon: '💰',
    label: 'Finance & Fintech',
    blurb:
      'Credibility without the stock-photo handshake. Restrained systems, clear numbers and interfaces that make money feel handled.',
    work: ['Brand Systems', 'Dashboards', 'Investor Decks', 'Web'],
  },
  {
    icon: '🎮',
    label: 'Gaming & Entertainment',
    blurb:
      'The loudest category on the internet. We build worlds with enough craft to hold attention after the first three seconds.',
    work: ['Key Art', 'Motion', 'Launch Sites', 'Social'],
  },
];
