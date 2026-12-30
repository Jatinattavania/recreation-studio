import { UnicornFlowBoard, UnicornRoadmapBoard, UnicornSiteMap, UnicornWireframeBoard } from '../../case-study/art/unicorn';
import { UnicornKit } from '../../case-study/art/unicornKit';
import type { Study, StudyImage } from '../../types/study';
import { ownerNotes } from './ownerNotes';

/**
 * Unicorn Medi Spa, in the v5 case-study format.
 *
 * Every fact comes from material already on file: the studio's original
 * Unicorn case study (the slide deck, archived in
 * `archive/v4-unused/src/data/case-studies/unicorn-medi-spa.tsx`), its
 * research synthesis (the six visitor questions, the pain points and key
 * insights, kept in the previous site's `legacy/` folder), the drawn
 * architecture and flow (`case-study/art/unicorn.tsx`), and the screens of the
 * live site. What only the owner can add (research counts, trade-offs,
 * results) is a `todo`: shown on the dev server, and compiled out of the
 * build, so not even its wording ships.
 */
const S = 'work/case-studies/unicorn-medi-spa';

const shot = (name: string, w: number, h: number, alt: string, label?: string): StudyImage => ({
  src: `${S}/${name}.webp`,
  w,
  h,
  alt,
  label,
});

const D = {
  home: shot('d01', 1600, 834, 'The Unicorn Medi Spa homepage: “Look Better. Feel Better. Trusted Since 1993”, a grid of treatment photos and a consultation form', 'Homepage'),
  treatment: shot('d12', 1600, 756, 'A treatment page for Compounded GLP-1 Injections, with its four promises, an appointment button and the medical note', 'Treatment page'),
  calculator: shot('d04', 1600, 444, 'The Weight Loss Calculator: current weight and goal weight give a projected goal date', 'Weight Loss Calculator'),
  financing: shot('d03', 1600, 442, 'The financing page: a monthly plan in three steps and a payment estimate', 'Financing'),
  provider: shot('d09', 1600, 834, 'A provider profile under the Expert Team heading, with the Weight Loss menu open above it', 'Provider profile'),
  results: shot('d07', 1600, 752, 'The results page: before-and-after photos with each patient’s own words', 'Results'),
};

const M = {
  home: shot('m01', 219, 478, 'The homepage on a phone, with the consultation form on the first screen', 'Homepage and booking'),
  menu: shot('m05-menu', 224, 478, 'The menu on a phone: Weight Loss, Aesthetics and Products, with Book Online second', 'Menu'),
  calculator: shot('m04', 220, 382, 'The Weight Loss Calculator on a phone', 'Calculator'),
  plans: shot('m03', 217, 478, 'Monthly plans on a phone, with a button to estimate the payment', 'Monthly plans'),
  results: shot('m06', 220, 480, 'Patient results on a phone, on the brand pink', 'Results'),
  questions: shot('m08', 220, 482, 'Questions on a phone: topic buttons and answers that open in place', 'Questions'),
};

const Q = {
  first: { who: 'First-time visitors', text: 'What exactly do you offer and is any of it right for me? I can’t figure it out from the homepage.' },
  weight: { who: 'Weight loss patients', text: 'Will this actually work for me? How is this medically different from a regular diet or over-the-counter product?' },
  seekers: { who: 'Healthcare seekers', text: 'Who are the actual doctors and nurses? What are their qualifications? Is this medically supervised?' },
  aesthetic: { who: 'Aesthetic patients', text: 'What is the difference between all these filler and injectable options? How do I know which one I need?' },
  cost: { who: 'Cost-concerned visitors', text: 'How much does this cost? Can I pay over time? I don’t want to call just to find out I can’t afford it.' },
  returning: { who: 'Returning clients', text: 'Can I book online quickly and find my specific provider without digging through the whole site?' },
};

