import { ThumbNotGoneYet } from '../../works/thumbnails';
import type { CaseStudyProject } from '../../types/project';

export const notGoneYet: CaseStudyProject = {
  kind: 'case-study',
  cat: 'Book Website · Memoir · Stroke Recovery',
  title: 'Not Gone Yet',
  titleLines: ['Not', 'Gone'],
  highlight: 'Yet.',
  sub: 'A memoir website for Dr Ramandeep "Bobby" Chaggar\nStroke · Survival · Resilience · Australia',
  chips: ['Book Website', 'Memoir', 'Stroke Recovery', 'Australia', 'Personal Brand'],
  meta: [
    { l: 'Type', v: 'Book Website' },
    { l: 'Genre', v: 'Memoir' },
    { l: 'Status', v: 'Live ✓' },
  ],
  liveUrl: 'notgoneyet.au',
  accent: '#C0392B',
  bg: 'linear-gradient(135deg,#0B1320 0%,#141B2E 50%,#0B1320 100%)',
  thumb: <ThumbNotGoneYet />,
  sections: [
    {
      kind: 'divider',
      title: 'Project Overview.',
      sub: 'A bespoke memoir website designed to move readers — and move books',
    },
    {
      kind: 'about',
      skills: [
        'Book Website Design',
        'Personal Brand Design',
        'Emotional UX',
        'Conversion Design',
        'Warm Typography',
        'Responsive Design',
        'Author Platform',
        'SEO Architecture',
      ],
      projectInfo: [
        { k: 'Project Type:', v: 'Author / Book Website' },
        { k: 'Genre:', v: 'Memoir · Stroke Recovery' },
        { k: 'Client:', v: 'Dr Ramandeep "Bobby" Chaggar' },
        { k: 'Location:', v: 'Australia' },
        { k: 'Status:', v: 'Live → notgoneyet.au' },
      ],
      aboutParagraphs: [
        "Not Gone Yet is Dr Bobby Chaggar's memoir about surviving a stroke and rebuilding his identity from the ground up. The book needed a website that felt like an extension of the story itself — not a generic author landing page — and that converted readers into buyers on Amazon.",
        'The project called for a bespoke website built entirely around the emotional register of the memoir: warm, honest, human, and quietly powerful, with a single clear conversion goal — sell the book.',
      ],
      achieved: [
        "Designed a warm, emotionally resonant website using the book's own visual DNA",
        "Built a compelling author story section that makes Bobby's journey feel personal",
        'Created a book showcase section with cover art, description, and dual buy CTAs (Amazon Kindle + Paperback)',
        'Integrated inspirational quotes from the memoir as visual pull-quote moments',
        "Designed an About the Author section communicating Bobby's ongoing recovery and mission",
        'Built an SEO-optimised blog for ongoing content and organic discovery',
        'Designed a community connection section for fellow survivors and caregivers',
        'Fully responsive across all devices with a clean, accessible reading experience',
      ],
      challenge:
        "A memoir about stroke recovery needed a website that didn't feel clinical, corporate, or cold. Bobby's story is about resilience, identity, and hope — but a generic author website template would have completely failed to communicate that. The site had to feel like the book itself: honest, warm, human, and quietly powerful. It also needed to drive a single, clear conversion: getting readers to buy the book on Amazon.",
      solution:
        "We designed a bespoke author website built entirely around the emotional texture of the memoir. A deep ink-on-warm-paper colour palette, serif-accented typography, and a full-page hero with the book cover as the centrepiece. Every section — the author story, the book description, the pull quotes — was designed to feel like you're already inside the story. Two clear CTAs (Kindle and Paperback) eliminate friction between the website and the purchase.",
    },
    {
      kind: 'role',
      text: "As UI/UX Design Lead, I designed the entire Not Gone Yet website from scratch — a bespoke author platform built to honour the emotional depth of Bobby's memoir. The work spanned visual identity application, emotional UX design, and conversion architecture — creating a site that makes every visitor feel seen and compels them to buy the book.",
      bullets: [
        "Developed the complete visual identity: ink-dark tones, warm paper backgrounds, rose-red accents pulled from the cover",
        'Designed the homepage hero with full book cover display and immediate dual-CTA (Kindle + Paperback)',
        "Crafted the author story section with Bobby's personal journey front and centre",
        'Designed pull-quote sections featuring real lines from the memoir as visual moments',
        'Built the About the Author section communicating his ongoing recovery and future mission',
        'Designed an EKG / heartbeat visual motif running through the site as a subtle recovery metaphor',
        'Created SEO-optimised blog architecture for ongoing survivor content and organic discovery',
        'Designed full mobile-responsive layouts for all breakpoints',
      ],
    },
    {
      kind: 'divider',
      title: 'Discovery & Research.',
      sub: 'Understanding what stroke survivors, caregivers, and resilience seekers need from a memoir website',
    },
    {
      kind: 'research',
      note: 'Memoir website competitor analysis, stroke recovery community research, and reader psychology insights guided every design and content decision',
      questions: [
        {
          cat: 'For Stroke Survivors',
          q: '"Is this story about someone like me? Did they actually go through what I went through — or is this just another inspirational fable?"',
        },
        {
          cat: 'For Family Caregivers',
          q: "\"My parent or partner had a stroke. I'm exhausted and lost. Can this book give me something real to hold onto — or is it just for the patient?\"",
        },
        {
          cat: 'For Resilience Seekers',
          q: "\"I'm going through something hard — not stroke, but loss, failure, illness. Does Bobby's story apply to me, or is it only for stroke survivors?\"",
        },
        {
          cat: 'For First-Time Visitors',
          q: '"Who is this person? Why should I trust that their story is worth my time and money? What makes this memoir different from the dozens of others out there?"',
        },
        {
          cat: 'For Healthcare Workers',
          q: "\"Could this book genuinely help my patients? I need to know it's medically honest and emotionally safe — not toxic positivity or false hope.\"",
        },
        {
          cat: 'For General Readers',
          q: '"Is this actually well written or is it just a personal blog turned into a book? I want to be moved — but also want to trust the writing quality."',
        },
      ],
      bubbles: [
        'Authenticity\nconverts\nreaders faster\nthan credentials',
        'The book cover\nmust be the\nhero — not\nexplained away',
        'Caregivers\nbuy as many\ncopies as\nsurvivors',
        'One clear CTA\nbeats ten\ngentle ones',
        'Pull quotes\nfrom the book\nsell the book\nbetter than blurbs',
      ],
      pullquote:
        'Memoir website visitors decide in seconds whether they feel seen. The Not Gone Yet website had to make a stroke survivor, an exhausted caregiver, and someone losing their identity in illness all say the same thing: "This is for me." Every section was designed around that single goal — and the book\'s own words were our best design tool.',
    },
    { kind: 'divider', title: 'Final Deliverables.' },
    {
      kind: 'deliverables',
      items: [
        { icon: '📖', label: 'Homepage', sub: 'Book hero + CTAs' },
        { icon: '👤', label: 'About Bobby', sub: 'Author story' },
        { icon: '📚', label: 'Book Page', sub: 'Description + Buy' },
        { icon: '💬', label: 'Pull Quotes', sub: 'Memoir highlights' },
        { icon: '✍️', label: 'Blog', sub: 'Recovery insights' },
        { icon: '📱', label: 'Mobile Responsive', sub: 'All breakpoints' },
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
      labels: ['Homepage', 'Book Page', 'About Bobby', 'Blog'],
    },
    {
      kind: 'divider',
      title: 'Integrated Features.',
      sub: 'Design decisions that honour the memoir and drive readers to purchase',
    },
    {
      kind: 'bento',
      cards: [
        {
          eye: 'Visual Identity',
          title: "Ink-dark tones, warm paper, and rose-red — the book's DNA as a website",
          desc: "The colour palette was taken directly from the memoir's cover: deep ink backgrounds (#0B1320), warm paper sections (#F5EFE6), and rose-red as the accent. Every page feels like a continuation of the book itself — not a marketing site built around it.",
          wide: true,
        },
        { eye: 'Book-First Hero', title: 'The cover is the hero — full-size, centred, impossible to miss', wide: false },
        { eye: 'EKG Motif', title: 'A heartbeat line runs through the site as a recovery metaphor', wide: false },
        {
          eye: 'Dual Purchase CTAs',
          title: 'Paperback and Kindle — both options, zero friction, on every key page',
          desc: 'The primary goal of the website is one thing: sell the book. So every key page has two clear, prominent CTAs — Paperback (Amazon) and Kindle Edition — placed above the fold and repeated at the natural reading end of each section. No hunting, no confusion, no lost conversions.',
          wide: true,
        },
        { eye: 'Pull Quote Sections', title: 'Real memoir lines sell the book better than any blurb', wide: false },
        { eye: 'Audience Inclusion', title: 'Survivors, caregivers, and resilience seekers all feel seen', wide: false },
        { eye: 'SEO + Blog', title: 'Recovery insights blog drives organic discovery', wide: false },
      ],
    },
    {
      kind: 'results',
      stats: [
        { val: '2', label: 'Buy CTAs Per Page' },
        { val: '3', label: 'Audience Groups Served' },
        { val: 'Live', label: 'On Amazon' },
        { val: '100%', label: 'Mobile Responsive' },
      ],
      processTitle: 'How we built it.',
      steps: [
        {
          num: '01',
          icon: '📖',
          title: 'Discovery',
          desc: 'Read the memoir, studied memoir website benchmarks, researched stroke recovery community needs, and mapped the three primary audience segments who would land on the site.',
        },
        {
          num: '02',
          icon: '🎨',
          title: 'Identity',
          desc: 'Extracted the visual DNA from the book cover — ink darks, warm paper, rose-red — and built a complete design system around it, including the EKG heartbeat motif as a unifying thread.',
        },
        {
          num: '03',
          icon: '✏️',
          title: 'Design',
          desc: 'Designed all pages — homepage, about, book page, blog, community section — with consistent emotional texture, dual purchase CTAs, pull quotes from the memoir, and full responsive layouts.',
        },
        {
          num: '04',
          icon: '🚀',
          title: 'Launch',
          desc: 'Delivered production-ready assets, supported the website build through to go-live at notgoneyet.au, and ensured Amazon purchase links were correctly integrated throughout all CTAs.',
        },
      ],
    },
    {
      kind: 'thankYou',
      metas: ['Dr Ramandeep "Bobby" Chaggar · Not Gone Yet · Australia', 'Book Website · Memoir · Stroke Recovery · 2025'],
      buttons: [
        { variant: 'primary', href: 'https://notgoneyet.au', label: 'View Live Website →' },
        { variant: 'secondary', href: '/contact', label: 'Start a Similar Project' },
      ],
    },
  ],
};
