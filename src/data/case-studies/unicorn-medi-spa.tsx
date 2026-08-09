import { BrowserFrame } from '../../case-study/art/frames';
import {
  IconArticles,
  IconCalculator,
  IconCard,
  IconDesktop,
  IconMobile,
  IconTeam,
} from '../../case-study/art/primitives';
import {
  BlogScreen,
  CalculatorScreen,
  FinancingScreen,
  HomeScreen,
  ServiceScreen,
  TeamScreen,
  UnicornArchitecture,
  UnicornAudience,
  UnicornDeviceStage,
  UnicornFlow,
  UnicornMobileRow,
  UnicornResearch,
  UnicornRoleDevices,
  UnicornWireframes,
} from '../../case-study/art/unicorn';
import type { CaseStudy } from '../../types/caseStudy';

export const unicornMediSpa: CaseStudy = {
  slug: 'unicorn-medi-spa',
  studio: 'RECREATION',
  label: 'Unicorn Medi Spa Case study',
  role: 'UI & Web Design',
  site: 'recreationstudio.in',
  /* Both taken from the live site's stylesheet — #EA8BBA is its brand pink. */
  accent: '#EA8BBA',
  accentInk: '#B4557F',
  slides: [
    {
      kind: 'hero',
      titleLines: ['Unicorn', 'Medi Spa'],
      tagline: 'Medical Weight Loss & Aesthetic Wellness — Las Vegas, Nevada',
      chips: ['UI Design', 'Web Design', 'Healthcare UX', 'Conversion CRO', 'Responsive'],
      meta: [
        { k: 'Main Role', v: 'UI/UX Design Lead' },
        { k: 'Duration', v: '14 Weeks' },
        { k: 'Project Type', v: 'Client Website' },
      ],
      art: (
        <BrowserFrame url="unicornmedispa.com">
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
        'UX Architecture',
        'Responsive Design',
        'Conversion Design',
        'Healthcare UX',
        'Brand Application',
        'Design Systems',
        'Mobile-First',
      ],
      about: [
        'Unicorn Medical Weight Loss & Medi Spa has served Las Vegas since 1993 — a 4.8★ Google rating, eight board-certified providers, and more than twenty services across medical weight loss and aesthetics.',
        'None of that credibility reached the screen. The brief was a complete redesign: turn first-time visitors into booked consultations, make a sprawling service catalogue navigable, and establish trust before a patient ever picks up the phone.',
      ],
      achieved: [
        'Full value proposition readable in under five seconds',
        '20+ services structured into three clear categories',
        'Trust signals above the fold on every key page',
        'Interactive Weight Loss Calculator personalises the journey',
        'Buy Now, Pay Later page removes the top booking barrier',
        'Responsive across every breakpoint',
        '50+ health articles built for organic authority',
      ],
      responsibilities: [
        'Led the UX audit of the existing site end to end',
        'Rebuilt the information architecture across 20+ services',
        'Designed every page, from homepage to financing to blog',
        'Built the Weight Loss Calculator interaction model',
        'Owned the mobile-first responsive system',
        'Handed off production-ready assets for implementation',
      ],
      info: [
        { k: 'Project Type:', v: 'Full Website UI Design' },
        { k: 'Industry:', v: 'Medical Weight Loss & Aesthetics' },
        { k: 'Client:', v: 'Unicorn Medical Weight Loss & Medi Spa' },
        { k: 'Location:', v: 'Las Vegas, Nevada' },
        { k: 'Status:', v: 'Live in production' },
      ],
      live: {
        label: 'See it running',
        note: 'The full experience, live and taking bookings.',
        url: 'unicornmedispa.com',
      },
      art: (
        <BrowserFrame url="unicornmedispa.com/weight-loss-calculator">
          <CalculatorScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'role',
      title: 'My Role',
      titlePos: 'tl',
      statement:
        'As UI/UX Design Lead I took this from discovery to a live production site — translating thirty years of clinical credibility into an interface that modern patients trust, understand, and act on.',
      highlights: ['discovery to a live production site', 'trust, understand, and act on'],
      bullets: [
        'Audited the existing site and mapped every drop-off in the booking path',
        'Rebuilt the IA so any of 20+ treatments is two clicks from any page',
        'Designed the homepage, all service pages, team profiles, blog, and financing',
        'Specified the Weight Loss Calculator — inputs, projection model, and hand-off to booking',
        'Built the responsive system mobile-first, where 65%+ of the traffic lives',
        'Ran every client review cycle directly with the clinic team',
      ],
      art: <UnicornRoleDevices />,
    },

    {
      kind: 'art',
      tone: 'dark',
      art: <UnicornDeviceStage />,
    },

    {
      kind: 'quote',
      tone: 'dark',
      title: 'Key Research Insights',
      titlePos: 'bc',
      quote:
        'Healthcare visitors decide whether to trust a clinic within six seconds — before reading a single line of body copy. Credentials convince faster than marketing copy, cost anxiety ends more sessions than any design flaw, and a catalogue of twenty services reads as decision paralysis, not choice.',
      art: <UnicornResearch />,
    },

    {
      kind: 'audience',
      tone: 'dark',
      title: 'Target Audience',
      titlePos: 'bl',
      left: 'Weight-loss patients (35–60)',
      center: 'Two audiences, one homepage',
      right: 'Aesthetics clients (25–45)',
      art: <UnicornAudience />,
    },

    {
      kind: 'personas',
      title: 'Personas & Empathy Maps',
      titlePos: 'bl',
      note:
        'Patient interviews, competitor audits, and analytics from the old site were synthesised into two personas that had to share one front door.',
      personas: [
        {
          name: 'Denise, 48',
          role: 'Medical weight loss patient',
          about:
            'Has tried commercial diet programmes twice and stopped. Wants to know this is medically different — and supervised by an actual physician.',
          thinks: '“Will this work for me, or is it another diet?”',
          does: 'Researches for weeks before contacting anyone.',
          feels: 'Sceptical, and quietly embarrassed to ask about cost.',
          pain: 'No pricing anywhere — has to call to find out if she can afford to begin.',
        },
        {
          name: 'Marcus, 31',
          role: 'First-time aesthetics client',
          about:
            'Booking his first injectable treatment. Comparing three Las Vegas clinics on his phone and cannot tell the medical ones from the spas.',
          thinks: '“Who is actually holding the needle, and what are they qualified in?”',
          does: 'Compares providers on mobile, late at night.',
          feels: 'Nervous about a bad result more than about price.',
          pain: 'Twenty treatment names with no explanation of which one he needs.',
        },
      ],
    },

    {
      kind: 'art',
      title: 'Site Architecture',
      titlePos: 'bl',
      art: <UnicornArchitecture />,
    },

    {
      kind: 'art',
      title: 'Conversion Flow',
      titlePos: 'bl',
      art: <UnicornFlow />,
    },

    {
      kind: 'art',
      title: 'Concept & Wireframes',
      titlePos: 'tl',
      sub: 'Every plausible path was played out at low fidelity before a single pixel was styled.',
      art: <UnicornWireframes />,
    },

    {
      kind: 'system',
      title: 'Style & System',
      titlePos: 'bl',
      note: 'One pink, one neutral ramp, two grounds — reused across every page and component.',
      ramp: [
        { hex: '#1a1a1a', step: '900' },
        { hex: '#333333', step: '800' },
        { hex: '#505050', step: '700' },
        { hex: '#6b6b6b', step: '600' },
        { hex: '#8a8a8a', step: '500' },
        { hex: '#a8a8a8', step: '400' },
        { hex: '#c6c6c6', step: '300' },
        { hex: '#ececec', step: '200' },
        { hex: '#f5f1e8', step: '100' },
        { hex: '#fafafa', step: '50' },
      ],
      semantic: [
        { hex: '#EA8BBA', name: 'Brand pink' },
        { hex: '#B4557F', name: 'Pink, deepened' },
        { hex: '#F5F1E8', name: 'Cream ground' },
        { hex: '#1A1A1A', name: 'Primary / CTA' },
      ],
      type: [
        { name: 'Playfair Display · headlines', size: '44px' },
        { name: 'Poppins SemiBold · UI', size: '18px' },
        { name: 'Poppins Regular · body', size: '15px' },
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
          label: 'Homepage — the whole proposition in five seconds',
          art: (
            <BrowserFrame url="unicornmedispa.com">
              <HomeScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Treatment page — price, provider and proof in one rail',
          art: (
            <BrowserFrame url="unicornmedispa.com/compounded-glp-1-injections">
              <ServiceScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'panels',
      title: 'Conversion Surfaces',
      titlePos: 'bc',
      panels: [
        {
          label: 'Weight Loss Calculator — passive browsing becomes a personal timeline',
          art: (
            <BrowserFrame url="unicornmedispa.com/weight-loss-calculator">
              <CalculatorScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Financing — the cost question answered before it ends the session',
          art: (
            <BrowserFrame url="unicornmedispa.com/financing">
              <FinancingScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'panels',
      title: 'Trust & Authority',
      titlePos: 'bc',
      panels: [
        {
          label: 'Our Team — eight providers, credentials stated up front',
          art: (
            <BrowserFrame url="unicornmedispa.com/our-team">
              <TeamScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Health library — 50+ articles carrying the organic search load',
          art: (
            <BrowserFrame url="unicornmedispa.com/blog">
              <BlogScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'art',
      title: 'Mobile UI Snaps',
      titlePos: 'br',
      art: <UnicornMobileRow />,
      note: 'Designed mobile-first — more than 65% of the clinic’s traffic arrives on a phone.',
    },

    {
      kind: 'bento',
      title: 'Integrated Features',
      titlePos: 'br',
      cards: [
        {
          eye: 'Information Architecture',
          title: '20+ services, zero confusion',
          desc: 'Three mega-menu categories — Weight Loss, Aesthetics, Products — each with clear sub-groupings. Any treatment is reachable in under two clicks from any page. No dead ends, no hunting.',
          wide: true,
        },
        {
          eye: 'Trust Engineering',
          title: '4.8★ above the fold, everywhere',
          desc: 'Google rating, provider credentials and the since-1993 history sit above the fold on every key page — trust is established before the first line of copy is read.',
        },
        {
          eye: 'Personalisation',
          title: 'Weight Loss Calculator',
          desc: 'Current weight and goal weight produce a projected timeline on the spot, turning passive browsing into an emotionally engaged, personal decision.',
        },
        {
          eye: 'Conversion',
          title: 'Financing removes the biggest barrier',
          desc: 'A dedicated Buy Now, Pay Later page with an integrated PatientFi calculator answers the number-one reason visitors do not book. Apply in minutes, use the funds the same day.',
          wide: true,
        },
        {
          eye: 'Human Connection',
          title: 'Eight full provider profiles',
          desc: 'Names, qualifications and specialisms — the fastest trust signal a clinic has, given a page rather than a footnote.',
        },
        {
          eye: 'Responsive Design',
          title: 'Mobile-first by traffic, not by fashion',
          desc: 'Every layout was resolved at 390px before it was resolved at 1440px, because that is where two thirds of the patients are.',
        },
        {
          eye: 'Search Authority',
          title: 'A health library, not a blog',
          desc: 'Fifty-plus articles structured around the questions patients actually search, carrying organic traffic into the treatment pages.',
        },
      ],
    },

    {
      kind: 'stats',
      title: 'Outcomes',
      titlePos: 'bl',
      stats: [
        { val: '4.8★', lbl: 'Google Rating carried into the design' },
        { val: '30+', lbl: 'Years of practice digitised' },
        { val: '20+', lbl: 'Services organised into 3 paths' },
        { val: '100%', lbl: 'Responsive across breakpoints' },
      ],
    },

    {
      kind: 'deliveries',
      title: 'Final Deliveries',
      titlePos: 'bl',
      items: [
        { label: 'Website', sub: 'Full desktop UI', art: <IconDesktop /> },
        { label: 'Mobile', sub: 'Every breakpoint', art: <IconMobile /> },
        { label: 'Calculator', sub: 'Interactive tool', art: <IconCalculator /> },
        { label: 'Financing', sub: 'BNPL flow', art: <IconCard /> },
        { label: 'Team Profiles', sub: '8 providers', art: <IconTeam /> },
        { label: 'Health Library', sub: '50+ articles', art: <IconArticles /> },
      ],
    },

    {
      kind: 'thankYou',
      title: 'Thank You',
      titlePos: 'center',
      metas: [
        'Unicorn Medical Weight Loss & Medi Spa · Las Vegas, Nevada',
        'UI Design · Web Design · Healthcare · ReCreation Studio',
      ],
      links: [
        { label: 'View Live Website →', href: 'https://unicornmedispa.com', variant: 'primary' },
        { label: 'Start a Similar Project', href: '/contact', variant: 'ghost' },
      ],
    },
  ],
};