export const unicornStudy: Study = {
  slug: 'unicorn-medi-spa',
  accent: '#EA8BBA',
  accentInk: '#B4557F',

  cover: {
    meta: ['Client website', 'Medical weight loss & aesthetics', 'Las Vegas, Nevada', '14 weeks', '2025'],
    statement: { ink: 'Thirty years of clinical credibility,', dim: 'readable in five seconds.' },
    lead: 'Unicorn Medical Weight Loss & Medi Spa has served Las Vegas since 1993: a 4.8★ Google rating, eight board-certified providers and more than twenty treatments. None of it reached the screen. We redesigned the site so that trust is settled before the first line of copy is read, and every path ends in a booked consultation.',
    summary:
      'A complete redesign: turn first-time visitors into booked consultations, make a sprawling service catalogue navigable, and establish trust before a patient ever picks up the phone.',
    role: {
      title: 'Our role',
      body: 'UI/UX design lead, from discovery to a live production site: the audit, the information architecture, every page and component in Figma, the Weight Loss Calculator, the responsive system, and every review cycle with the clinic team. We handed off production-ready designs and supported the WordPress and Elementor build.',
    },
    screen: D.treatment,
    phone: M.results,
    facts: [
      { v: '4.8★', l: 'Google rating' },
      { v: '1993', l: 'Serving Las Vegas since' },
      { v: '8', l: 'Board-certified providers' },
    ],
  },

  problem: {
    statement: { ink: 'A clinic whose credibility', dim: 'never reached the screen.' },
    intro:
      'We began with an audit of the old site and mapped every drop-off in the booking path. Four problems stood between a visitor and a booked consultation.',
    points: [
      {
        title: 'Trust lived off the screen',
        body: 'Thirty years of practice, a 4.8★ rating and eight board-certified providers, none of it visible where a visitor decides. The old site led with a list of services, when credentials convince faster than any marketing copy.',
        quote: Q.seekers,
      },
      {
        title: 'Twenty treatments, no way in',
        body: 'More than twenty treatments across weight loss and aesthetics, with no word on which one suits whom. A catalogue that size reads as decision paralysis, not choice.',
        quote: Q.aesthetic,
      },
      {
        title: 'The price was behind a phone call',
        body: 'No pricing and no way to pay over time anywhere on the site. Cost anxiety ended more sessions than any design flaw: visitors left when they could not find pricing fast.',
        quote: Q.cost,
      },
      {
        title: 'Booking was hard on a phone',
        body: 'More than 65% of visits arrive on a phone, where the old booking experience was poor. Returning clients could not book quickly or find their own provider without digging.',
        quote: Q.returning,
      },
    ],
    numbers: [
      { v: '30+', l: 'years in practice' },
      { v: '20+', l: 'treatments to choose from' },
      { v: '65%+', l: 'of visits arrive on a phone' },
      { v: '6s', l: 'to decide whether to trust a clinic' },
    ],
  },

  answers: {
    statement: { ink: 'Six answers,', dim: 'one for every question.' },
    intro:
      'Visitors arrived with six questions the old site could not answer. The redesign answers each one where it is asked, and every path ends in a booked consultation.',
    items: [
      {
        title: 'The whole offer in five seconds',
        body: 'The rating, the providers and the history sit above the fold, beside a consultation form. A first-time visitor knows what the clinic is before reading a line.',
        answers: 'What exactly do you offer?',
        decision: 'dec-1',
        image: D.home,
      },
      {
        title: 'Three paths, two clicks',
        body: 'Twenty treatments sorted into three paths: Weight Loss, Aesthetics and Products. Any treatment is two clicks from any page, and each treatment page says what it is, who it suits and how to book.',
        answers: 'How do I know which one I need?',
        decision: 'dec-2',
        image: D.treatment,
      },
      {
        title: 'The price before the phone call',
        body: 'A Buy Now, Pay Later page with an integrated PatientFi calculator: apply in minutes, use the funds the same day, pay monthly.',
        answers: 'Can I pay over time?',
        decision: 'dec-3',
        image: D.financing,
      },
      {
        title: 'A plan, not a pitch',
        body: 'The Weight Loss Calculator turns a current weight and a goal weight into a projected goal date on the spot, then hands off to booking.',
        answers: 'Will this actually work for me?',
        decision: 'dec-4',
        image: D.calculator,
      },
      {
        title: 'The people, by name',
        body: 'Eight full provider profiles with names, qualifications and specialisms stated up front: the fastest trust signal a clinic has.',
        answers: 'Who are the actual doctors and nurses?',
        decision: 'dec-5',
        image: D.provider,
      },
      {
        title: 'Booking built for the thumb',
        body: 'Every layout was resolved at 390px before 1440px: thumb-friendly buttons, one-tap booking and the consultation form on the first screen.',
        answers: 'Can I book online quickly?',
        decision: 'dec-6',
        image: M.home,
      },
    ],
    glance: [
      { k: 'Client', v: 'Unicorn Medical Weight Loss & Medi Spa' },
      { k: 'Location', v: 'Las Vegas, Nevada' },
      { k: 'Industry', v: 'Medical weight loss & aesthetics' },
      { k: 'Role', v: 'UI/UX design lead' },
      { k: 'Duration', v: '14 weeks' },
      { k: 'Year', v: '2025' },
      { k: 'Type', v: 'Client website' },
      { k: 'Status', v: 'Live in production' },
      { k: 'Build', v: 'WordPress and Elementor, from our hand-off' },
      { k: 'Tools', v: 'Figma' },
      { k: 'Skills', v: 'UI design, web design, healthcare UX, conversion, responsive' },
      { k: 'Delivered', v: 'Website, mobile, calculator, financing, team profiles, health library' },
    ],
  },

  research: {
    statement: { ink: 'Patients, competitors and the data,', dim: 'before any design.' },
    intro:
      'Patient interviews, competitor audits, heatmap analysis and the old site’s Google Analytics were collected and synthesised before any design work began.',
    methods: [
      { title: 'Patient interviews', body: 'What patients needed to know before they would book, in their own words.' },
      { title: 'Competitor audits', body: 'How other clinics present their treatments, providers and prices.' },
      { title: 'Heatmap analysis', body: 'Where visitors looked, scrolled and stopped on the old site.' },
      { title: 'Google Analytics', body: 'Where sessions came from, where they ended, and on which devices.' },
      { title: 'UX audit', body: 'Every page of the old site, and every drop-off in the booking path.' },
    ],
    questions: [Q.first, Q.weight, Q.seekers, Q.aesthetic, Q.cost, Q.returning],
    findings: [
      {
        insight: 'Visitors decide whether to trust a clinic within six seconds, before reading any body copy.',
        response: 'The rating, the providers and the history above the fold on every key page.',
        decision: 'dec-1',
        ref: 1,
      },
      {
        insight: 'Service overload causes decision paralysis.',
        response: 'Twenty treatments in three paths, each two clicks from any page.',
        decision: 'dec-2',
        ref: 1,
      },
      {
        insight: 'Cost anxiety ends more sessions than any design flaw.',
        response: 'A financing page with three steps and a payment estimate.',
        decision: 'dec-3',
        ref: 1,
      },
      {
        insight: 'Team credentials build trust faster than any marketing copy.',
        response: 'A full profile for each of the eight providers.',
        decision: 'dec-5',
        ref: 1,
      },
      {
        insight: 'Medical framing separates the clinic from a regular spa.',
        response: 'Treatment pages that state the medical supervision, down to the bloodwork a programme requires.',
        ref: 1,
      },
      {
        insight: 'Booking on a phone was poor, and more than 65% of visits arrive on one.',
        response: 'Every layout resolved at 390px first, with one-tap booking.',
        decision: 'dec-6',
        ref: 3,
      },
    ],
    synthesis: [
      'The whole design had to lead with ',
      'credibility signals, not service lists',
      '. Every decision below was made with that at the centre.',
    ],
    todo: ownerNotes('unicorn-medi-spa', 'research'),
  },

  people: {
    statement: { ink: 'Two patients,', dim: 'one front door.' },
    note: 'Two audiences arrive with different questions and different fears, and one homepage has to bring both to a consultation.',
    segments: ['Weight-loss patients, 35 to 60', 'Aesthetics clients, 25 to 45'],
    personas: [
      {
        name: 'Denise, 48',
        role: 'Medical weight loss patient',
        about: 'Has tried commercial diet programmes twice and stopped. Wants to know this is medically different, and supervised by an actual physician.',
        thinks: 'Will this work for me, or is it another diet?',
        does: 'Researches for weeks before contacting anyone.',
        feels: 'Sceptical, and quietly embarrassed to ask about cost.',
        pain: 'No pricing anywhere: she has to call to find out if she can afford to begin.',
      },
      {
        name: 'Marcus, 31',
        role: 'First-time aesthetics client',
        about: 'Booking his first injectable treatment. Comparing three Las Vegas clinics on his phone and cannot tell the medical ones from the spas.',
        thinks: 'Who is actually holding the needle, and what are they qualified in?',
        does: 'Compares providers on mobile, late at night.',
        feels: 'Nervous about a bad result more than about price.',
        pain: 'Twenty treatment names with no explanation of which one he needs.',
      },
    ],
  },

  blueprint: {
    statement: { ink: 'Every path played out', dim: 'before a pixel was styled.' },
    deliverables: [
      { label: 'UX audit', sub: 'Every page and drop-off' },
      { label: 'Site architecture', sub: 'Six groups in three paths' },
      { label: 'Conversion flow', sub: 'Five stages to a booking' },
      { label: 'Wireframes', sub: 'Eight key screens' },
      { label: 'Calculator', sub: 'Inputs, projection, hand-off' },
      { label: 'Design system', sub: 'In the Figma file' },
    ],
    rows: [
      { title: 'Project roadmap', count: 'Four phases, then the numbers to watch', caption: 'Fourteen weeks in all: what each phase did, and what it left behind.', open: true, node: <UnicornRoadmapBoard /> },
      {
        title: 'Site architecture',
        count: 'Six groups, three endpoints',
        caption: 'Three mega-menu categories, Weight Loss, Aesthetics and Products, each with clear sub-groupings.',
        open: true,
        node: <UnicornSiteMap />,
      },
      {
        title: 'Conversion flow',
        count: 'Five stages',
        caption: 'Every path ends in a booked consultation.',
        node: <UnicornFlowBoard />,
      },
      {
        title: 'Concept and wireframes',
        count: 'Eight screens',
        caption: 'Every plausible path was played out at low fidelity before a single pixel was styled.',
        node: <UnicornWireframeBoard />,
      },
      {
        title: 'The system in the working file',
        count: 'Figma',
        caption:
          'The Design System page in the project’s Figma file: Playfair Display and Poppins as a type scale, the main colours with their shades, the logo and monogram, the colour ramps, the article and gift-card components, and the buttons.',
        image: {
          src: `${S}/figma-system.webp`,
          alt: 'The Design System page of the Unicorn Medi Spa Figma file: type scale, colours and shades, logo and monogram, colour ramps, article and gift cards, and buttons',
          w: 2445,
          h: 1126,
        },
      },
    ],
    todo: ownerNotes('unicorn-medi-spa', 'blueprint'),
  },

  decisions: {
    statement: { ink: 'Six decisions,', dim: 'each traced to the research.' },
    items: [
      {
        id: 'dec-1',
        tag: 'Trust',
        title: 'Lead with credibility, not the service list',
        call: 'The rating, the providers and the since-1993 history sit above the fold on every key page, beside a consultation form, so trust is established before the first line of copy is read.',
        images: [{ ...D.home, label: 'The homepage: the history in the headline, the treatments in pictures and the consultation form on the first screen.' }],
        friction: Q.first,
        why: [
          { text: 'Healthcare visitors decide whether to trust a clinic within six seconds, before reading a single line of body copy.', ref: 1 },
          { text: 'The research was blunt: lead with credibility signals, not service lists.', ref: 1 },
        ],
      },
      {
        id: 'dec-2',
        tag: 'Navigation',
        title: 'Three paths for twenty treatments',
        call: 'More than twenty treatments sorted into three mega-menu categories, Weight Loss, Aesthetics and Products, each with clear sub-groupings. Any treatment is reachable in under two clicks from any page, with no dead ends.',
        images: [
          { ...D.treatment, label: 'A treatment page, and the phone menu that reaches it in two taps: Weight Loss, Aesthetics, Products.' },
          M.menu,
        ],
        friction: Q.aesthetic,
        why: [
          { text: 'Service overload causes decision paralysis: twenty names on one list read as paralysis, not choice.', ref: 1 },
          { text: 'Denise researches for weeks and Marcus compares three clinics on his phone. Both need to reach their treatment without hunting.' },
        ],
      },
      {
        id: 'dec-3',
        tag: 'Financing',
        title: 'Answer the price before the phone call',
        call: 'A dedicated Buy Now, Pay Later page with an integrated PatientFi calculator answers the number-one reason visitors did not book. Apply in minutes, use the funds the same day.',
        images: [{ ...D.financing, label: 'The financing page: three steps to a monthly plan, and a payment estimate a tap away.' }, M.plans],
        friction: Q.cost,
        why: [
          { text: 'Cost anxiety ends more sessions than any design flaw; visitors leave when they cannot find pricing fast.', ref: 1 },
          { text: 'The financed price sits before the decision point in the flow on purpose: it removes a question that used to end in a phone call.' },
        ],
      },
      {
        id: 'dec-4',
        tag: 'Personalisation',
        title: 'Turn browsing into a plan',
        call: 'The Weight Loss Calculator takes a current weight and a goal weight and projects a goal date on the spot, says plainly that results vary, and hands off to booking.',
        images: [{ ...D.calculator, label: 'The Weight Loss Calculator: two inputs, a projected goal date, and a plain note that results vary.' }, M.calculator],
        friction: Q.weight,
        why: [
          { text: 'Denise has tried commercial diet programmes twice and stopped. A projection made for her is a different conversation from a sales page.' },
          { text: 'Like the financed price, the calculator sits before the decision point, so a projection leads straight to a consultation.' },
        ],
      },
      {
        id: 'dec-5',
        tag: 'People',
        title: 'Give every provider a page',
        call: 'Eight full provider profiles, with names, qualifications and specialisms stated up front: the fastest trust signal a clinic has, given a page rather than a footnote.',
        images: [{ ...D.provider, label: 'A provider profile: name, specialism and background first. Each of the eight providers has one.' }],
        friction: Q.seekers,
        why: [
          { text: 'Team credentials build trust faster than any marketing copy.', ref: 1 },
          { text: 'Marcus cannot tell the medical clinics from the spas. A named, qualified provider is the difference he is looking for.' },
        ],
      },
      {
        id: 'dec-6',
        tag: 'Mobile',
        title: 'Design at 390px first',
        call: 'Every layout was resolved at 390px before 1440px: thumb-friendly button sizes, one-tap booking, and the consultation form on the first screen.',
        images: [{ ...M.home, label: 'Booking, questions and results on a phone, each resolved at 390px first.' }, M.questions, M.results],
        friction: Q.returning,
        why: [
          { text: 'More than 65% of the clinic’s visits arrive on a phone, where the old booking experience was poor.', ref: 3 },
          { text: 'Marcus compares providers on his phone, late at night: the phone is where the decision is made.' },
        ],
      },
    ],
    todo: ownerNotes('unicorn-medi-spa', 'decisions'),
  },

  screens: {
    statement: { ink: 'Every key page,', dim: 'on desktop and phone.' },
    groups: [
      { label: 'Desktop', images: [D.home, D.treatment, D.calculator, D.financing, D.provider, D.results] },
      { label: 'Phone', images: [M.home, M.menu, M.calculator, M.plans, M.results, M.questions] },
    ],
  },

  style: {
    statement: { ink: 'One pink, one neutral ramp,', dim: 'two grounds.' },
    note: 'Reused across every page and component. Playfair Display carries the headlines; Poppins carries the interface and the body.',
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
      { hex: '#1A1A1A', name: 'Primary and actions' },
    ],
    type: [
      { face: 'serif', weight: 400, name: 'Playfair Display', use: 'Headlines, 44px', px: 44, sample: 'Look Better. Feel Better.' },
      { face: 'sans', weight: 600, name: 'Poppins SemiBold', use: 'Interface, 18px', px: 18, sample: 'Book Your Consultation' },
      {
        face: 'sans',
        weight: 400,
        name: 'Poppins Regular',
        use: 'Body, 15px',
        px: 15,
        sample: 'Advanced weight loss, wellness, and aesthetic treatments with a personalized, medically guided approach.',
      },
    ],
    kit: <UnicornKit />,
    kitNote: 'Rebuilt here from the shipped pages, in the clinic’s own type and colour. The financing steps can be pressed.',
  },

  outcome: {
    statement: { ink: 'Live in production,', dim: 'built to be measured.' },
    status: 'The redesign is live at unicornmedispa.com, built on WordPress and Elementor from our hand-off.',
    link: { label: 'Visit unicornmedispa.com', href: 'https://unicornmedispa.com' },
    delivered: [
      { label: 'Website', sub: 'Full desktop UI' },
      { label: 'Mobile', sub: 'Every breakpoint' },
      { label: 'Calculator', sub: 'Interactive tool' },
      { label: 'Financing', sub: 'Buy Now, Pay Later flow' },
      { label: 'Team profiles', sub: 'Eight providers' },
      { label: 'Health library', sub: '50+ articles' },
    ],
    carried: [
      { v: '4.8★', l: 'Google rating, carried above the fold' },
      { v: '30+', l: 'years of practice, put on the screen' },
      { v: '20+', l: 'treatments in three paths' },
      { v: '50+', l: 'articles in the health library' },
    ],
    tellsLabel: 'What it tells the clinic',
    measures: [
      { metric: 'Consultations booked per visit', tells: 'Whether the homepage turns trust into action.' },
      { metric: 'Clicks to reach a treatment page', tells: 'Whether three paths beat twenty names.' },
      { metric: 'Calculator to consultation', tells: 'Whether a personal projection leads to a booking.' },
      { metric: 'Financing page to application', tells: 'Whether answering the price early keeps the session alive.' },
      { metric: 'Mobile booking completion', tells: 'Whether the 390px-first layouts work where most visits arrive.' },
    ],
    measuresNote: 'A plan, not a report: these are the numbers the design was built to move. None of them is claimed here.',
    todo: ownerNotes('unicorn-medi-spa', 'outcome'),
  },

  sources: {
    items: [
      'The discovery research for the redesign: patient interviews, competitor audits, heatmap analysis and the old site’s Google Analytics, synthesised before design began.',
      'Clinic facts as Unicorn Medical Weight Loss & Medi Spa publishes them: serving Las Vegas since 1993, eight board-certified providers, more than twenty treatments, a 4.8★ Google rating.',
      'Visits by device, from the old site’s Google Analytics.',
    ],
    todo: ownerNotes('unicorn-medi-spa', 'sources'),
  },
};
