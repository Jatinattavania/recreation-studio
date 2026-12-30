import { NihtekKit } from '../../case-study/art/kits';
import { NihtekFlowBoard, NihtekRoadmapBoard, NihtekSiteMap, NihtekWireframeBoard } from '../../case-study/art/nihtek';
import type { Study, StudyImage } from '../../types/study';
import { ownerNotes } from './ownerNotes';

/**
 * NiHTEK®, in the v5 case-study format.
 *
 * Facts come from the studio's original NiHTEK case study (the slide deck,
 * archived in `archive/v4-unused/src/data/case-studies/nihtek.tsx`), the
 * planning diagrams, and the live site, read on 2026-12-22. What only the
 * owner can add is a `todo`, shown on the dev server and compiled out of the
 * build.
 */
const S = 'work/case-studies/nihtek';

const shot = (name: string, w: number, h: number, alt: string, label?: string): StudyImage => ({
  src: `${S}/${name}.webp`,
  w,
  h,
  alt,
  label,
});

const D = {
  home: shot('d01', 1600, 798, 'The NiHTEK homepage: a dark film titled The Hydra, a Download Brochure button in the header, and Our Branded Ingredients below', 'Homepage'),
  clients: shot('d02', 1600, 688, 'Our Clients: eight partner brands, each with its country’s flag', 'Partner wall'),
  about: shot('d03', 1600, 834, 'About Us above the row of allergen and dietary marks', 'About and allergens'),
  allergens: shot('d04', 1600, 838, 'NiHPRO® Is Free From All Major Allergens: seven marks, above Protein For EveryBODY™', 'Free from'),
  comparison: shot('d05', 1600, 832, 'The Hydrolyzed NiHPRO® Isolate Protein Comparison heading with the manufacturing notes, above Next Generation Dairy Free Protein', 'Comparison and manufacturing'),
  videos: shot('d06', 1600, 848, 'Explore Our Latest Videos on protein science, innovation and health', 'Videos'),
  testimonials: shot('d09', 1600, 756, 'Industry Testimonials above the Instagram feed', 'Testimonials'),
  footer: shot('d08', 1600, 772, 'The e-news sign-up and the site footer', 'E-news and footer'),
};

const M = {
  ingredients: shot('m01', 211, 478, 'The NiHPRO® Family and KARBFiX® cards on a phone', 'Two technologies'),
  clients: shot('m02', 328, 716, 'Branded ingredients and client logos on a phone', 'Partners'),
  table: shot('m03', 313, 716, 'The protein comparison table on a phone: soy, whey and NiHPRO® side by side', 'Comparison table'),
  faqs: shot('m04', 328, 716, 'Frequently asked questions on a phone, opening with “Are you 100% dairy-free?”', 'Questions'),
  challenge: shot('m06', 328, 716, 'The NiHPRO® Protein Challenge on a phone', 'Protein Challenge'),
};

const Q = {
  daniel: { who: 'Daniel, head of product', text: 'Is this worth label space, or is it just expensive whey?' },
  meera: { who: 'Meera, procurement lead', text: 'Do the certifications hold up, and who else is already running this?' },
  danielPain: { who: 'Daniel’s pain point', text: 'The science is real but written for scientists, so he cannot evaluate it.', plain: true },
  meeraPain: { who: 'Meera’s pain point', text: 'Certification and manufacturing detail buried three clicks deep.', plain: true },
};

