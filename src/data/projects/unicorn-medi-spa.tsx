import { ThumbUnicornMediSpa } from '../../works/thumbnails';
import type { CaseStudyProject } from '../../types/project';

export const unicornMediSpa: CaseStudyProject = {
  kind: 'case-study',
  cat: 'UI Design · Healthcare · Web',
  title: 'Unicorn Medi Spa',
  titleLines: ['Unicorn', 'Medi'],
  highlight: 'Spa.',
  sub: 'Medical Weight Loss & Aesthetic Wellness\nLas Vegas, Nevada · Since 1993',
  chips: ['UI Design', 'Web Design', 'Healthcare', 'Medi Spa', 'Conversion CRO'],
  meta: [
    { l: 'Type', v: 'Website UI' },
    { l: 'Industry', v: 'Healthcare' },
    { l: 'Status', v: 'Live ✓' },
  ],
  liveUrl: 'unicornmedispa.com',
  accent: '#7C5CF5',
  bg: 'linear-gradient(135deg,#1a0810 0%,#2e0f1a 40%,#140a0e 100%)',
  thumb: <ThumbUnicornMediSpa />,
  sections: [
    {
      kind: 'divider',
      title: 'Project Overview.',
      sub: 'A full healthcare website redesign — built for trust, clarity, and conversion',
    },
    {
      kind: 'about',
      skills: [
        'Website UI Design',
        'UX Architecture',
        'Responsive Design',
        'Conversion Design',
        'Healthcare UX',
        'Brand Application',
        'WordPress / Elementor',
        'Mobile-First',
      ],
      projectInfo: [
        { k: 'Project Type:', v: 'Full Website UI Design' },
        { k: 'Industry:', v: 'Medical Weight Loss & Aesthetics' },
        { k: 'Client:', v: 'Unicorn Medical Weight Loss & Medi Spa' },
        { k: 'Location:', v: 'Las Vegas, Nevada' },
        { k: 'Status:', v: 'Live → unicornmedispa.com' },
      ],
      aboutParagraphs: [
        'Unicorn Medical Weight Loss & Medi Spa has been serving clients in Las Vegas since 1993. With a 4.8★ Google rating, a team of board-certified providers, and 20+ services across medical weight loss and aesthetics — they needed a website that matched the quality and credibility of their in-person care.',
        'The project called for a complete website redesign: one that converts first-time visitors into booked consultations, clearly organises a complex service catalogue, and establishes trust with new patients before they ever pick up the phone.',
      ],
      achieved: [
        'Homepage communicates full value proposition in under 5 seconds',
        '20+ services structured into 3 clear, logical categories',
        'Trust signals placed above the fold on every key page',
        'Interactive Weight Loss Calculator personalises the user journey',
        'Buy Now Pay Later financing page removes the #1 booking barrier',
        'Full mobile responsive across all breakpoints',
        '50+ blog articles built for SEO authority and organic traffic',
      ],
      challenge:
        "A 30-year-old clinic with real-world credibility had a digital presence that failed to reflect it. Visitors couldn't quickly understand what services existed, who the medical team were, or how to start — leading to high bounce rates and lost consultations. The site had no mobile-optimised booking flow, no financing information, and no personalisation for the two very different visitor types: weight loss patients and aesthetics patients.",
      solution:
        'We rebuilt the entire digital experience from scratch: a hero section that states the value proposition in one sentence, a navigation system that organises 20+ services across three intuitive categories, trust signals embedded above the fold on every page, an interactive Weight Loss Calculator that personalises each journey, a dedicated financing page, and conversion-focused CTAs placed at every natural decision point — across all device sizes.',
    },
    {
      kind: 'role',
      text: "As the UI/UX Design Lead, I took this project from discovery to a fully live production website. My work spanned information architecture, visual design, and conversion optimisation — translating a 30-year medical brand's credibility into a digital experience that modern patients trust and act on.",
      bullets: [
        'Led full UX audit of the existing site — mapped every pain point and drop-off',
        'Rebuilt the information architecture across 20+ services and 4 categories',
        'Designed all pages: homepage, all service pages, team profiles, blog, financing, contact',
        'Created the interactive Weight Loss Calculator — unique personalisation tool',
        'Developed a complete mobile-first responsive system for all screen sizes',
        'Collaborated directly with the clinic team through all review cycles',
        'Handed off production-ready assets for WordPress/Elementor build',
      ],
    },
    {
      kind: 'divider',
      title: 'Discovery & Research.',
      sub: 'Understanding the audience, the competition, and the conversion blockers',
    },
    {
      kind: 'research',
      note: 'Patient interviews, competitor audits, heatmap analysis, and Google Analytics data were collected and synthesised before any design work began',
      questions: [
        {
          cat: 'For First-Time Visitors',
          q: "\"What exactly do you offer and is any of it right for me? I can't figure it out from the homepage.\"",
        },
        {
          cat: 'For Weight Loss Patients',
          q: '"Will this actually work for me? How is this medically different from a regular diet or over-the-counter product?"',
        },
        {
          cat: 'For Healthcare Seekers',
          q: '"Who are the actual doctors and nurses? What are their qualifications? Is this medically supervised?"',
        },
        {
          cat: 'For Aesthetic Patients',
          q: '"What is the difference between all these filler and injectable options? How do I know which one I need?"',
        },
        {
          cat: 'For Cost-Concerned Visitors',
          q: "\"How much does this cost? Can I pay over time? I don't want to call just to find out I can't afford it.\"",
        },
        {
          cat: 'For Returning Clients',
          q: '"Can I book online quickly and find my specific provider without digging through the whole site?"',
        },
      ],
      bubbles: [
        'Poor mobile\nbooking\nexperience',
        "Visitors leave\nwhen they\ncan't find\npricing fast",
        'Key\nInsights',
        'Team credentials\nbuild trust faster\nthan any\nmarketing copy',
        'Service overload\ncauses decision\nparalysis',
        'Medical framing\nseparates clinic\nfrom regular\nspas',
      ],
      pullquote:
        'Healthcare website visitors decide whether to trust a brand within 6 seconds — before reading a single line of body copy. The entire design had to lead with credibility signals, not service lists. Every single decision was made with that insight at the centre.',
    },
    { kind: 'divider', title: 'Final Deliverables.' },
    {
      kind: 'deliverables',
      items: [
        { icon: '🖥️', label: 'Homepage', sub: 'Full conversion flow' },
        { icon: '📋', label: '20+ Service Pages', sub: 'Weight Loss & Aesthetics' },
        { icon: '👥', label: 'Team Profiles', sub: '8 Expert Providers' },
        { icon: '🧮', label: 'Weight Calculator', sub: 'Interactive Tool' },
        { icon: '💳', label: 'Financing Page', sub: 'Buy Now, Pay Later' },
        { icon: '📱', label: 'Mobile Responsive', sub: 'All Breakpoints' },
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
      labels: ['Homepage', 'Weight Loss', 'Weight Calculator', 'Expert Team'],
    },
    {
      kind: 'divider',
      title: 'Integrated Features.',
      sub: 'Design decisions that drove every conversion metric',
    },
    {
      kind: 'bento',
      cards: [
        {
          eye: 'Information Architecture',
          title: '20+ services, zero confusion',
          desc: 'We rebuilt the entire navigation from scratch — three intuitive mega-menu categories (Weight Loss, Aesthetics, Products) each with clear sub-groupings. Any of the 20+ treatments is findable in under 2 clicks from any page. No dead ends, no hunting.',
          wide: true,
        },
        {
          eye: 'Trust Engineering',
          title: '4.8★ Rating, above the fold everywhere',
          desc: 'Google star rating, team credentials, and 30-year history signals were placed above the fold on every key page — building trust before the visitor reads a single word of copy.',
          wide: false,
        },
        {
          eye: 'Interactive Personalisation',
          title: 'Weight Loss Calculator',
          desc: 'A personalised tool showing projected timelines based on current and goal weight — turning passive browsing into an emotionally engaged, personal experience that converts visitors into booked consultations.',
          wide: false,
        },
        {
          eye: 'Conversion Optimisation',
          title: 'Financing removes the biggest booking barrier',
          desc: "A dedicated Buy Now, Pay Later page with integrated PatientFi payment calculator was designed to address the #1 reason visitors don't book — upfront cost anxiety. Apply in minutes, use funds same day, pay in manageable monthly amounts.",
          wide: true,
        },
        { eye: 'Human Connection', title: '8 full provider profiles build real trust', wide: false },
        { eye: 'Responsive Design', title: 'Mobile-first — 65%+ of visits are on phone', wide: false },
        { eye: 'SEO & Authority', title: '50+ health articles drive organic traffic', wide: false },
      ],
    },
    {
      kind: 'results',
      stats: [
        { val: '4.8★', label: 'Google Rating' },
        { val: '30+', label: 'Years Digitised' },
        { val: '20+', label: 'Services Organised' },
        { val: '100%', label: 'Mobile Responsive' },
      ],
      processTitle: 'How we built it.',
      steps: [
        {
          num: '01',
          icon: '🔍',
          title: 'Discovery',
          desc: 'Full UX audit, client interviews, competitor analysis, Google Analytics review. Mapped every pain point and drop-off across the existing site.',
        },
        {
          num: '02',
          icon: '🗺️',
          title: 'Architecture',
          desc: 'Rebuilt IA from scratch — new navigation, service categorisation, page hierarchy, and conversion flow from first landing to completed booking.',
        },
        {
          num: '03',
          icon: '✏️',
          title: 'Design',
          desc: 'Designed all pages and components in Figma — homepage, 20+ service pages, team profiles, calculator, financing, blog — with full responsive breakpoints.',
        },
        {
          num: '04',
          icon: '🚀',
          title: 'Launch',
          desc: 'Handed off production-ready assets, supported WordPress/Elementor implementation, and iterated through all client review cycles to ship the live site.',
        },
      ],
    },
    {
      kind: 'thankYou',
      metas: [
        'Unicorn Medical Weight Loss & Medi Spa · Las Vegas, Nevada',
        'UI Design · Web Design · Healthcare · 2025',
      ],
      buttons: [
        { variant: 'primary', href: 'https://unicornmedispa.com', label: 'View Live Website →' },
        { variant: 'secondary', href: '/contact', label: 'Start a Similar Project' },
      ],
    },
  ],
};
