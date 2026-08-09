import { BrowserFrame } from '../../case-study/art/frames';
import {
  FounderScreen,
  HomeScreen,
  KgreArchitecture,
  KgreAudience,
  KgreDeviceStage,
  KgreFlow,
  KgreMobileRow,
  KgreResearch,
  KgreRoleDevices,
  KgreWireframes,
  ProjectsScreen,
  SolutionScreen,
} from '../../case-study/art/kgre';
import {
  IconChart,
  IconDesktop,
  IconGlobe,
  IconMail,
  IconMobile,
  IconShield,
} from '../../case-study/art/primitives';
import type { CaseStudy } from '../../types/caseStudy';

export const kryptonGlobalRe: CaseStudy = {
  slug: 'krypton-global-re',
  studio: 'RECREATION',
  label: 'Krypton Global RE Case study',
  role: 'UI & Web Design',
  site: 'recreationstudio.in',
  /* From the live site: the gold of its logotype and section numerals. */
  accent: '#C5A647',
  accentInk: '#8A6F22',
  slides: [
    {
      kind: 'hero',
      titleLines: ['Krypton', 'Global'],
      tagline: 'International Real Estate & Global Lifestyle Solutions — Dubai, UAE',
      chips: ['Web Design', 'Real Estate', 'Immigration', 'Luxury Brand', 'Lead Generation'],
      meta: [
        { k: 'Main Role', v: 'UI/UX Design Lead' },
        { k: 'Duration', v: '10 Weeks' },
        { k: 'Project Type', v: 'Client Website' },
      ],
      art: (
        <BrowserFrame url="kgre.co">
          <HomeScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'overview',
      title: 'Project Overview',
      titlePos: 'br',
      skills: [
        'Website UI Design',
        'Luxury Brand Application',
        'Property UX',
        'Lead Generation',
        'Multi-market IA',
        'Responsive Design',
        'Trust Architecture',
        'Content Strategy',
      ],
      about: [
        'Krypton Global Real Estates is a Dubai firm founded by Mona Jalota, operating across twenty-six countries with a partner network that includes Knight Frank, Emaar, Colliers International and Lendlease.',
        'It sells two things its buyers treat as one decision — property abroad and the residence status that comes with it — and the old site split them into two disconnected funnels. The brief was to design a single premium experience that holds both, across four property markets.',
      ],
      achieved: [
        'Real estate and immigration presented as one decision, not two funnels',
        'Featured projects organised across UAE, UK, India and USA',
        'Partner network (Knight Frank, Emaar, Colliers, Lendlease) on the homepage',
        'Founder-led positioning — Mona Jalota given a real page, not a footnote',
        '20+ press features turned into a visible credibility strip',
        'A consultation request reachable from every property and programme page',
        'Responsive across every breakpoint',
      ],
      responsibilities: [
        'Audited both funnels and mapped where property and residence buyers overlapped',
        'Rebuilt the IA so every property page offers the residence path and vice versa',
        'Designed the homepage, solutions pages, project grid, founder page and contact',
        'Built the partner-network and press credibility system',
        'Specified the project card — market, price band and enquiry in one glance',
        'Ran review cycles directly with the founder',
      ],
      info: [
        { k: 'Project Type:', v: 'Luxury Website Design' },
        { k: 'Industry:', v: 'Real Estate & Immigration' },
        { k: 'Client:', v: 'Krypton Global Real Estates' },
        { k: 'Location:', v: 'Dubai, UAE' },
        { k: 'Status:', v: 'Live in production' },
      ],
      live: {
        label: 'See it running',
        note: 'The full experience, live and taking enquiries.',
        url: 'kgre.co',
      },
      art: (
        <BrowserFrame url="kgre.co/featured-projects">
          <ProjectsScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'role',
      title: 'My Role',
      titlePos: 'tl',
      statement:
        'As UI/UX Design Lead I rebuilt this end to end — joining two funnels a buyer already treats as one decision, and giving a twenty-six-country practice a front door that looks like it.',
      highlights: ['joining two funnels', 'one decision'],
      bullets: [
        'Audited the split property and immigration journeys and where buyers crossed between them',
        'Rebuilt the IA so neither service line is ever a dead end for the other',
        'Designed the homepage, solutions, project grid, founder page and enquiry flow',
        'Built the partner-network and press credibility system that carries the premium claim',
        'Specified the project card so market, price band and enquiry read in one glance',
        'Ran every review cycle directly with the founder',
      ],
      art: <KgreRoleDevices />,
    },

    { kind: 'art', tone: 'dark', art: <KgreDeviceStage /> },

    {
      kind: 'quote',
      tone: 'dark',
      title: 'Key Research Insights',
      titlePos: 'bc',
      quote:
        'Nobody buys a flat in Dubai and researches the visa separately — it is one decision with two price tags. Splitting them into two menus made the firm look like two small agencies instead of one practice that can do the whole move.',
      art: <KgreResearch />,
    },

    {
      kind: 'audience',
      tone: 'dark',
      title: 'Target Audience',
      titlePos: 'bl',
      left: 'Investors buying abroad',
      center: 'One move, two price tags',
      right: 'Families relocating',
      art: <KgreAudience />,
    },

    {
      kind: 'personas',
      title: 'Personas & Empathy Maps',
      titlePos: 'bl',
      note:
        'Enquiry logs and founder interviews produced two buyers who arrive through different doors and end up asking each other’s questions.',
      personas: [
        {
          name: 'Rajiv, 46',
          role: 'Portfolio investor, Gurugram',
          about:
            'Adding a Dubai asset to a property portfolio already spread across India. Yield first, lifestyle second — but the Golden Visa is what makes it worth the paperwork.',
          thinks: '“What does this actually return, and does it get me the visa?”',
          does: 'Compares projects on desktop, enquires on WhatsApp.',
          feels: 'Confident about property, out of his depth on immigration law.',
          pain: 'Property pages never mention residence; residence pages never mention property.',
        },
        {
          name: 'Aisha, 38',
          role: 'Relocating with family',
          about:
            'Moving the household out of a tightening market. Needs schooling, residence status and a home resolved as one plan, not three vendors.',
          thinks: '“Can one firm actually handle all of this, or will I be managing them?”',
          does: 'Researches at night on a phone, forwards links to her husband.',
          feels: 'Risk-averse — this is the family’s whole position.',
          pain: 'Every agency claims “end to end” and then hands her to a partner.',
        },
      ],
    },

    { kind: 'art', title: 'Site Architecture', titlePos: 'bl', art: <KgreArchitecture /> },
    { kind: 'art', title: 'Conversion Flow', titlePos: 'bl', art: <KgreFlow /> },

    {
      kind: 'art',
      title: 'Concept & Wireframes',
      titlePos: 'tl',
      sub: 'The crossover between the two service lines was resolved at low fidelity first.',
      art: <KgreWireframes />,
    },

    {
      kind: 'system',
      title: 'Style & System',
      titlePos: 'bl',
      note: 'Navy carries the authority, gold carries the premium — nothing else is allowed to.',
      ramp: [
        { hex: '#101a2e', step: '900' },
        { hex: '#1d2c4b', step: '800' },
        { hex: '#2c3d61', step: '700' },
        { hex: '#43506a', step: '600' },
        { hex: '#667089', step: '500' },
        { hex: '#8a92a5', step: '400' },
        { hex: '#b3b9c6', step: '300' },
        { hex: '#e6e3dc', step: '200' },
        { hex: '#f6f4ef', step: '100' },
        { hex: '#ffffff', step: '50' },
      ],
      semantic: [
        { hex: '#C5A647', name: 'Signature gold' },
        { hex: '#8A6F22', name: 'Gold, deepened' },
        { hex: '#F6F4EF', name: 'Warm ground' },
        { hex: '#1D2C4B', name: 'Primary / CTA' },
      ],
      type: [
        { name: 'Display serif · headlines', size: '44px' },
        { name: 'Hind Vadodara · UI', size: '18px' },
        { name: 'Hind Vadodara · body', size: '15px' },
      ],
      specimen: ['AaBbCcDdEeFfGgHhIiJjKkLlMm', 'NnOoPpQqRrSsTtUuVv', 'WwXxYyZz'],
      specimenFace: 'serif',
    },

    {
      kind: 'panels',
      title: 'Desktop UI Snaps',
      titlePos: 'bc',
      sub: 'Final screens, across every key page and breakpoint.',
      panels: [
        {
          label: 'Homepage — three pillars over one hero',
          art: (
            <BrowserFrame url="kgre.co">
              <HomeScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Immigration — the second half of the same decision',
          art: (
            <BrowserFrame url="kgre.co/solutions/immigration">
              <SolutionScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'panels',
      title: 'Inventory & Authority',
      titlePos: 'bc',
      panels: [
        {
          label: 'Featured projects — four markets, one grid',
          art: (
            <BrowserFrame url="kgre.co/featured-projects">
              <ProjectsScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Founder — the credibility this firm actually trades on',
          art: (
            <BrowserFrame url="kgre.co/about">
              <FounderScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'art',
      title: 'Mobile UI Snaps',
      titlePos: 'br',
      art: <KgreMobileRow />,
      note: 'Enquiries arrive on WhatsApp from a phone — the mobile project card had to sell on its own.',
    },

    {
      kind: 'bento',
      title: 'Integrated Features',
      titlePos: 'br',
      cards: [
        {
          eye: 'Information Architecture',
          title: 'Two service lines, deliberately entangled',
          desc: 'Every property page offers the residence path and every residence programme offers property. The old site treated them as separate businesses; the buyer never did.',
          wide: true,
        },
        {
          eye: 'Trust Architecture',
          title: 'The partner network is the product',
          desc: 'Knight Frank, Emaar, Colliers and Lendlease sit on the homepage rather than in an About page — for a firm this size, the network is the credential.',
        },
        {
          eye: 'Founder-Led',
          title: 'Mona Jalota, given a page',
          desc: 'Twenty-six countries and 20+ press features attached to a named person, because that is what the referral is actually vouching for.',
        },
        {
          eye: 'Inventory Design',
          title: 'A project card that sells on its own',
          desc: 'Market, price band, and an enquiry route in a single glance — because most of these cards are seen alone, forwarded into a WhatsApp thread.',
          wide: true,
        },
        {
          eye: 'Multi-Market',
          title: 'Four markets without four websites',
          desc: 'UAE, UK, India and USA share one grid and one filter, so the firm reads as global rather than as four disconnected desks.',
        },
        {
          eye: 'Lead Generation',
          title: 'Consultation, never more than one tap away',
          desc: 'A founder-led consultation request sits on every property and programme page, with WhatsApp as a first-class route rather than an afterthought.',
        },
        {
          eye: 'Responsive Design',
          title: 'The first look is a forwarded link',
          desc: 'Layouts were resolved at 390px first, because a shared project card on a phone is how most of these buyers meet the firm.',
        },
      ],
    },

    {
      kind: 'stats',
      title: 'Outcomes',
      titlePos: 'bl',
      stats: [
        { val: '26', lbl: 'Countries served, surfaced' },
        { val: '4', lbl: 'Property markets in one grid' },
        { val: '20+', lbl: 'Press features made visible' },
        { val: '2', lbl: 'Service lines joined into one' },
      ],
    },

    {
      kind: 'deliveries',
      title: 'Final Deliveries',
      titlePos: 'bl',
      items: [
        { label: 'Website', sub: 'Full desktop UI', art: <IconDesktop /> },
        { label: 'Mobile', sub: 'Every breakpoint', art: <IconMobile /> },
        { label: 'Projects', sub: '4 markets', art: <IconGlobe /> },
        { label: 'Immigration', sub: 'Programme pages', art: <IconShield /> },
        { label: 'Founder', sub: 'Credibility system', art: <IconChart /> },
        { label: 'Enquiry Flow', sub: 'Form + WhatsApp', art: <IconMail /> },
      ],
    },

    {
      kind: 'thankYou',
      title: 'Thank You',
      titlePos: 'center',
      metas: [
        'Krypton Global Real Estates · Dubai, UAE · Founded by Mona Jalota',
        'Web Design · Real Estate · Immigration · ReCreation Studio',
      ],
      links: [
        { label: 'View Live Website →', href: 'https://kgre.co', variant: 'primary' },
        { label: 'Start a Similar Project', href: '/contact', variant: 'ghost' },
      ],
    },
  ],
};
