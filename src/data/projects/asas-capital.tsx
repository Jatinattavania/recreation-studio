import { ThumbAsasCapital } from '../../works/thumbnails';
import type { CaseStudyProject } from '../../types/project';

export const asasCapital: CaseStudyProject = {
  kind: 'case-study',
  cat: 'Web Design · Finance · Investment Advisory',
  title: 'ASAS Capital',
  titleLines: ['ASAS', 'Capital'],
  highlight: '.',
  sub: 'Building Wealth. Preserving Legacy.\nDubai, UAE · Regulated by DFSA · CMA · SEBI',
  chips: ['Web Design', 'Finance', 'Investment Advisory', 'Dubai · UAE', 'Premium Brand'],
  meta: [
    { l: 'Type', v: 'Website Design' },
    { l: 'Industry', v: 'Finance & Investment' },
    { l: 'Status', v: 'Live ✓' },
  ],
  liveUrl: 'asascapital.com',
  accent: '#D4AF37',
  bg: 'linear-gradient(135deg,#07121A 0%,#0D1923 50%,#07121A 100%)',
  thumb: <ThumbAsasCapital />,
  sections: [
    {
      kind: 'divider',
      title: 'Project Overview.',
      sub: 'A premium financial website built for trust, authority, and institutional credibility',
    },
    {
      kind: 'about',
      skills: [
        'Website UI Design',
        'Premium Brand Application',
        'Financial UX',
        'Trust Architecture',
        'Dark Theme Design',
        'Responsive Design',
        'WordPress',
        'Motion Integration',
      ],
      projectInfo: [
        { k: 'Project Type:', v: 'Premium Website Design' },
        { k: 'Industry:', v: 'Finance & Investment Advisory' },
        { k: 'Client:', v: 'ASAS Capital Ltd.' },
        { k: 'Location:', v: 'Dubai, UAE' },
        { k: 'Status:', v: 'Live → asascapital.com' },
      ],
      aboutParagraphs: [
        "ASAS Capital is a Dubai-based investment advisory firm regulated across DFSA, CMA, and SEBI, serving 500+ high-net-worth wealth owners and corporates across three service pillars. With 16 years of track record and a client roster among the Gulf's wealthiest families, they needed a website that matched their institutional standing.",
        "The project called for a complete premium website redesign: one that immediately signals credibility to HNI prospects, clearly differentiates three distinct solution paths, and turns the firm's regulatory depth and deal history into visible trust signals.",
      ],
      achieved: [
        'Designed a dark, premium website that commands authority from the first second',
        'Structured three distinct solution paths: Corporates, Family Office, Private Wealth',
        'Integrated video backgrounds and motion design for an immersive, institutional feel',
        'Built clear regulatory credibility signals (DFSA · CMA · SEBI) throughout',
        'Created a track record section showcasing real deal metrics: USD 25M raises, IPO exits',
        'Exclusive Eton Solutions partnership featured as a trust-amplifying partnership block',
        'Weekly newsletter + blog architecture for ongoing SEO and thought leadership',
      ],
      challenge:
        "ASAS Capital had 16 years of track record, multi-jurisdiction regulation, and a client list of Gulf's wealthiest families — but a digital presence that didn't reflect that standing. The old site felt generic, failed to differentiate their three distinct service pillars, and gave no sense of the firm's exclusivity or institutional depth. High-net-worth visitors were landing on a page that looked like every other advisory firm.",
      solution:
        'We designed a dark, gold-accented premium website built around one idea: institutional authority made approachable. A full-screen video hero, three clearly structured solution pathways, a real deal track record section with specific metrics, regulatory credentials woven into every page, and an Eton Solutions partnership block that signals exclusivity. The result is a site that speaks directly to wealth owners — and earns their trust before they read a single paragraph.',
    },
    {
      kind: 'role',
      text: "As the UI/UX Design Lead, I was responsible for translating ASAS Capital's institutional reputation into a world-class digital experience. The work spanned visual identity application, information architecture, and premium UX design — creating a site that the Gulf's most discerning wealth owners would find credible on first contact.",
      bullets: [
        'Full audit of competitive landscape: Lazard, Goldman Sachs Private Wealth, regional MFOs',
        'Designed the dark, gold-accented visual identity system across all pages',
        'Structured the three-solution IA: Corporates, Family Office, Private Wealth',
        'Designed all pages: homepage, about, three solution pages, resources, contact',
        'Integrated video background system for hero and footer sections',
        'Created the track record section with real deal metrics and case data',
        'Designed the Eton Solutions exclusive partnership feature block',
        'Built the blog and newsletter architecture for ongoing content and SEO',
      ],
    },
    {
      kind: 'divider',
      title: 'Discovery & Research.',
      sub: 'Understanding the HNI audience, the competitive landscape, and the trust signals that matter',
    },
    {
      kind: 'research',
      note: 'Competitive analysis of regional and global wealth management firms, HNI user behaviour research, and stakeholder interviews with the ASAS leadership team were conducted prior to any design work',
      questions: [
        {
          cat: 'For HNI Prospects',
          q: '"How is ASAS different from every other advisory firm claiming to be exclusive? Show me the proof, not the pitch."',
        },
        {
          cat: 'For Family Offices',
          q: '"I need to know you understand multi-generational wealth. Can you handle the full complexity of a family office mandate across jurisdictions?"',
        },
        {
          cat: 'For Corporate Clients',
          q: "\"What's your actual track record? I need deal specifics — valuations, outcomes, sectors — not generic capability statements.\"",
        },
        {
          cat: 'For Regulatory Scrutiny',
          q: "\"Which regulators have authorised you? I won't move assets to a firm I can't verify is DFSA and CMA compliant.\"",
        },
        {
          cat: 'For First-Time Visitors',
          q: '"Is this firm for people at my level? The website either makes me feel like I belong here — or I leave in 10 seconds."',
        },
        {
          cat: 'For Existing Clients',
          q: '"Where is the Asas Take? I want the latest market insight and the new newsletter without hunting through the whole site."',
        },
      ],
      bubbles: [
        'Generic design\nsignals generic\nadvice',
        'Deal specifics\noutperform\ncapability\nstatements',
        'Regulatory logos\nabove the fold\nreduce friction\nimmediately',
        'Video hero\nsignals premium\ninstantly',
        'Three distinct\nclient paths\nprevent confusion\nand drop-off',
      ],
      pullquote:
        'In wealth management, the website is the first due diligence a prospect performs. It has to answer three questions in under 10 seconds: Are you credible? Are you regulated? Are you for someone at my level? Every design decision was made to answer all three — immediately.',
    },
    { kind: 'divider', title: 'Final Deliverables.' },
    {
      kind: 'deliverables',
      items: [
        { icon: '🖥️', label: 'Homepage', sub: 'Video hero · Full flow' },
        { icon: '🏢', label: 'Corporates Page', sub: 'IPO · M&A · Finance' },
        { icon: '🏛️', label: 'Family Office', sub: 'MFO · Eton Platform' },
        { icon: '💎', label: 'Private Wealth', sub: 'HNI · Portfolio Mgmt' },
        { icon: '📰', label: 'Blog + Newsletter', sub: 'Thought leadership' },
        { icon: '📱', label: 'Fully Responsive', sub: 'All breakpoints' },
      ],
    },
    {
      kind: 'divider',
      title: 'Final Screens.',
      sub: 'Snapshots across all key pages and breakpoints',
    },
    {
      kind: 'darkScreens',
      title: 'Mobile UI Screens',
      labels: ['Homepage', 'About Page', 'Corporates', 'Blog & Insights'],
    },
    {
      kind: 'divider',
      title: 'Integrated Features.',
      sub: 'Design decisions built for institutional credibility and HNI conversion',
    },
    {
      kind: 'bento',
      cards: [
        {
          eye: 'Visual Identity',
          title: 'Dark, gold-accented design signals premium before a word is read',
          desc: 'In wealth management, aesthetics are due diligence. A dark, near-black background with a precise gold (#B2977D / #D6B896) accent palette communicates exactly what HNI clients expect: exclusivity, precision, and institutional depth. No generic light themes, no template gradients.',
          wide: true,
        },
        {
          eye: 'Regulatory Trust',
          title: 'DFSA · CMA · SEBI — visible on every page',
          desc: 'In regulated financial services, compliance signals convert. The three regulatory authorities are displayed prominently above the fold on every key page — reducing the due diligence burden on serious prospects before they even scroll.',
          wide: false,
        },
        {
          eye: 'Deal Track Record',
          title: 'Real metrics replace generic capability claims',
          desc: 'Instead of vague "we\'ve done many deals" language, the Corporates page features a scrollable track record with specific deal types, outcomes, and metrics — a USD 25M raise, a 4x EV/EBITDA acquisition, a full IPO exit — building proof, not just promise.',
          wide: false,
        },
        {
          eye: 'Exclusive Partnership',
          title: "Eton Solutions — the Gulf's premier family office technology partner",
          desc: "ASAS Capital's exclusive partnership with Eton Solutions for the Saudi MFO (Multi-Family Office) platform is a major differentiator. A dedicated feature block with custom visual treatment positions this partnership as a trust amplifier — signalling access to technology and capability that no competitor can match.",
          wide: true,
        },
        { eye: 'Content Authority', title: 'Weekly newsletter + blog build ongoing thought leadership', wide: false },
        { eye: 'Video Integration', title: 'Motion video hero and footer elevate the premium feel', wide: false },
        { eye: 'Three Solution Paths', title: 'Corporates · Family Office · Private Wealth — zero overlap', wide: false },
      ],
    },
    {
      kind: 'results',
      stats: [
        { val: '500+', label: 'HNIs Served' },
        { val: '16+', label: 'Years Digitised' },
        { val: '3', label: 'Solution Pages' },
        { val: '100%', label: 'Mobile Responsive' },
      ],
      processTitle: 'How we built it.',
      steps: [
        {
          num: '01',
          icon: '🔍',
          title: 'Discovery',
          desc: 'Competitive audit of global wealth firms, stakeholder interviews with ASAS leadership, and analysis of HNI digital behaviour patterns before any design work began.',
        },
        {
          num: '02',
          icon: '🗺️',
          title: 'Architecture',
          desc: 'Structured the three-solution IA, page hierarchy, content strategy, and conversion flows — ensuring every client type has a clear, distinct path through the site.',
        },
        {
          num: '03',
          icon: '✏️',
          title: 'Design',
          desc: 'Designed every page, component, and motion element in Figma — applying the dark gold visual system consistently across homepage, solution pages, about, blog, and mobile.',
        },
        {
          num: '04',
          icon: '🚀',
          title: 'Launch',
          desc: 'Handed off production-ready assets, supported the WordPress build with the custom dark theme, video integration, and all responsive breakpoints through to go-live.',
        },
      ],
    },
    {
      kind: 'thankYou',
      metas: [
        'ASAS Capital Ltd. · Dubai, UAE · Emirates Financial Towers',
        'Web Design · Finance · Investment Advisory · 2025',
      ],
      buttons: [
        { variant: 'primary', href: 'https://asascapital.com', label: 'View Live Website →' },
        { variant: 'secondary', href: '/contact', label: 'Start a Similar Project' },
      ],
    },
  ],
};
