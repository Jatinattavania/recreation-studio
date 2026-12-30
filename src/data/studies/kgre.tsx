import { KgreFlowBoard, KgreRoadmapBoard, KgreSiteMap, KgreWireframeBoard } from '../../case-study/art/kgre';
import { KgreKit } from '../../case-study/art/kits';
import type { Study, StudyImage } from '../../types/study';
import { ownerNotes } from './ownerNotes';

/**
 * Krypton Global Real Estates, in the v5 case-study format.
 *
 * Facts come from the studio's original Krypton case study (the slide deck,
 * archived in `archive/v4-unused/src/data/case-studies/krypton-global-re.tsx`),
 * the planning diagrams, the project's Figma file, and the live site, read on
 * 2026-12-22. What only the owner can add is a `todo`, shown on the dev server
 * and compiled out of the build.
 */
const S = 'work/case-studies/krypton-global-re';

const shot = (name: string, w: number, h: number, alt: string, label?: string): StudyImage => ({
  src: `${S}/${name}.webp`,
  w,
  h,
  alt,
  label,
});

const D = {
  home: shot('d01', 1600, 838, 'The Krypton Global homepage: “Your trusted partner for international real estate and global lifestyle solutions”, over three pillars for real estate, immigration and investment', 'Homepage'),
  founder: shot('d03', 1600, 776, 'The founder section: 17+ years of experience, 200+ properties sold and 150+ clients above a portrait and profile of Mona Jalota', 'Founder'),
  services: shot('d04', 1600, 780, 'Comprehensive Solutions For Your Global Needs: six services in two columns, from real estate and immigration to concierge', 'Six services'),
  press: shot('d06', 1600, 780, 'The press and media section', 'Press and media'),
  contact: shot('d07', 1600, 774, 'The Schedule a Consultation form', 'Consultation'),
  projects: shot('d08', 1600, 834, 'Featured Locations: UAE, India, UK and USA buttons above a grid of projects', 'Featured locations'),
  story: shot('d09', 1600, 838, 'The Our Story page, with the firm’s figures and values', 'Our story'),
};

const M = {
  home: shot('m01', 214, 476, 'The Krypton Global homepage on a phone', 'Homepage'),
  founder: shot('m03', 219, 482, 'The founder section on a phone', 'Founder'),
  services: shot('m04', 216, 480, 'The six services on a phone', 'Services'),
  partners: shot('m05', 217, 478, 'Global Partnerships on a phone, with Knight Frank and Colliers, above Prime Destinations', 'Partners'),
  contact: shot('m08', 216, 472, 'The consultation form on a phone', 'Consultation'),
  markets: shot('m09', 220, 478, 'Featured Locations on a phone, with a button for each market', 'Markets'),
  projects: shot('m10', 220, 476, 'The project list on a phone', 'Projects'),
};

const Q = {
  rajiv: { who: 'Rajiv, portfolio investor', text: 'What does this actually return, and does it get me the visa?' },
  aisha: { who: 'Aisha, relocating with family', text: 'Can one firm actually handle all of this, or will I be managing them?' },
  rajivPain: { who: 'Rajiv’s pain point', text: 'Property pages never mention residence; residence pages never mention property.', plain: true },
  aishaPain: { who: 'Aisha’s pain point', text: 'Every agency claims “end to end” and then hands her to a partner.', plain: true },
};