export const nihtekStudy: Study = {
  slug: 'nihtek',
  accent: '#E0B054',
  accentInk: '#A97C1E',

  cover: {
    meta: ['Client website', 'B2B nutrition technology', '11 weeks'],
    statement: { ink: 'Patent-pending food science,', dim: 'clear to the people who buy it.' },
    lead: 'NiHTEK®, Nature’s Innovative Health Technologies, develops branded ingredients, NiHPRO® and KARBFiX®, and sells them to sports nutrition manufacturers, not to consumers. The science was category-defining; the website read like a supplement brand. This was less a redesign than a translation.',
    summary:
      'The brief: reposition NiHTEK as a science-led ingredient technology company, and make dense food science legible to buyers who are not scientists.',
    role: {
      title: 'Our role',
      body: 'UI/UX design lead, from discovery to production: the audit, the architecture built around two technologies, the homepage, both technology explainers, the partner wall, the certifications section and the video-led insights hub, on every breakpoint.',
    },
    screen: D.clients,
    phone: M.table,
    facts: [
      { v: '2', l: 'Branded technologies' },
      { v: '8', l: 'Partner brands on the wall' },
      { v: '100+', l: 'Years of combined expertise' },
    ],
  },

  problem: {
    statement: { ink: 'Real science that read like', dim: 'a supplement ad.' },
    intro: 'We audited the old site for the point where buyers gave up before they understood what the ingredient did. Four problems came out of it.',
    points: [
      {
        title: 'It looked like a consumer brand',
        body: 'NiHTEK sells to brand owners and contract manufacturers. A site that reads like a tub of powder tells them they are in the wrong place.',
      },
      {
        title: 'The science needed a scientist',
        body: 'In eight interviews nobody understood what made NiHPRO® different from whey until a person explained it. The site has to be that person.',
        quote: Q.daniel,
      },
      {
        title: 'The first question was answered last',
        body: 'Every partner asked about certifications before they asked about performance, and the detail sat three clicks deep.',
        quote: Q.meera,
      },
      {
        title: 'Thirty seconds on a trade-show floor',
        body: 'Half of this audience meets the brand on a phone, standing at a stand, with one hand free.',
      },
    ],
    numbers: [
      { v: '8', l: 'buyer and partner interviews' },
      { v: '3', l: 'markets' },
      { v: '100+', l: 'years of combined expertise' },
      { v: '0', l: 'major allergens' },
    ],
  },

  answers: {
    statement: { ink: 'Six answers,', dim: 'in the order buyers ask.' },
    intro: 'Who are you, who else uses it, is it safe to run, and only then: how does it work?',
    items: [
      {
        title: 'A technology company, from the first frame',
        body: 'A dark film and a two-word title open the page, with a brochure to download and nothing to add to a cart.',
        fixes: 'a science company dressed as a supplement brand',
        decision: 'dec-1',
        image: D.home,
      },
      {
        title: 'Two technologies, side by side',
        body: 'NiHPRO® and KARBFiX® each get a card, a mark and a page of their own, inside one shared layout.',
        fixes: 'a product list where a platform should be',
        decision: 'dec-2',
        image: M.ingredients,
      },
      {
        title: 'Who already trusts it',
        body: 'Eight partner brands, each with its country’s flag, sit above the science.',
        answers: 'Who else is already running this?',
        decision: 'dec-3',
        image: D.clients,
      },
      {
        title: 'Safe, at a glance',
        body: 'Seven marks cover allergens, dairy, soy, gluten, lactose, GMO and FODMAP in one row, with kosher and halal stated in the manufacturing notes.',
        answers: 'Do the certifications hold up?',
        decision: 'dec-4',
        image: D.allergens,
      },
      {
        title: 'A table that does the arguing',
        body: 'Soy, whey and NiHPRO® compared line by line, in words a brand manager uses.',
        answers: 'Is it just expensive whey?',
        decision: 'dec-5',
        image: M.table,
      },
      {
        title: 'Questions that open in place',
        body: '“Are you 100% dairy-free?” first, because it is the one asked at the stand. Each answer opens where it is tapped.',
        fixes: 'thirty seconds and one free hand',
        decision: 'dec-6',
        image: M.faqs,
      },
    ],
    glance: [
      { k: 'Client', v: 'NiHTEK® · Nature’s Innovative Health Technologies' },
      { k: 'Industry', v: 'Nutrition technology, ingredients' },
      { k: 'Audience', v: 'Manufacturers and brand owners' },
      { k: 'Role', v: 'UI/UX design lead' },
      { k: 'Duration', v: '11 weeks' },
      { k: 'Type', v: 'Client website, B2B' },
      { k: 'Status', v: 'Live in production' },
      { k: 'Products', v: 'NiHPRO®, KARBFiX®' },
      { k: 'Skills', v: 'UI design, science communication, information design, trust architecture, video-led content, responsive' },
      { k: 'Delivered', v: 'Website, mobile, technology pages, partner wall, certifications, insights hub' },
    ],
  },

  research: {
    statement: { ink: 'Eight interviews,', dim: 'three markets, one pattern.' },
    intro: 'Eight buyer and partner interviews across three markets, with an audit of where visitors to the old site dropped off before they understood the science.',
    methods: [
      { title: 'Buyer and partner interviews', body: 'Eight conversations in three markets about how an ingredient gets chosen, and who can veto it.' },
      { title: 'Site audit', body: 'Where visitors to the old site gave up before they understood what the ingredient did.' },
    ],
    questionsLabel: 'What they need to know',
    questions: [Q.daniel, Q.meera],
    findings: [
      {
        insight: 'Buyers do not buy protein. They buy trust in the science behind it.',
        response: 'A site that presents itself as an ingredient technology company.',
        decision: 'dec-1',
        ref: 1,
      },
      {
        insight: 'The first question is who else already trusts it.',
        response: 'The partner wall above the comparison and the manufacturing detail.',
        decision: 'dec-3',
        ref: 1,
      },
      {
        insight: 'Every partner asked about certifications before performance.',
        response: 'A section of its own for allergen and dietary marks.',
        decision: 'dec-4',
        ref: 1,
      },
      {
        insight: 'Nobody understood how NiHPRO® differs from whey until a person explained it.',
        response: 'A plain comparison table: soy, whey, NiHPRO®.',
        decision: 'dec-5',
        ref: 1,
      },
      {
        insight: 'Ingredients are shortlisted at trade shows, on a phone.',
        response: 'Phone layouts that assume thirty seconds and one free hand.',
        decision: 'dec-6',
        ref: 1,
      },
    ],
    synthesis: ['The work was not a redesign so much as ', 'a translation', ': from the language of food science into the language of the people who buy it.'],
    todo: ownerNotes('nihtek', 'research'),
  },

  people: {
    statement: { ink: 'One wants a story,', dim: 'the other wants a certificate.' },
    note: 'Two people who evaluate the same ingredient on completely different criteria.',
    segments: ['Brand owners formulating', 'Contract manufacturers qualifying suppliers'],
    personas: [
      {
        name: 'Daniel, 44',
        role: 'Head of product, sports nutrition brand',
        about: 'Reformulating a flagship protein line and looking for a branded ingredient he can put on the front of the pack.',
        thinks: 'Is this worth label space, or is it just expensive whey?',
        does: 'Shortlists ingredients at trade shows, on a phone.',
        feels: 'Wary: a bad ingredient decision is an eighteen-month problem.',
        pain: 'The science is real but written for scientists, so he cannot evaluate it.',
      },
      {
        name: 'Meera, 39',
        role: 'Procurement lead, contract manufacturer',
        about: 'Qualifying suppliers for a plant that runs multiple brands. Compliance and supply reliability outrank performance claims.',
        thinks: 'Do the certifications hold up, and who else is already running this?',
        does: 'Checks certificates and allergen status before reading a word of marketing.',
        feels: 'Responsible for a risk that lands on her if it goes wrong.',
        pain: 'Certification and manufacturing detail buried three clicks deep.',
      },
    ],
  },

  blueprint: {
    statement: { ink: 'No cart anywhere,', dim: 'and three ways out.' },
    deliverables: [
      { label: 'Site audit', sub: 'Where buyers gave up' },
      { label: 'Site architecture', sub: 'Two technologies' },
      { label: 'Conversion flow', sub: 'Brochure, sample, call' },
      { label: 'Wireframes', sub: 'Eight key screens' },
      { label: 'Explainer pattern', sub: 'One layout for both' },
      { label: 'Certifications', sub: 'A section of their own' },
    ],
    rows: [
      { title: 'Project roadmap', count: 'Four phases, then the numbers to watch', caption: 'Eleven weeks in all: what each phase did, and what it left behind.', open: true, node: <NihtekRoadmapBoard /> },
      { title: 'Site architecture', count: 'Six groups, three exits', caption: 'The architecture is built around two technologies, not a list of products.', open: true, node: <NihtekSiteMap /> },
      { title: 'Conversion flow', count: 'Five stages', caption: 'Nothing on the site pretends to be retail: a dossier, a sample or a call.', node: <NihtekFlowBoard /> },
      { title: 'Concept and wireframes', count: 'Eight screens', caption: 'The explainer pattern was proven at low fidelity before any of the science was styled.', node: <NihtekWireframeBoard /> },
    ],
    todo: ownerNotes('nihtek', 'blueprint'),
  },

  decisions: {
    statement: { ink: 'Six decisions,', dim: 'each traced to the research.' },
    items: [
      {
        id: 'dec-1',
        tag: 'Positioning',
        title: 'Look like a technology company',
        call: 'The homepage opens on a dark, slow film with a two-word title, then introduces “Our Branded Ingredients” on institutional navy. The header offers a brochure. There is no product shot and no cart.',
        images: [{ ...D.home, label: 'The homepage: a film, a title, and a brochure in the header.' }],
        friction: { who: 'From the audit of the old site', text: 'The science was category-defining, and the website read like a supplement brand.', plain: true },
        why: [
          { text: 'Buyers do not buy protein. They buy trust in the science behind it.', ref: 1 },
          { text: 'Every path ends at a brochure, a sample or a call, so a trade buyer never wonders if the site is meant for them.' },
        ],
      },
      {
        id: 'dec-2',
        tag: 'Architecture',
        title: 'Two technologies, one system',
        call: 'NiHPRO® and KARBFiX® each have their own mark, colour and page, built on one shared explainer layout. The ranges inside NiHPRO®, for powders, drinks and snacks, sit one level down.',
        images: [{ ...M.ingredients, label: 'The two technologies as cards, and the partners under them, on a phone.' }, M.clients],
        friction: Q.danielPain,
        why: [
          { text: 'A shared layout means a buyer who has understood one technology already knows how to read the other.' },
          { text: 'Two products look like a catalogue. Two technologies with one structure look like a platform.' },
        ],
      },
      {
        id: 'dec-3',
        tag: 'Trust',
        title: 'Put the partners before the science',
        call: 'Eight client brands sit in a plain white grid, each with its country’s flag, above the comparison and the manufacturing detail.',
        images: [{ ...D.clients, label: 'The partner wall: eight brands, each with a flag.' }],
        friction: Q.meera,
        why: [
          { text: 'In B2B ingredients the first question is who else already trusts it.', ref: 1 },
          { text: 'The flags answer a second question nobody asks out loud: does this company ship to a market like mine?' },
        ],
      },
      {
        id: 'dec-4',
        tag: 'Compliance',
        title: 'Give certifications their own section',
        call: 'Seven marks in one row: FODMAP friendly, and free from allergens, lactose, soy, gluten, dairy and GMO. Kosher and halal are stated with the manufacturing notes, on the same page.',
        images: [{ ...D.allergens, label: 'Seven marks, one row, no paragraph to read first.' }],
        friction: Q.meeraPain,
        why: [
          { text: 'Every partner asked about certifications before they asked about performance.', ref: 1 },
          { text: 'Meera checks allergen status before reading a word of marketing, so the marks need no marketing around them.' },
        ],
      },
      {
        id: 'dec-5',
        tag: 'Science',
        title: 'Let a table do the arguing',
        call: 'The case for NiHPRO® is a comparison with the two proteins every buyer already knows, soy and whey, one property at a time. The manufacturing notes sit beside it.',
        images: [{ ...D.comparison, label: 'The comparison on desktop, and the table itself on a phone.' }, M.table],
        friction: Q.daniel,
        why: [
          { text: 'In all eight interviews the difference from whey only landed when a person explained it. The table is that explanation, written down.', ref: 1 },
          { text: 'It shows whey ahead on leucine. A comparison that admits something is easier to believe.' },
        ],
      },
      {
        id: 'dec-6',
        tag: 'Mobile',
        title: 'Build for a trade-show floor',
        call: 'The phone layouts assume a buyer at a stand with thirty seconds and one hand free: large cards, the table in a single column, and questions that open where they are tapped.',
        images: [{ ...M.faqs, label: 'Questions, the comparison and the Protein Challenge on a phone.' }, M.table, M.challenge],
        friction: { who: 'From the interviews', text: 'Half of this audience meets the brand on a phone, on a trade-show floor.', plain: true },
        why: [
          { text: 'Daniel shortlists ingredients at trade shows, on a phone.', ref: 1 },
          { text: 'A stand conversation ends. The page he opened during it goes home with him.' },
        ],
      },
    ],
    todo: ownerNotes('nihtek', 'decisions'),
  },

  screens: {
    statement: { ink: 'Every key section,', dim: 'on desktop and phone.' },
    groups: [
      { label: 'Desktop', images: [D.home, D.clients, D.about, D.allergens, D.comparison, D.videos, D.testimonials, D.footer] },
      { label: 'Phone', images: [M.ingredients, M.clients, M.table, M.faqs, M.challenge] },
    ],
  },

  style: {
    statement: { ink: 'Institutional navy,', dim: 'and a colour for each technology.' },
    note: 'Gold belongs to NiHPRO®, teal to KARBFiX®, and nothing is decorative. Montserrat is the only typeface.',
    ramp: [
      { hex: '#001a42', step: '900' },
      { hex: '#002d72', step: '800' },
      { hex: '#0170b9', step: '700' },
      { hex: '#4a4a4a', step: '600' },
      { hex: '#6f6f6f', step: '500' },
      { hex: '#949494', step: '400' },
      { hex: '#bcbcbc', step: '300' },
      { hex: '#e4e4e4', step: '200' },
      { hex: '#f5f5f5', step: '100' },
      { hex: '#ffffff', step: '50' },
    ],
    semantic: [
      { hex: '#E0B054', name: 'NiHPRO® gold' },
      { hex: '#00C2CB', name: 'KARBFiX® teal' },
      { hex: '#A97C1E', name: 'Gold, deepened' },
      { hex: '#002D72', name: 'Primary and actions' },
    ],
    type: [
      { face: 'montserrat', weight: 600, name: 'Montserrat SemiBold', use: 'Display, 44px', px: 44, sample: 'Protein For EveryBODY™' },
      { face: 'montserrat', weight: 500, name: 'Montserrat Medium', use: 'Interface, 18px', px: 18, sample: 'Download Brochure' },
      { face: 'montserrat', weight: 400, name: 'Montserrat Regular', use: 'Body, 15px', px: 15, sample: 'We specialize in creating disruptive ingredient technologies that form entirely new categories.' },
    ],
    kit: <NihtekKit />,
    kitNote: 'Rebuilt here from the live pages, in the company’s own colours and words. The comparison can be switched between two properties.',
  },

  outcome: {
    statement: { ink: 'Live, and speaking', dim: 'to the right people.' },
    status: 'The site is live at nihtek.com, with its ingredient pages, partner wall, comparison and brochure download in use.',
    link: { label: 'Visit nihtek.com', href: 'https://nihtek.com' },
    delivered: [
      { label: 'Website', sub: 'Full desktop UI' },
      { label: 'Mobile', sub: 'Every breakpoint' },
      { label: 'Technologies', sub: 'NiHPRO® and KARBFiX®' },
      { label: 'Partner wall', sub: 'Eight brands' },
      { label: 'Certifications', sub: 'Compliance proof' },
      { label: 'Insights hub', sub: 'Video and articles' },
    ],
    carried: [
      { v: '2', l: 'technologies in one system' },
      { v: '8', l: 'partner brands, before the science' },
      { v: '0', l: 'major allergens, stated up front' },
      { v: '100+', l: 'years of expertise made visible' },
    ],
    tellsLabel: 'What it tells the company',
    measures: [
      { metric: 'Brochure downloads per visit', tells: 'Whether the science reads clearly enough to be passed on.' },
      { metric: 'Sample requests by technology', tells: 'Which of the two is easier to understand.' },
      { metric: 'Visits that reach the comparison table', tells: 'Whether buyers get as far as the argument.' },
      { metric: 'Phone visits during trade shows', tells: 'Whether the trade-show layouts are doing their job.' },
    ],
    measuresNote: 'A plan, not a report: these are the numbers the design was built to move. None of them is claimed here.',
    todo: ownerNotes('nihtek', 'outcome'),
  },

  sources: {
    items: [
      'The discovery research for the redesign: eight buyer and partner interviews across three markets, and an audit of the old site.',
      'Product and company facts as NiHTEK® publishes them at nihtek.com: its ingredients, client brands, allergen and dietary marks, manufacturing notes and comparison table.',
    ],
    todo: ownerNotes('nihtek', 'sources'),
  },
};
