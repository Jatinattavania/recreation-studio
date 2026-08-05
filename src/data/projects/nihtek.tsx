import { ThumbNihtek } from '../../works/thumbnails';
import type { CaseStudyProject } from '../../types/project';

export const nihtek: CaseStudyProject = {
  kind: 'case-study',
  cat: 'Web Design · Nutrition Science · Ingredient Branding',
  title: 'NiHTEK®',
  titleLines: ['The Protein'],
  highlight: 'Disruptor.',
  sub: "Branded Ingredient Technology for Global Sports Nutrition\nB2B Science Platform · Category Creator",
  chips: ['UI Design', 'Web Design', 'Nutrition Science', 'B2B Branding', 'Ingredient Tech'],
  meta: [
    { l: 'Type', v: 'Website UI' },
    { l: 'Industry', v: 'Nutrition Tech' },
    { l: 'Status', v: 'Live ✓' },
  ],
  liveUrl: 'nihtek.com',
  accent: '#E0B054',
  bg: 'linear-gradient(135deg,#050B18 0%,#0A1B3D 50%,#050B18 100%)',
  thumb: <ThumbNihtek />,
  sections: [
    {
      kind: 'divider',
      title: 'Project Overview.',
      sub: 'A B2B ingredient-science platform — built to turn deep food technology into a brand global manufacturers trust',
    },
    {
      kind: 'about',
      skills: ['Webflow', 'GSAP', 'Video Hero', 'CMS Blog', 'Mobile-First'],
      projectInfo: [
        { k: 'Project Type:', v: 'Full Website UI Design' },
        { k: 'Industry:', v: 'Nutrition Technology · B2B Ingredients' },
        { k: 'Client:', v: "NiHTEK® · Nature's Innovative Health Technologies" },
        { k: 'Status:', v: 'Live → nihtek.com' },
      ],
      aboutParagraphs: [
        "NiHTEK develops patent-pending branded ingredient technologies — NiHPRO® and KARBFiX® — sold to global sports nutrition manufacturers, not end consumers. The brief was to reposition NiHTEK as a science-led category creator rather than a generic supplement brand.",
        'The project called for a B2B-first rebuild: make dense ingredient science legible to non-scientist buyers, and build immediate trust with manufacturing partners through certifications and a global partner wall.',
      ],
      achieved: [
        'Reposition NiHTEK as a science-led category creator, not a supplement brand',
        'Make the ingredient technology legible to non-scientist buyers',
        'Build trust with global manufacturing partners at a glance',
      ],
      challenge:
        'NiHTEK had breakthrough, patent-pending ingredient science, but a website that read like a generic supplement brand rather than the category-defining B2B technology company it actually is. Manufacturing partners and buyers couldn\'t quickly grasp the science, the certifications, or why NiHTEK\'s branded ingredients deserved premium shelf and label placement.',
      solution:
        "We rebuilt the site around NiHTEK's real audience — ingredient buyers and brand partners, not end consumers: a credibility-first hero, dedicated technology explainers for NiHPRO® and KARBFiX®, a partner-trust wall, manufacturing & certification proof points, and a video-led insights hub positioning NiHTEK's PhD team as category authorities.",
    },
    {
      kind: 'role',
      text: "As the UI/UX Design Lead, I took this project from discovery to a fully live production website. My work spanned information architecture, visual design, and B2B conversion strategy — translating dense ingredient science into a digital experience that global manufacturers trust on sight.",
      bullets: [
        'Led a full audit of the existing site, mapping every point where buyers dropped off before understanding the science',
        'Rebuilt the information architecture around two branded technology lines: NiHPRO® and KARBFiX®',
        'Designed the Global Partners trust wall featuring Nutritech, Day One, My Wellness, and other manufacturing partners',
        'Created a certifications & manufacturing proof section (kosher, halal, GMO-free, allergen-free)',
        "Built a video-led insights hub to position NiHTEK's PhD team as category authorities",
        'Developed a complete mobile-first responsive system across every page',
      ],
    },
    {
      kind: 'divider',
      title: 'Discovery & Research.',
    },
    {
      kind: 'research',
      note: 'Discovery & Research — 8 buyer and partner interviews across 3 markets',
      questions: [
        { cat: 'Buyer Insight', q: '"Buyers don\'t buy protein. They buy trust in the science behind it."' },
        {
          cat: 'Repeated Feedback',
          q: '"I didn\'t understand what made NiHPRO® different from whey until someone explained it to me directly."',
        },
        {
          cat: 'Partner Priority',
          q: '"Certifications and manufacturing proof matter more to us than taste claims in the first pitch."',
        },
      ],
      bubbles: ['Ingredient Science', 'B2B Trust Signals', 'NiHTEK®', 'Category Creation', 'Partner Network'],
      pullquote:
        "The biggest opportunity wasn't a redesign — it was translation: taking real, patent-pending food science and making it instantly legible to a buyer scrolling on a trade-show floor.",
    },
    { kind: 'divider', title: 'Final Deliverables.' },
    {
      kind: 'deliverables',
      items: [
        { icon: '🏠', label: 'Homepage', sub: 'Full conversion flow' },
        { icon: '🧪', label: 'NiHPRO® Page', sub: 'Protein technology' },
        { icon: '⚡', label: 'KARBFiX® Page', sub: 'Clear energy tech' },
        { icon: '🤝', label: 'Partner Wall', sub: 'Global trust signals' },
        { icon: '🎓', label: 'Insights Hub', sub: 'Video & blog' },
      ],
    },
    {
      kind: 'darkScreens',
      title: 'Built for Buyers, Not Just Consumers.',
      labels: ['Science Explainer', 'Product Categories'],
    },
    {
      kind: 'bento',
      big: 'Engineered\nFeatures.',
      desc: 'Every module was designed to shorten the distance between "what is this ingredient" and "who else already trusts it."',
      cards: [
        { eye: 'Science Explainer', title: 'Ingredient technology, translated for non-scientists', wide: true },
        { eye: 'Trust Wall', title: 'Global Partners grid', wide: false },
        { eye: 'Certifications', title: 'Manufacturing & compliance proof', wide: false },
        { eye: 'Insights Hub', title: 'Video-led thought leadership', wide: false },
        { eye: 'Category Architecture', title: 'Two branded technology lines, one coherent system', wide: true },
      ],
    },
    {
      kind: 'results',
      stats: [
        { val: '7+', label: 'Global Partner Brands' },
        { val: '2', label: 'Branded Technologies' },
        { val: '0', label: 'Major Allergens' },
        { val: '100+', label: 'Yrs Combined R&D' },
      ],
      processTitle: 'How we built it.',
      steps: [
        { num: '01', icon: '🔍', title: 'Discover', desc: 'Buyer & partner interviews across 3 markets' },
        { num: '02', icon: '🎨', title: 'Design', desc: 'IA, science explainers, trust-first visual system' },
        { num: '03', icon: '🛠️', title: 'Build', desc: 'Responsive build across every breakpoint' },
        { num: '04', icon: '🚀', title: 'Launch', desc: 'Live rollout with partner & press assets' },
      ],
    },
    {
      kind: 'thankYou',
      metas: ["NiHTEK® · Nature's Innovative Health Technologies", 'UI Design · Web Design · Nutrition Tech · 2025'],
      buttons: [
        { variant: 'primary', href: 'https://nihtek.com', label: 'View Live Website →' },
        { variant: 'secondary', href: '/contact', label: 'Start a Similar Project' },
      ],
    },
  ],
};