export const kgreStudy: Study = {
  slug: 'krypton-global-re',
  accent: '#C5A647',
  accentInk: '#8A6F22',

  cover: {
    meta: ['Client website', 'Real estate & immigration', 'Dubai, UAE', '10 weeks'],
    statement: { ink: 'A home abroad and the right to live there:', dim: 'one decision, one site.' },
    lead: 'Krypton Global Real Estates is a Dubai firm founded by Mona Jalota, working across twenty-six countries. It sells two things its buyers treat as one decision, property abroad and the residence status that comes with it, and the old site split them into two disconnected funnels. We designed one premium experience that holds both.',
    summary:
      'The brief: one site for property and immigration across four markets, led by the founder and the partner network that carry the firm’s reputation.',
    role: {
      title: 'Our role',
      body: 'UI/UX design lead, end to end: the audit of both funnels, the information architecture, the homepage, solutions, project grid, founder page and enquiry flow, and the partner and press system. Every review cycle ran directly with the founder.',
    },
    screen: D.projects,
    phone: M.home,
    facts: [
      { v: '26', l: 'Countries served' },
      { v: '4', l: 'Property markets' },
      { v: '20+', l: 'Press features' },
    ],
  },

  problem: {
    statement: { ink: 'One decision,', dim: 'sold as two.' },
    intro: 'We audited both funnels and mapped where property and residence buyers crossed between them. Four problems came out of it.',
    points: [
      {
        title: 'Two menus made one firm look like two',
        body: 'Property lived in one funnel and residence in another. It made the firm look like two small agencies, not one practice that can handle the whole move.',
        quote: Q.rajiv,
      },
      {
        title: 'Each line was a dead end for the other',
        body: 'Property pages never mentioned residence, and residence pages never mentioned property. A buyer who needed both had to work that out alone.',
      },
      {
        title: 'The people behind it were hard to find',
        body: 'This firm trades on a named founder, a partner network and more than twenty press features. Those are what a referral is actually vouching for, and they need to be seen early.',
        quote: Q.aisha,
      },
      {
        title: 'The first look is a forwarded link',
        body: 'A project gets shared in a WhatsApp thread and opened on a phone, on its own, by someone who has never seen the homepage.',
      },
    ],
    numbers: [
      { v: '26', l: 'countries served' },
      { v: '17+', l: 'years of experience' },
      { v: '200+', l: 'properties sold' },
      { v: '4', l: 'property markets' },
    ],
  },

  answers: {
    statement: { ink: 'Six answers,', dim: 'for two buyers with one plan.' },
    intro: 'An investor and a relocating family arrive through different doors and end up asking each other’s questions. The site answers both without splitting them again.',
    items: [
      {
        title: 'Both halves on the first screen',
        body: 'The homepage opens on three pillars under one headline: real estate, immigration and investment. Nobody has to choose a funnel to find out what the firm does.',
        answers: 'Does it get me the visa?',
        decision: 'dec-1',
        image: D.home,
      },
      {
        title: 'Six services, one list',
        body: 'Real estate, immigration, wealth management, relocation, legal and concierge sit side by side as one practice, not as departments.',
        answers: 'Can one firm actually handle all of this?',
        decision: 'dec-1',
        image: D.services,
      },
      {
        title: 'A founder with a face',
        body: 'Mona Jalota gets a portrait, a profile and the firm’s figures above it: 17+ years of experience, 200+ properties sold, 150+ clients.',
        fixes: 'a firm with nobody’s name on it',
        decision: 'dec-2',
        image: D.founder,
      },
      {
        title: 'The network, on the homepage',
        body: 'Knight Frank, Emaar, Colliers and Lendlease appear where a first-time visitor can see them, next to the press the firm has earned.',
        fixes: 'credentials left on an About page',
        decision: 'dec-3',
        image: M.partners,
      },
      {
        title: 'Four markets, one grid',
        body: 'UAE, India, UK and USA share one project grid and four buttons, so the firm reads as global and not as four desks.',
        fixes: 'four countries that feel like four websites',
        decision: 'dec-4',
        image: D.projects,
      },
      {
        title: 'A person, one tap away',
        body: 'A consultation form on the site and a WhatsApp button on every screen, because that is where these buyers already talk.',
        fixes: 'an enquiry that has to go looking for a form',
        decision: 'dec-5',
        image: D.contact,
      },
    ],
    glance: [
      { k: 'Client', v: 'Krypton Global Real Estates' },
      { k: 'Founder', v: 'Mona Jalota' },
      { k: 'Location', v: 'Dubai, UAE' },
      { k: 'Industry', v: 'Real estate and immigration' },
      { k: 'Markets', v: 'UAE, India, UK, USA' },
      { k: 'Role', v: 'UI/UX design lead' },
      { k: 'Duration', v: '10 weeks' },
      { k: 'Type', v: 'Client website' },
      { k: 'Status', v: 'Live in production' },
      { k: 'Tools', v: 'Figma' },
      { k: 'Skills', v: 'UI design, property UX, multi-market IA, lead generation, trust architecture, responsive' },
      { k: 'Delivered', v: 'Website, mobile, projects, immigration pages, founder and press system, enquiry flow' },
    ],
  },

  research: {
    statement: { ink: 'Two buyers', dim: 'asking each other’s questions.' },
    intro: 'Enquiry logs and founder interviews came first, with an audit of the split property and immigration journeys and the points where buyers crossed between them.',
    methods: [
      { title: 'Enquiry logs', body: 'What people asked for when they first wrote in, and what they asked next.' },
      { title: 'Founder interviews', body: 'How a conversation about a flat turns into one about a visa.' },
      { title: 'Funnel audit', body: 'Both journeys on the old site, and every place a buyer had to jump between them.' },
    ],
    questionsLabel: 'What they need to know',
    questions: [Q.rajiv, Q.aisha],
    findings: [
      {
        insight: 'Nobody buys a flat in Dubai and researches the visa separately. It is one decision with two price tags.',
        response: 'One homepage, one Solutions menu and one list of six services.',
        decision: 'dec-1',
        ref: 1,
      },
      {
        insight: 'The referral vouches for a person, not a company.',
        response: 'A founder section with a portrait and the firm’s figures.',
        decision: 'dec-2',
        ref: 1,
      },
      {
        insight: 'For a firm this size, the network is the credential.',
        response: 'Partner logos and press on the homepage.',
        decision: 'dec-3',
        ref: 1,
      },
      {
        insight: 'Investors compare projects on desktop and enquire on WhatsApp.',
        response: 'A project grid with market buttons, and WhatsApp on every screen.',
        decision: 'dec-5',
        ref: 1,
      },
      {
        insight: 'Families research at night on a phone and forward links.',
        response: 'Layouts resolved at 390px first, so a shared page stands on its own.',
        decision: 'dec-6',
        ref: 1,
      },
    ],
    synthesis: ['Splitting them made the firm look like two small agencies, when buyers saw ', 'one move with two price tags', '. The site had to agree with the buyers.'],
    todo: ownerNotes('krypton-global-re', 'research'),
  },

  people: {
    statement: { ink: 'An investor and a family,', dim: 'through different doors.' },
    note: 'Two buyers who arrive separately and end up needing the same two things.',
    segments: ['Investors buying abroad', 'Families relocating'],
    personas: [
      {
        name: 'Rajiv, 46',
        role: 'Portfolio investor, Gurugram',
        about: 'Adding a Dubai asset to a property portfolio already spread across India. Yield first, lifestyle second, but the Golden Visa is what makes it worth the paperwork.',
        thinks: 'What does this actually return, and does it get me the visa?',
        does: 'Compares projects on desktop, enquires on WhatsApp.',
        feels: 'Confident about property, out of his depth on immigration law.',
        pain: 'Property pages never mention residence; residence pages never mention property.',
      },
      {
        name: 'Aisha, 38',
        role: 'Relocating with family',
        about: 'Moving the household out of a tightening market. Needs schooling, residence status and a home resolved as one plan, not three vendors.',
        thinks: 'Can one firm actually handle all of this, or will I be managing them?',
        does: 'Researches at night on a phone, forwards links to her husband.',
        feels: 'Risk-averse: this is the family’s whole position.',
        pain: 'Every agency claims “end to end” and then hands her to a partner.',
      },
    ],
  },

  blueprint: {
    statement: { ink: 'Two funnels joined', dim: 'at low fidelity first.' },
    deliverables: [
      { label: 'Funnel audit', sub: 'Property and residence' },
      { label: 'Site architecture', sub: 'Two lines, one menu' },
      { label: 'Conversion flow', sub: 'Five stages, three ways to enquire' },
      { label: 'Wireframes', sub: 'Eight key screens' },
      { label: 'Homepage versions', sub: 'Two, before the build' },
      { label: 'Design system', sub: 'In the Figma file' },
    ],
    rows: [
      { title: 'Project roadmap', count: 'Four phases, then the numbers to watch', caption: 'Ten weeks in all: what each phase did, and what it left behind.', open: true, node: <KgreRoadmapBoard /> },
      { title: 'Site architecture', count: 'Six groups, three endpoints', caption: 'Real Estate and Immigration sit side by side under one Solutions menu.', open: true, node: <KgreSiteMap /> },
      { title: 'Conversion flow', count: 'Five stages', caption: '“Property or residence” is a question on the way, not a fork in the road.', node: <KgreFlowBoard /> },
      { title: 'Concept and wireframes', count: 'Eight screens', caption: 'The crossover between the two service lines was resolved here, before anything was styled.', node: <KgreWireframeBoard /> },
      {
        title: 'Two versions before the build',
        count: 'Figma',
        caption: 'Working files, shown as they are: version one still carries placeholder copy.',
        images: [
          shot('figma-v1', 1076, 900, 'Version one of the Krypton Global homepage in the project’s Figma file, with placeholder copy', 'Version one'),
          shot('figma-v2', 1076, 900, 'Version two of the Krypton Global homepage in the project’s Figma file', 'Version two'),
        ],
      },
      {
        title: 'The system in the working file',
        count: 'Figma',
        caption: 'The component page from the project’s Figma file: the navy and gold with their shades, the type scale, three button families in every state, the logo, navigation, footer and cards.',
        image: {
          src: `${S}/figma-system.webp`,
          alt: 'The design system page of the Krypton Global Figma file: colours and shades, type scale, button states, logos, navigation, footer, cards and property icons',
          w: 2110,
          h: 1160,
        },
      },
    ],
    todo: ownerNotes('krypton-global-re', 'blueprint'),
  },

  decisions: {
    statement: { ink: 'Six decisions,', dim: 'each traced to the research.' },
    items: [
      {
        id: 'dec-1',
        tag: 'Architecture',
        title: 'Treat property and residence as one decision',
        call: 'One headline over three pillars, one Solutions menu holding Real Estate and Immigration, and one list of six services. The old site treated them as separate businesses; the buyer never did.',
        images: [{ ...D.home, label: 'The homepage: real estate, immigration and investment under one headline, on desktop and phone.' }, M.services],
        friction: Q.rajivPain,
        why: [
          { text: 'Nobody buys a flat in Dubai and researches the visa separately. It is one decision with two price tags.', ref: 1 },
          { text: 'Rajiv is confident about property and out of his depth on immigration. Seeing both together tells him somebody has done this before.' },
        ],
      },
      {
        id: 'dec-2',
        tag: 'Founder',
        title: 'Put a name and a face on the firm',
        call: 'Mona Jalota has a portrait and a full profile on the homepage, directly under the firm’s figures: 17+ years of experience, 200+ properties sold, 150+ clients.',
        images: [{ ...D.founder, label: 'The founder section, with the figures it stands behind.' }, M.founder],
        friction: Q.aisha,
        why: [
          { text: 'The firm’s business grows by referral, and a referral vouches for a person.', ref: 1 },
          { text: 'Aisha is trusting the firm with her family’s whole position. A named founder is somebody to hold to it.' },
        ],
      },
      {
        id: 'dec-3',
        tag: 'Trust',
        title: 'Treat the partner network as the credential',
        call: 'Knight Frank, Emaar, Colliers and Lendlease sit on the homepage and not in an About page, close to the press features the firm has collected.',
        images: [{ ...D.press, label: 'Press and media on desktop, the partner network on a phone.' }, M.partners],
        friction: Q.aishaPain,
        why: [
          { text: 'For a firm this size, the network is the credential.', ref: 1 },
          { text: 'A buyer who has never heard of the firm has heard of its partners.' },
        ],
      },
      {
        id: 'dec-4',
        tag: 'Projects',
        title: 'Four markets in one grid',
        call: 'UAE, India, UK and USA are four buttons above one grid of large project pictures, each with nothing but its name. No market gets its own site, and none is hidden in a menu.',
        images: [{ ...D.projects, label: 'Featured locations: four markets, one grid.' }, M.markets],
        friction: { who: 'From the funnel audit', text: 'Four markets that read as four disconnected desks.', plain: true },
        why: [
          { text: 'One grid makes the firm read as global, which is the reason to choose it over a local agent.' },
          { text: 'Rajiv compares projects on desktop. Large pictures and one filter let him do that without opening ten tabs.' },
        ],
      },
      {
        id: 'dec-5',
        tag: 'Enquiry',
        title: 'Keep a person one tap away',
        call: 'A “Schedule a Consultation” form closes the journey, and a WhatsApp button stays in the corner of every screen as a first-class route.',
        images: [{ ...D.contact, label: 'The consultation form, with WhatsApp always in the corner.' }, M.contact],
        friction: Q.rajiv,
        why: [
          { text: 'Rajiv compares on desktop and enquires on WhatsApp. The site should not make him switch habits to ask a question.', ref: 1 },
          { text: 'Return and visa together is a conversation, not a page. The design’s job is to start it.' },
        ],
      },
      {
        id: 'dec-6',
        tag: 'Mobile',
        title: 'Design for the forwarded link',
        call: 'Layouts were resolved at 390px first, so a page shared into a chat explains itself to someone who has never seen the homepage.',
        images: [{ ...M.home, label: 'The homepage, the markets and the project list on a phone.' }, M.markets, M.projects],
        friction: { who: 'From the enquiry logs', text: 'A shared project on a phone is how most of these buyers meet the firm.', plain: true },
        why: [
          { text: 'Aisha researches at night on a phone and forwards links to her husband. Each page has to work for the second reader too.', ref: 1 },
          { text: 'Most projects are seen alone, out of context, in a message thread.' },
        ],
      },
    ],
    todo: ownerNotes('krypton-global-re', 'decisions'),
  },

  screens: {
    statement: { ink: 'Every key page,', dim: 'on desktop and phone.' },
    groups: [
      { label: 'Desktop', images: [D.home, D.services, D.founder, D.projects, D.press, D.story, D.contact] },
      { label: 'Phone', images: [M.home, M.services, M.founder, M.partners, M.markets, M.projects, M.contact] },
    ],
  },

  style: {
    statement: { ink: 'Navy carries the authority,', dim: 'gold carries the premium.' },
    note: 'Nothing else is allowed to. An inscriptional capitals face sets the headlines; Hind Vadodara carries the interface and the body.',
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
      { hex: '#1D2C4B', name: 'Primary and actions' },
    ],
    type: [
      { face: 'caps', weight: 400, name: 'Allrounder Monument', use: 'Headlines, 44px (shown in Cinzel, its nearest open match)', px: 44, sample: 'YOUR TRUSTED PARTNER' },
      { face: 'hind', weight: 600, name: 'Hind Vadodara SemiBold', use: 'Interface, 18px', px: 18, sample: 'Schedule a Consultation' },
      { face: 'hind', weight: 400, name: 'Hind Vadodara Regular', use: 'Body, 15px', px: 15, sample: 'Unlock exclusive property investment opportunities worldwide.' },
    ],
    kit: <KgreKit />,
    kitNote: 'Rebuilt here from the shipped pages, in the firm’s own colours, with the firm’s own copy. The six services can be pressed.',
  },

  outcome: {
    statement: { ink: 'Live in production,', dim: 'built to start conversations.' },
    status: 'The site is live at kgre.co, with its solutions, featured projects, insights and enquiry routes in use.',
    link: { label: 'Visit kgre.co', href: 'https://kgre.co' },
    delivered: [
      { label: 'Website', sub: 'Full desktop UI' },
      { label: 'Mobile', sub: 'Every breakpoint' },
      { label: 'Projects', sub: 'Four markets' },
      { label: 'Immigration', sub: 'Programme pages' },
      { label: 'Founder', sub: 'Credibility system' },
      { label: 'Enquiry flow', sub: 'Form and WhatsApp' },
    ],
    carried: [
      { v: '26', l: 'countries, one front door' },
      { v: '4', l: 'property markets in one grid' },
      { v: '20+', l: 'press features made visible' },
      { v: '2', l: 'service lines joined into one' },
    ],
    tellsLabel: 'What it tells the firm',
    measures: [
      { metric: 'Visits that see both property and immigration', tells: 'Whether joining the two lines works the way buyers do.' },
      { metric: 'Consultation requests per visit', tells: 'Whether trust turns into a conversation.' },
      { metric: 'WhatsApp taps by page', tells: 'Which pages leave a question worth asking.' },
      { metric: 'Project views from shared links', tells: 'Whether a page holds up on its own in a chat.' },
    ],
    measuresNote: 'A plan, not a report: these are the numbers the design was built to move. None of them is claimed here.',
    todo: ownerNotes('krypton-global-re', 'outcome'),
  },

  sources: {
    items: [
      'The discovery research for the redesign: enquiry logs, founder interviews, and an audit of the old property and immigration funnels.',
      'Firm facts as Krypton Global publishes them at kgre.co: 17+ years of experience, 200+ properties sold, 150+ clients, its partner network and its founder’s profile.',
      'Homepage versions and the design system, from the project’s Figma file.',
    ],
    todo: ownerNotes('krypton-global-re', 'sources'),
  },
};
