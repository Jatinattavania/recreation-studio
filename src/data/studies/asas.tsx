import { AsasFlowBoard, AsasRoadmapBoard, AsasSiteMap, AsasWireframeBoard } from '../../case-study/art/asas';
import { AsasKit } from '../../case-study/art/kits';
import type { Study, StudyImage } from '../../types/study';
import { ownerNotes } from './ownerNotes';

/**
 * ASAS Capital, in the v5 case-study format.
 *
 * Facts come from the studio's original ASAS case study (the slide deck,
 * archived in `archive/v4-unused/src/data/case-studies/asas-capital.tsx`), the
 * planning diagrams, and the live site, read on 2026-12-22. Where the two
 * disagree the live site wins and the difference is a `todo`, which the dev
 * server shows and the build compiles out.
 */
const S = 'work/case-studies/asas-capital';

const shot = (name: string, w: number, h: number, alt: string, label?: string): StudyImage => ({
  src: `${S}/${name}.webp`,
  w,
  h,
  alt,
  label,
});

const D = {
  hero: shot('s-hero', 1600, 980, 'The ASAS Capital homepage: “Building Wealth, Preserving Legacy” over a film of the Dubai skyline, with “Regulated by the DFSA” under the logo', 'Homepage'),
  plates: shot('s-plates', 1600, 950, 'Two tall plates from the homepage: 300+ HNIs and wealth owners over the Dubai Frame, and established in 2009 over the city skyline', 'The numbers'),
  mandates: shot('s-mandates', 1600, 710, 'Three photographic cards on the homepage: Corporates, Family Office and Private Wealth', 'Three mandates'),
  insights: shot('s-insights', 1600, 1100, 'The Eton Solutions partnership banner above The Asas Take, with Blogs and Newsletter tabs and dated articles', 'Partnership and insights'),
};

const M = {
  hero: shot('sm-hero', 560, 1200, 'The ASAS Capital homepage on a phone', 'Homepage'),
  mandates: shot('sm-solutions', 560, 1400, 'Family Office, Private Wealth and the Eton Solutions partnership on a phone', 'Mandates and partnership'),
  insights: shot('sm-insights', 560, 1400, 'The Asas Take on a phone, with its articles', 'Insights'),
};

const Q = {
  khalid: { who: 'Khalid, family principal', text: 'Can they hold a mandate this complex without me managing them?' },
  reem: { who: 'Reem, mid-market CFO', text: 'Have they actually closed something my size, in my market?' },
  khalidPain: { who: 'Khalid’s pain point', text: 'Advisory sites all say the same three things and prove none of them.', plain: true },
  reemPain: { who: 'Reem’s pain point', text: 'No deal sizes, no sectors, no outcomes, just adjectives.', plain: true },
};

