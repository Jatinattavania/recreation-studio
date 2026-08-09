import { BrowserFrame } from '../../case-study/art/frames';
import {
  AsasArchitecture,
  AsasAudience,
  AsasDeviceStage,
  AsasFlow,
  AsasMobileRow,
  AsasResearch,
  AsasRoleDevices,
  AsasWireframes,
  HomeScreen,
  InsightsScreen,
  SolutionScreen,
  TrackRecordScreen,
} from '../../case-study/art/asas';
import {
  IconArticles,
  IconChart,
  IconDesktop,
  IconMail,
  IconMobile,
  IconShield,
} from '../../case-study/art/primitives';
import type { CaseStudy } from '../../types/caseStudy';

export const asasCapital: CaseStudy = {
  slug: 'asas-capital',
  studio: 'RECREATION',
  label: 'ASAS Capital Case study',
  role: 'UI & Web Design',
  site: 'recreationstudio.in',
  /* From the live site: its tan section accent, deepened for small text. */
  accent: '#D6B896',
  accentInk: '#A07A45',
  slides: [
    {
      kind: 'hero',
      titleLines: ['ASAS', 'Capital'],
      tagline: 'Building Wealth. Preserving Legacy. — Dubai, UAE',
      chips: ['Web Design', 'Finance', 'Investment Advisory', 'DFSA · CMA · SEBI', 'Premium Brand'],
      meta: [
        { k: 'Main Role', v: 'UI/UX Design Lead' },
        { k: 'Duration', v: '12 Weeks' },
        { k: 'Project Type', v: 'Client Website' },
      ],
      art: (
        <BrowserFrame url="asascapital.com">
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
        'Premium Brand Application',
        'Financial UX',
        'Trust Architecture',
        'Editorial Layout',
        'Responsive Design',
        'Content Architecture',
        'Motion Integration',
      ],
      about: [
        'ASAS Capital is a Dubai investment advisory regulated across the DFSA, CMA and SEBI, with sixteen years of track record and more than five hundred wealth owners and corporates on its books.',
        'The standing was real; the website did not carry it. The brief was to build a digital presence that signals institutional credibility in the first second, separates three very different mandates, and turns regulatory depth into something a visitor can actually see.',
      ],
      achieved: [
        'A dark, editorial site that reads as institutional from the first frame',
        'Three distinct mandates — Corporates, Family Office, Private Wealth',
        'Regulatory credibility (DFSA · CMA · SEBI) present on every page',
        'A track-record section naming real mandates and outcomes',
        'The exclusive Eton Solutions partnership given its own trust block',
        'A weekly newsletter architecture that earns the second visit',
        'Responsive across every breakpoint',
      ],
      responsibilities: [
        'Audited the old site against how HNW prospects actually evaluate a firm',
        'Split one undifferentiated services page into three mandate journeys',
        'Designed the homepage, all mandate pages, track record, leadership and resources',
        'Built the regulatory and partnership trust system',
        'Specified the video-backed hero and its motion behaviour',
        'Ran review cycles directly with the firm’s partners',
      ],
      info: [
        { k: 'Project Type:', v: 'Premium Website Design' },
        { k: 'Industry:', v: 'Finance & Investment Advisory' },
        { k: 'Client:', v: 'ASAS Capital Ltd.' },
        { k: 'Location:', v: 'Dubai, UAE' },
        { k: 'Status:', v: 'Live in production' },
      ],
      live: {
        label: 'See it running',
        note: 'The full experience, live and taking enquiries.',
        url: 'asascapital.com',
      },
      art: (
        <BrowserFrame url="asascapital.com/track-record">
          <TrackRecordScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'role',
      title: 'My Role',
      titlePos: 'tl',
      statement:
        'As UI/UX Design Lead I rebuilt this from discovery to production — turning sixteen years of regulated track record into a site that reads as institutional before a visitor has read a sentence.',
      highlights: ['discovery to production', 'reads as institutional'],
      bullets: [
        'Audited the old site against how wealth owners actually evaluate an advisor',
        'Separated one generic services page into three mandate-specific journeys',
        'Designed the homepage, mandate pages, track record, leadership and resources',
        'Built the regulatory trust system so DFSA · CMA · SEBI is never more than a scroll away',
        'Specified the video hero and its motion behaviour with the build team',
        'Designed the newsletter architecture that converts a first visit into a second one',
      ],
      art: <AsasRoleDevices />,
    },

    { kind: 'art', tone: 'dark', art: <AsasDeviceStage /> },

    {
      kind: 'quote',
      tone: 'dark',
      title: 'Key Research Insights',
      titlePos: 'bc',
      quote:
        'Wealth owners do not convert on a first visit and never fill in a form to “learn more”. They arrive by referral, verify the regulator, look for named outcomes, and leave. The job of the site is not to close — it is to survive the verification, and to earn the second visit.',
      art: <AsasResearch />,
    },

    {
      kind: 'audience',
      tone: 'dark',
      title: 'Target Audience',
      titlePos: 'bl',
      left: 'Corporates raising capital',
      center: 'Three mandates, one front door',
      right: 'Families preserving it',
      art: <AsasAudience />,
    },

    {
      kind: 'personas',
      title: 'Personas & Empathy Maps',
      titlePos: 'bl',
      note:
        'Partner interviews and referral-path analysis produced two visitors who need opposite things from the same homepage.',
      personas: [
        {
          name: 'Khalid, 54',
          role: 'Second-generation family principal',
          about:
            'Consolidating four banking relationships and preparing a succession structure before his children take positions on the board.',
          thinks: '“Can they hold a mandate this complex without me managing them?”',
          does: 'Checks the regulator register before he checks the website.',
          feels: 'Protective — of the assets and of the family’s privacy.',
          pain: 'Advisory sites all say the same three things and prove none of them.',
        },
        {
          name: 'Reem, 41',
          role: 'CFO, mid-market group',
          about:
            'Running a raise and shortlisting advisors. Needs evidence of comparable deals in her sector before she takes a meeting.',
          thinks: '“Have they actually closed something my size, in my market?”',
          does: 'Shortlists three firms in an afternoon, on desktop.',
          feels: 'Time-poor and sceptical of unnamed “case studies”.',
          pain: 'No deal sizes, no sectors, no outcomes — just adjectives.',
        },
      ],
    },

    { kind: 'art', title: 'Site Architecture', titlePos: 'bl', art: <AsasArchitecture /> },
    { kind: 'art', title: 'Conversion Flow', titlePos: 'bl', art: <AsasFlow /> },

    {
      kind: 'art',
      title: 'Concept & Wireframes',
      titlePos: 'tl',
      sub: 'Three mandate journeys resolved at low fidelity before any of them was styled.',
      art: <AsasWireframes />,
    },

    {
      kind: 'system',
      title: 'Style & System',
      titlePos: 'bl',
      note: 'One tan, one navy, one warm ground — restraint is the whole brand argument.',
      ramp: [
        { hex: '#0d1923', step: '900' },
        { hex: '#1d2c38', step: '800' },
        { hex: '#33414d', step: '700' },
        { hex: '#4a5560', step: '600' },
        { hex: '#6d7780', step: '500' },
        { hex: '#8f979e', step: '400' },
        { hex: '#b4babf', step: '300' },
        { hex: '#e7e1d9', step: '200' },
        { hex: '#faf7f3', step: '100' },
        { hex: '#ffffff', step: '50' },
      ],
      semantic: [
        { hex: '#D6B896', name: 'Signature tan' },
        { hex: '#A07A45', name: 'Tan, deepened' },
        { hex: '#FAF7F3', name: 'Warm ground' },
        { hex: '#0D1923', name: 'Primary / CTA' },
      ],
      type: [
        { name: 'Playfair Display · headlines', size: '44px' },
        { name: 'General Sans · UI', size: '18px' },
        { name: 'General Sans · body', size: '15px' },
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
          label: 'Homepage — institutional in the first frame',
          art: (
            <BrowserFrame url="asascapital.com">
              <HomeScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Mandate page — one audience, no cross-talk',
          art: (
            <BrowserFrame url="asascapital.com/solutions/family-office">
              <SolutionScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'panels',
      title: 'Proof & Authority',
      titlePos: 'bc',
      panels: [
        {
          label: 'Track record — named mandates, named outcomes',
          art: (
            <BrowserFrame url="asascapital.com/track-record">
              <TrackRecordScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Resources — the weekly note that earns the second visit',
          art: (
            <BrowserFrame url="asascapital.com/resources">
              <InsightsScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'art',
      title: 'Mobile UI Snaps',
      titlePos: 'br',
      art: <AsasMobileRow />,
      note: 'Referrals arrive as a link in a message — the first look at this firm is almost always a phone.',
    },

    {
      kind: 'bento',
      title: 'Integrated Features',
      titlePos: 'br',
      cards: [
        {
          eye: 'Information Architecture',
          title: 'Three mandates that never collide',
          desc: 'Corporates, Family Office and Private Wealth each get their own journey, language and proof set. After the homepage, a corporate visitor and a family principal never share a page again.',
          wide: true,
        },
        {
          eye: 'Trust Architecture',
          title: 'Regulated in three jurisdictions, said out loud',
          desc: 'DFSA, CMA and SEBI sit in the hero strip and repeat in the footer of every mandate page — the first thing a serious prospect verifies.',
        },
        {
          eye: 'Evidence',
          title: 'A track record with numbers on it',
          desc: 'Real mandates with sizes, sectors and outcomes — USD 25M raises, IPO exits, cross-border M&A — instead of the unnamed case studies every competitor runs.',
        },
        {
          eye: 'Partnership',
          title: 'Eton Solutions, given its own block',
          desc: 'The exclusive GCC partnership with the family-office platform used by the world’s largest single-family offices is a credibility asset, so it was designed as one rather than buried in a paragraph.',
          wide: true,
        },
        {
          eye: 'Editorial Motion',
          title: 'A hero that moves, quietly',
          desc: 'A slow video field behind a serif headline — presence without the stock-photo handshake every advisory site defaults to.',
        },
        {
          eye: 'Return Visits',
          title: 'The weekly note is the conversion',
          desc: 'Nobody signs a mandate on a first visit. The newsletter architecture exists so the second visit happens at all.',
        },
        {
          eye: 'Responsive Design',
          title: 'Referrals arrive on a phone',
          desc: 'A banker forwards a link in a message; the first impression is a 390px screen, so that is where the layouts were resolved first.',
        },
      ],
    },

    {
      kind: 'stats',
      title: 'Outcomes',
      titlePos: 'bl',
      stats: [
        { val: '3', lbl: 'Regulators surfaced site-wide' },
        { val: '16', lbl: 'Years of track record made visible' },
        { val: '500+', lbl: 'Wealth owners represented' },
        { val: '3', lbl: 'Mandates separated cleanly' },
      ],
    },

    {
      kind: 'deliveries',
      title: 'Final Deliveries',
      titlePos: 'bl',
      items: [
        { label: 'Website', sub: 'Full desktop UI', art: <IconDesktop /> },
        { label: 'Mobile', sub: 'Every breakpoint', art: <IconMobile /> },
        { label: 'Mandates', sub: '3 journeys', art: <IconChart /> },
        { label: 'Trust System', sub: 'DFSA · CMA · SEBI', art: <IconShield /> },
        { label: 'Resources', sub: 'Blog + newsletter', art: <IconArticles /> },
        { label: 'Newsletter', sub: 'Weekly issue', art: <IconMail /> },
      ],
    },

    {
      kind: 'thankYou',
      title: 'Thank You',
      titlePos: 'center',
      metas: [
        'ASAS Capital Ltd. · Dubai, UAE · Regulated by DFSA · CMA · SEBI',
        'Web Design · Finance · Investment Advisory · ReCreation Studio',
      ],
      links: [
        { label: 'View Live Website →', href: 'https://asascapital.com', variant: 'primary' },
        { label: 'Start a Similar Project', href: '/contact', variant: 'ghost' },
      ],
    },
  ],
};