export const asasStudy: Study = {
  slug: 'asas-capital',
  accent: '#D6B896',
  accentInk: '#A07A45',

  cover: {
    meta: ['Client website', 'Investment advisory', 'Dubai, UAE', '12 weeks'],
    statement: { ink: 'Sixteen years of regulated standing,', dim: 'visible in one second.' },
    lead: 'ASAS Capital is a Dubai investment advisory, established in 2009 and regulated by the DFSA, the CMA and SEBI. The standing was real; the website did not carry it. We designed a site that reads as institutional from the first frame, gives three very different clients a door each, and puts the proof where a careful visitor goes looking for it.',
    summary:
      'The brief: signal institutional credibility in the first second, separate three mandates, and turn regulatory depth into something a visitor can actually see.',
    role: {
      title: 'Our role',
      body: 'UI/UX design lead, from discovery to production: the audit, the information architecture, the homepage, the mandate pages, leadership and resources, the trust system, and the video hero with its motion. Review cycles ran directly with the firm’s partners.',
    },
    screen: D.mandates,
    phone: M.hero,
    facts: [
      { v: '2009', l: 'Established' },
      { v: '3', l: 'Regulators' },
      { v: '300+', l: 'HNIs and wealth owners' },
    ],
  },

  problem: {
    statement: { ink: 'The standing was real.', dim: 'The website did not carry it.' },
    intro: 'We audited the old site against the way wealth owners actually evaluate an advisor. Four things stood between a good referral and a first meeting.',
    points: [
      {
        title: 'The proof was off the screen',
        body: 'Three regulators and sixteen years of track record, and a visitor had to go looking for any of it. This audience decides whether a firm is serious before it reads a sentence.',
        quote: Q.khalid,
      },
      {
        title: 'Three clients, one services page',
        body: 'A company raising capital, a family planning a succession and a private investor share a firm and nothing else. The old site met all three with one undifferentiated services page.',
      },
      {
        title: 'Adjectives where evidence should be',
        body: 'Every advisory site sounds the same. Someone shortlisting three firms in an afternoon needs something to check, not something to admire.',
        quote: Q.reem,
      },
      {
        title: 'Nobody signs on a first visit',
        body: 'Wealth owners arrive by referral, verify the regulator, look for named outcomes, and leave. A site that only offers a contact form has nothing for that visit.',
      },
    ],
    numbers: [
      { v: '16', l: 'years of track record' },
      { v: '3', l: 'regulators: DFSA, CMA, SEBI' },
      { v: '300+', l: 'HNIs and wealth owners' },
      { v: '3', l: 'mandates under one name' },
    ],
  },

  answers: {
    statement: { ink: 'Five moves,', dim: 'built to survive the verification.' },
    intro: 'The site is not there to close. It is there to pass inspection by a careful visitor, and to give that visitor a reason to come back.',
    items: [
      {
        title: 'Institutional from the first frame',
        body: 'A slow film of the Dubai skyline sits behind a serif headline, with the DFSA licence line set under the logo. No stock handshake and no sales copy.',
        answers: 'Can they hold a mandate this complex?',
        decision: 'dec-1',
        image: D.hero,
      },
      {
        title: 'A door for each mandate',
        body: 'Corporates, Family Office and Private Wealth each get their own page, language and proof. One choice on the homepage sends each visitor to the right one.',
        fixes: 'one services page for three different clients',
        decision: 'dec-2',
        image: D.mandates,
      },
      {
        title: 'The numbers, set as plates',
        body: 'Over a decade of institutional advisory, told in three tall plates that step down the page: 300+ HNIs and wealth owners, established 2009, three global regulators.',
        fixes: 'claims with nothing behind them',
        decision: 'dec-3',
        image: D.plates,
      },
      {
        title: 'A reason to come back',
        body: 'The Asas Take holds the firm’s articles and its weekly newsletter, directly under the Eton Solutions partnership. It is the step offered to someone who is not ready to call.',
        fixes: 'a first visit that leads nowhere',
        decision: 'dec-4',
        image: D.insights,
      },
      {
        title: 'Ready for the forwarded link',
        body: 'Referrals arrive as a link in a message, so the first look at the firm is almost always a phone. Every layout was resolved at 390px first.',
        fixes: 'a first impression made on the wrong screen',
        decision: 'dec-5',
        image: M.hero,
      },
    ],
    glance: [
      { k: 'Client', v: 'ASAS Capital Ltd.' },
      { k: 'Location', v: 'Dubai, UAE' },
      { k: 'Industry', v: 'Finance and investment advisory' },
      { k: 'Regulated by', v: 'DFSA, CMA, SEBI' },
      { k: 'Role', v: 'UI/UX design lead' },
      { k: 'Duration', v: '12 weeks' },
      { k: 'Type', v: 'Client website' },
      { k: 'Status', v: 'Live in production' },
      { k: 'Tools', v: 'Figma' },
      { k: 'Skills', v: 'UI design, financial UX, trust architecture, editorial layout, motion, responsive' },
      { k: 'Delivered', v: 'Website, mobile, three mandate journeys, trust system, resources, newsletter' },
    ],
  },

  research: {
    statement: { ink: 'How wealth owners', dim: 'really choose an advisor.' },
    intro: 'Partner interviews and referral-path analysis came first, alongside an audit of the old site against the way high-net-worth prospects evaluate a firm.',
    methods: [
      { title: 'Partner interviews', body: 'What prospects ask the firm’s partners before they agree to a meeting.' },
      { title: 'Referral-path analysis', body: 'How an introduction becomes a visit, and what the visitor checks first.' },
      { title: 'Site audit', body: 'The old site, read as a wealth owner reads it: regulator, people, outcomes.' },
    ],
    questionsLabel: 'What they need to know',
    questions: [Q.khalid, Q.reem],
    findings: [
      {
        insight: 'Wealth owners arrive by referral and verify the regulator first.',
        response: 'The DFSA line under the logo on every page, and all three regulators among the headline numbers.',
        decision: 'dec-1',
        ref: 1,
      },
      {
        insight: 'A corporate and a family principal need opposite things from the same homepage.',
        response: 'Three mandate pages that share nothing after the homepage.',
        decision: 'dec-2',
        ref: 1,
      },
      {
        insight: 'They look for named outcomes, and leave when they find adjectives.',
        response: 'The firm’s figures set as full plates, and the leadership named on the About page.',
        decision: 'dec-3',
        ref: 1,
      },
      {
        insight: 'They never fill in a form to “learn more”, and do not convert on a first visit.',
        response: 'A weekly newsletter as the first step, ahead of the consultation form.',
        decision: 'dec-4',
        ref: 1,
      },
      {
        insight: 'Referrals arrive as a link in a message.',
        response: 'Every layout resolved at 390px before 1440px.',
        decision: 'dec-5',
        ref: 1,
      },
    ],
    synthesis: ['The job of the site is not to close. It is to ', 'survive the verification', ', and to earn the second visit.'],
    todo: ownerNotes('asas-capital', 'research'),
  },

  people: {
    statement: { ink: 'Raising capital,', dim: 'or preserving it.' },
    note: 'Two visitors who need opposite things from the same homepage.',
    segments: ['Corporates raising capital', 'Families preserving it'],
    personas: [
      {
        name: 'Khalid, 54',
        role: 'Second-generation family principal',
        about: 'Consolidating four banking relationships and preparing a succession structure before his children take positions on the board.',
        thinks: 'Can they hold a mandate this complex without me managing them?',
        does: 'Checks the regulator’s register before he checks the website.',
        feels: 'Protective of the assets, and of the family’s privacy.',
        pain: 'Advisory sites all say the same three things and prove none of them.',
      },
      {
        name: 'Reem, 41',
        role: 'CFO, mid-market group',
        about: 'Running a raise and shortlisting advisors. Needs evidence of comparable deals in her sector before she takes a meeting.',
        thinks: 'Have they actually closed something my size, in my market?',
        does: 'Shortlists three firms in an afternoon, on desktop.',
        feels: 'Time-poor, and sceptical of unnamed “case studies”.',
        pain: 'No deal sizes, no sectors, no outcomes, just adjectives.',
      },
    ],
  },

  blueprint: {
    statement: { ink: 'Three journeys mapped', dim: 'before any of them was styled.' },
    deliverables: [
      { label: 'Site audit', sub: 'Read as a wealth owner reads it' },
      { label: 'Site architecture', sub: 'Three mandates, kept apart' },
      { label: 'Conversion flow', sub: 'Built to be left and re-entered' },
      { label: 'Wireframes', sub: 'Eight key screens' },
      { label: 'Trust system', sub: 'DFSA, CMA, SEBI' },
      { label: 'Motion', sub: 'The video hero' },
    ],
    rows: [
      { title: 'Project roadmap', count: 'Four phases, then the numbers to watch', caption: 'Twelve weeks in all: what each phase did, and what it left behind.', open: true, node: <AsasRoadmapBoard /> },
      {
        title: 'Site architecture',
        count: 'Six groups, three endpoints',
        caption: 'Corporates, Family Office and Private Wealth each hold their own services, language and proof.',
        open: true,
        node: <AsasSiteMap />,
      },
      { title: 'Conversion flow', count: 'Five stages', caption: 'Subscribing and waiting is a good outcome here, not a lost visitor.', node: <AsasFlowBoard /> },
      { title: 'Concept and wireframes', count: 'Eight screens', caption: 'The three mandate journeys were resolved at low fidelity first.', node: <AsasWireframeBoard /> },
    ],
    todo: ownerNotes('asas-capital', 'blueprint'),
  },

  decisions: {
    statement: { ink: 'Five decisions,', dim: 'each traced to the research.' },
    items: [
      {
        id: 'dec-1',
        tag: 'Trust',
        title: 'Look institutional before saying anything',
        call: 'The hero is a slow film of the Dubai skyline behind a serif headline. “Regulated by the DFSA” is set into the logo itself, so the first thing a serious prospect verifies travels with every page.',
        images: [{ ...D.hero, label: 'The homepage: the licence line under the logo, a quiet film and one headline.' }],
        friction: Q.khalid,
        why: [
          { text: 'Khalid checks the regulator’s register before the website. The licence line tells him he is in the right place.' },
          { text: 'Wealth owners arrive by referral and verify the regulator first.', ref: 1 },
        ],
      },
      {
        id: 'dec-2',
        tag: 'Architecture',
        title: 'Give each mandate its own door',
        call: 'One services page became three journeys: Corporates, Family Office and Private Wealth, each with its own language and proof. Three full-height photographs on the homepage make the choice.',
        images: [{ ...D.mandates, label: 'Three doors on the homepage, and the same choice on a phone.' }, M.mandates],
        friction: { who: 'From the audit of the old site', text: 'One undifferentiated services page for three clients who share a firm and nothing else.', plain: true },
        why: [
          { text: 'A company raising capital and a family preserving it need opposite things from the same homepage.', ref: 1 },
          { text: 'After the homepage, a corporate visitor and a family principal never share a page again, so neither reads copy meant for the other.' },
        ],
      },
      {
        id: 'dec-3',
        tag: 'Evidence',
        title: 'Set the proof as plates, not a statistics band',
        call: 'The firm’s three figures are tall photographic plates that step down the page, one at a time: 300+ HNIs and wealth owners, established 2009, three global regulators.',
        images: [{ ...D.plates, label: 'Two of the three plates. Each arrives on its own, so each one is read.' }],
        friction: Q.reemPain,
        why: [
          { text: 'A referral arrives already interested. What it needs first is verification.', ref: 1 },
          { text: 'Four small numbers in a row are skipped as decoration. One number on a plate is read as a statement.' },
        ],
      },
      {
        id: 'dec-4',
        tag: 'Return visits',
        title: 'Make the newsletter the first conversion',
        call: 'The Asas Take gives articles and the weekly newsletter equal weight, and sits directly under the exclusive Eton Solutions partnership: the evidence first, then a way to stay close to it.',
        images: [{ ...D.insights, label: 'The Eton Solutions partnership, then the firm’s own thinking under it.' }, M.insights],
        friction: Q.khalidPain,
        why: [
          { text: 'High-net-worth visitors do not fill in forms on a first visit, so the site offers something smaller.', ref: 1 },
          { text: 'An exclusive partnership is evidence, so it was designed as evidence and not left in a paragraph.' },
        ],
      },
      {
        id: 'dec-5',
        tag: 'Mobile',
        title: 'Design for the forwarded link',
        call: 'A banker forwards a link in a message, and the first impression is a 390px screen. That is where the layouts were resolved first: the licence line, the headline and the mandate choice all fit a thumb.',
        images: [{ ...M.hero, label: 'The homepage, the mandates and The Asas Take on a phone.' }, M.mandates, M.insights],
        friction: { who: 'From the referral-path analysis', text: 'Referrals arrive as a link in a message, so the first look is almost always a phone.', plain: true },
        why: [
          { text: 'The person who opens the link did not search for the firm. They have one look to decide if the introduction was a good one.' },
          { text: 'The desktop visit comes later, from someone like Reem, who is already comparing.' },
        ],
      },
    ],
    todo: ownerNotes('asas-capital', 'decisions'),
  },

  screens: {
    statement: { ink: 'Every key section,', dim: 'on desktop and phone.' },
    groups: [
      { label: 'Desktop', images: [D.hero, D.plates, D.mandates, D.insights] },
      { label: 'Phone', images: [M.hero, M.mandates, M.insights] },
    ],
  },

  style: {
    statement: { ink: 'One tan, one navy,', dim: 'one warm ground.' },
    note: 'Restraint is the whole brand argument. Playfair Display carries the headlines; General Sans carries the interface and the body.',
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
      { hex: '#0D1923', name: 'Primary and actions' },
    ],
    type: [
      { face: 'serif', weight: 700, name: 'Playfair Display', use: 'Headlines, 44px', px: 44, sample: 'Over a Decade of Institutional Advisory.' },
      { face: 'general', weight: 500, name: 'General Sans Medium', use: 'Interface, 18px', px: 18, sample: 'Corporates, Family Office, Private Wealth' },
      { face: 'general', weight: 400, name: 'General Sans Regular', use: 'Body, 15px', px: 15, sample: 'An exclusive partnership to serve the gulf’s wealthiest families.' },
    ],
    kit: <AsasKit />,
    kitNote: 'Rebuilt here in the firm’s own type and colour. The three mandates can be pressed; their services come from the site architecture.',
  },

  outcome: {
    statement: { ink: 'Live in Dubai,', dim: 'measured by the second visit.' },
    status: 'The site is live at asascapital.com, with its three mandate pages, leadership, blogs and newsletter in use.',
    link: { label: 'Visit asascapital.com', href: 'https://asascapital.com' },
    delivered: [
      { label: 'Website', sub: 'Full desktop UI' },
      { label: 'Mobile', sub: 'Every breakpoint' },
      { label: 'Mandates', sub: 'Three journeys' },
      { label: 'Trust system', sub: 'DFSA, CMA, SEBI' },
      { label: 'Resources', sub: 'Blog and newsletter' },
      { label: 'Newsletter', sub: 'Weekly issue' },
    ],
    carried: [
      { v: '3', l: 'regulators, stated on the homepage' },
      { v: '16', l: 'years of track record made visible' },
      { v: '300+', l: 'HNIs and wealth owners, on a plate' },
      { v: '3', l: 'mandates, cleanly separated' },
    ],
    tellsLabel: 'What it tells the firm',
    measures: [
      { metric: 'Returning visitors', tells: 'Whether the site earns the second visit it was built for.' },
      { metric: 'Newsletter sign-ups per first visit', tells: 'Whether the smaller first step is the right one.' },
      { metric: 'Homepage to mandate page', tells: 'Whether each visitor finds their own door.' },
      { metric: 'Consultation requests by mandate', tells: 'Which of the three doors brings meetings.' },
    ],
    measuresNote: 'A plan, not a report: these are the numbers the design was built to move. None of them is claimed here.',
    todo: ownerNotes('asas-capital', 'outcome'),
  },

  sources: {
    items: [
      'The discovery research for the redesign: partner interviews, referral-path analysis, and an audit of the old site.',
      'Firm facts as ASAS Capital publishes them at asascapital.com: established in 2009; regulated by the DFSA, the CMA and SEBI; 300+ HNIs and wealth owners; an exclusive partnership with Eton Solutions.',
    ],
    todo: ownerNotes('asas-capital', 'sources'),
  },
};
