import { NgyKit } from '../../case-study/art/kits';
import { NgyFlowBoard, NgyRoadmapBoard, NgySiteMap, NgyWireframeBoard } from '../../case-study/art/notGoneYet';
import type { Study, StudyImage } from '../../types/study';
import { ownerNotes } from './ownerNotes';

/**
 * Not Gone Yet, in the v5 case-study format.
 *
 * Facts come from the studio's original case study (the slide deck, archived
 * in `archive/v4-unused/src/data/case-studies/not-gone-yet.tsx`) and the live
 * site, read on 2026-12-22. The deck also described a free first chapter, a
 * blog and a mailing list; none is on the live site, so none is claimed here.
 * What only the owner can add is a `todo`, shown on the dev server and
 * compiled out of the build.
 */
const S = 'work/case-studies/not-gone-yet';

const shot = (name: string, w: number, h: number, alt: string, label?: string): StudyImage => ({
  src: `${S}/${name}.webp`,
  w,
  h,
  alt,
  label,
});

const D = {
  hero: shot('d01', 1600, 832, 'The Not Gone Yet homepage: the title in white and yellow beside the book cover, with Buy on Amazon and Read Bobby’s Story', 'The first screen'),
  gap: shot('d02', 1600, 832, 'Section two: The Part of Recovery Your Doctors Aren’t Teaching You', 'The gap'),
  origin: shot('d03', 1600, 834, 'Section three: From Peak Health to Complete Paralysis in One Night, with a portrait of Dr Bobby Chaggar', 'The origin'),
  recognition: shot('d04', 1600, 768, 'Section four: Does Any of This Sound Familiar? with five statements', 'Recognition'),
  contents: shot('d05', 1600, 828, 'Section five: What You’ll Discover in Not Gone Yet', 'The contents'),
  proof: shot('d06', 1600, 766, 'Section six: 6.5 km walked daily, 17 days to breakthrough, 1 dream achieved, above a photo of Bobby on a motorcycle with a sidecar', 'The proof'),
  author: shot('d07', 1600, 826, 'Section seven: About Dr Bobby Chaggar, stroke survivor, veterinary surgeon and recovery advocate', 'The author'),
  action: shot('d08', 1600, 834, 'Section nine: You Survived Your Stroke, with one Buy on Amazon button beside the book', 'Take action'),
};

const M = {
  hero: shot('m01', 211, 472, 'The first screen on a phone', 'The first screen'),
  gap: shot('m02', 220, 478, 'The gap section on a phone', 'The gap'),
  origin: shot('m03', 213, 474, 'The origin story on a phone', 'The origin'),
  recognition: shot('m05', 220, 478, 'The five statements on a phone', 'Recognition'),
  contents: shot('m06', 217, 478, 'What the book holds, on a phone', 'The contents'),
  proof: shot('m07', 220, 476, 'The motorcycle photo and quote on a phone', 'The proof'),
  author: shot('m08', 216, 480, 'The author section on a phone', 'The author'),
  action: shot('m09', 217, 476, 'The closing call to action on a phone', 'Take action'),
};

const Q = {
  ian: { who: 'Ian, eight months post-stroke', text: 'Did they actually go through it, or is this another inspirational fable?' },
  priya: { who: 'Priya, caring for a parent', text: 'Is there anything in here for the person doing the caring?' },
  ianPain: { who: 'Ian’s pain point', text: 'Every recovery book ends in a triumph he does not recognise.', plain: true },
  priyaPain: { who: 'Priya’s pain point', text: 'Recovery content is addressed entirely to the patient.', plain: true },
};

export const ngyStudy: Study = {
  slug: 'not-gone-yet',
  accent: '#FBD457',
  accentInk: '#8A6A00',

  cover: {
    meta: ['Book website', 'Memoir, stroke recovery', 'Melbourne, Australia', '6 weeks'],
    statement: { ink: 'A stranger’s memoir,', dim: 'believed before it is bought.' },
    lead: '“Not Gone Yet” is Dr Ramandeep “Bobby” Chaggar’s memoir of a stroke that paralysed the left side of his body in one night, and of rebuilding a life that no longer fitted the old shape. The site had one job: make a stranger believe the book is honest, then send them to Amazon. An ordinary author template would have failed at the first half.',
    summary:
      'The brief: one page and one conversion. Carry the weight of the memoir, speak to survivors and the people caring for them, and still sell the book.',
    role: {
      title: 'Our role',
      body: 'UI/UX design lead, from scratch: the visual identity drawn from the book cover, the order of the story, every section of the page, the author section, and the phone layouts most readers will meet first.',
    },
    screen: D.author,
    phone: M.hero,
    facts: [
      { v: '1', l: 'Conversion goal' },
      { v: '9', l: 'Sections, one page' },
      { v: '2', l: 'Formats: Kindle, paperback' },
    ],
  },

  problem: {
    statement: { ink: 'Would a stranger', dim: 'believe it?' },
    intro: 'Readers in this category are afraid of two things: toxic positivity, and a stranger’s misery. Four problems followed from that.',
    points: [
      {
        title: 'Recovery books have cried wolf',
        body: 'Readers scan for evidence that the author really went through it and is not going to lie about how it went. Honesty is the conversion mechanism; everything else is decoration.',
        quote: Q.ian,
      },
      {
        title: 'The carer is invisible',
        body: 'Almost everything written about stroke speaks to the patient. The person coordinating rehab, work and a household finds nothing with their name on it.',
        quote: Q.priya,
      },
      {
        title: 'The ask can arrive too early',
        body: 'A page that opens with chapters and prices is selling to someone who has not decided to trust it yet.',
      },
      {
        title: 'It is found at 2am, on a phone',
        body: 'The reader is in bed, in the dark, holding a phone in one hand. For them a long funnel or a glaring white page is a reason to stop.',
      },
    ],
    numbers: [
      { v: '1', l: 'night from peak health to paralysis' },
      { v: '17', l: 'days to the breakthrough' },
      { v: '6.5 km', l: 'walked every day now' },
      { v: '15', l: 'years a veterinary surgeon, before' },
    ],
  },

  answers: {
    statement: { ink: 'Six answers,', dim: 'told in the book’s own voice.' },
    intro: 'The page is numbered like a book, and each section answers a doubt the last one left open.',
    items: [
      {
        title: 'It looks like the book',
        body: 'Near-black ground, warm cream type and the cover’s yellow on every action. The cover itself stands on the first screen, so the site and the object feel like one thing.',
        fixes: 'an author template that could sell anything',
        decision: 'dec-1',
        image: D.hero,
      },
      {
        title: 'The story before the contents',
        body: 'The gap, the origin and the recognition come first. What the book teaches arrives fifth, once there is a reason to care.',
        answers: 'Did they actually go through it?',
        decision: 'dec-2',
        image: D.origin,
      },
      {
        title: 'Five sentences to nod at',
        body: 'A list of plain statements lets readers recognise themselves. The fifth is written for the carer.',
        answers: 'Is there anything in here for the person doing the caring?',
        decision: 'dec-3',
        image: D.recognition,
      },
      {
        title: 'Proof you can picture',
        body: 'Three figures and one photograph: 6.5 km a day, seventeen days, and a motorcycle with a sidecar. Nothing is rounded up into a miracle.',
        fixes: 'a triumph nobody recognises',
        decision: 'dec-4',
        image: D.proof,
      },
      {
        title: 'One book, one button',
        body: 'A yellow button in the header, on the first screen and at the close. Everything on the page leads to it, and it leads to Amazon.',
        fixes: 'a page with five things to click',
        decision: 'dec-5',
        image: D.action,
      },
      {
        title: 'Made for a dark room',
        body: 'Contrast, line length and tap targets were resolved for one-handed reading in bed before anything was checked on a desktop.',
        fixes: 'a bright page at 2am',
        decision: 'dec-6',
        image: M.hero,
      },
    ],
    glance: [
      { k: 'Client', v: 'Dr Ramandeep “Bobby” Chaggar' },
      { k: 'Location', v: 'Melbourne, Australia' },
      { k: 'Genre', v: 'Memoir, stroke recovery' },
      { k: 'Role', v: 'UI/UX design lead' },
      { k: 'Duration', v: '6 weeks' },
      { k: 'Type', v: 'Book website' },
      { k: 'Status', v: 'Live in production' },
      { k: 'Sold on', v: 'Amazon, Kindle and paperback' },
      { k: 'Skills', v: 'Book website design, personal brand, emotional UX, editorial layout, conversion, responsive' },
      { k: 'Delivered', v: 'Website, mobile, book showcase, author platform' },
    ],
  },

  research: {
    statement: { ink: 'What makes a reader', dim: 'trust a stranger’s story.' },
    intro: 'Research in stroke communities and an analysis of competing memoirs came before any design.',
    methods: [
      { title: 'Stroke-community research', body: 'What survivors and carers write to each other, and what they say about the books they were given.' },
      { title: 'Memoir competitor analysis', body: 'How other recovery memoirs present themselves, and where readers stop believing them.' },
    ],
    questionsLabel: 'What they need to know',
    questions: [Q.ian, Q.priya],
    findings: [
      {
        insight: 'Readers fear toxic positivity and a stranger’s misery in equal measure.',
        response: 'A dark, warm, unsentimental page taken from the book’s own cover.',
        decision: 'dec-1',
        ref: 1,
      },
      {
        insight: 'They look for evidence that the author went through it.',
        response: 'The night of the stroke, dated and told plainly, before anything about the book.',
        decision: 'dec-2',
        ref: 1,
      },
      {
        insight: 'Recovery content is addressed entirely to the patient.',
        response: 'Carers named twice: in the recognition list and in the section on who the book is for.',
        decision: 'dec-3',
        ref: 1,
      },
      {
        insight: 'Every recovery book ends in a triumph the reader does not recognise.',
        response: 'A recovery shown as still in progress, with figures small enough to believe.',
        decision: 'dec-4',
        ref: 1,
      },
      {
        insight: 'The search happens late, alone, on a phone.',
        response: 'Every section resolved for a phone in a dark room first.',
        decision: 'dec-6',
        ref: 1,
      },
    ],
    synthesis: ['In this category ', 'honesty is the conversion mechanism', '. Everything else on the page is decoration.'],
    todo: ownerNotes('not-gone-yet', 'research'),
  },

  people: {
    statement: { ink: 'Survivors rebuilding,', dim: 'and carers holding it together.' },
    note: 'Two readers who arrive at 2am from very different places.',
    segments: ['Stroke survivors', 'Family caregivers', 'Anyone rebuilding after a health crisis'],
    personas: [
      {
        name: 'Ian, 57',
        role: 'Eight months post-stroke',
        about: 'Back at home, not back at work. Rehab has plateaued and everyone around him has quietly moved on. Looking for someone who will describe this accurately.',
        thinks: 'Did they actually go through it, or is this another inspirational fable?',
        does: 'Reads on a phone, late, alone.',
        feels: 'Tired of being told how well he is doing.',
        pain: 'Every recovery book ends in a triumph he does not recognise.',
      },
      {
        name: 'Priya, 34',
        role: 'Caring for a parent',
        about: 'Her father had a stroke four months ago. She is coordinating rehab, work and a household, and nobody has written anything for her.',
        thinks: 'Is there anything in here for the person doing the caring?',
        does: 'Searches caregiver forums, follows links out.',
        feels: 'Exhausted, and largely invisible.',
        pain: 'Recovery content is addressed entirely to the patient.',
      },
    ],
  },

  blueprint: {
    statement: { ink: 'The order of the story', dim: 'settled before its look.' },
    deliverables: [
      { label: 'Page structure', sub: 'Nine sections, one page' },
      { label: 'Conversion flow', sub: 'Five stages, one button' },
      { label: 'Wireframes', sub: 'Eight key screens' },
      { label: 'Visual identity', sub: 'From the book cover' },
    ],
    rows: [
      { title: 'Project roadmap', count: 'Four phases, then the numbers to watch', caption: 'Six weeks in all: what each phase did, and what it left behind.', open: true, node: <NgyRoadmapBoard /> },
      { title: 'Page structure', count: 'Nine sections, five jobs', caption: 'The numbers are the ones on the live page. Grouped by job, they show how much of the page earns trust before it asks for anything.', open: true, node: <NgySiteMap /> },
      { title: 'Conversion flow', count: 'Five stages', caption: 'The questions in the middle are the reader’s own.', node: <NgyFlowBoard /> },
      { title: 'Concept and wireframes', count: 'Eight screens', caption: 'The order of the beats was settled at low fidelity, before anything was styled.', node: <NgyWireframeBoard /> },
    ],
    todo: ownerNotes('not-gone-yet', 'blueprint'),
  },

  decisions: {
    statement: { ink: 'Six decisions,', dim: 'each about being believed.' },
    items: [
      {
        id: 'dec-1',
        tag: 'Identity',
        title: 'Take the design from the book cover',
        call: 'The palette and the register come straight off the cover: near-black, cream, and a signal yellow kept for actions and the words that matter. The book itself stands on the first screen, tall and slightly turned.',
        images: [{ ...D.hero, label: 'The first screen: title, promise, two buttons and the book.' }],
        friction: Q.ianPain,
        why: [
          { text: 'Readers fear toxic positivity. A dark, quiet page says this is not that kind of book before a word is read.', ref: 1 },
          { text: 'Somebody who sees the cover on Amazon after the site should feel they are still in the same place.' },
        ],
      },
      {
        id: 'dec-2',
        tag: 'Narrative',
        title: 'Tell the story before the contents',
        call: 'The page is numbered like chapters. The gap in recovery, the night of December 3, 2023, and the reader’s own situation all come before the list of what the book teaches, which arrives fifth.',
        images: [{ ...D.origin, label: 'Section three: the night of the stroke, dated and told plainly.' }, M.origin],
        friction: Q.ian,
        why: [
          { text: 'Trust has to arrive before the buy button means anything.', ref: 1 },
          { text: 'Readers who already know they want the book are not held up: the button is in the header the whole way.' },
        ],
      },
      {
        id: 'dec-3',
        tag: 'Audience',
        title: 'Let readers find themselves in a list',
        call: 'Five plain statements under “Does any of this sound familiar?” cover the slow progress, the lost identity, the shame, the need for proof, and the carer who wants to help.',
        images: [{ ...D.recognition, label: 'Five statements. The last one is for the person doing the caring.' }, M.recognition],
        friction: Q.priyaPain,
        why: [
          { text: 'A page that assumes every visitor is the patient loses Priya in the first paragraph.', ref: 1 },
          { text: 'Recognising your own situation in someone else’s words is stronger evidence than any claim about the book.' },
        ],
      },
      {
        id: 'dec-4',
        tag: 'Honesty',
        title: 'Show a recovery still in progress',
        call: 'The proof is three modest figures and a family photograph. The author section says where Bobby is today, including what he is still working toward.',
        images: [{ ...D.author, label: 'The author, in the present tense, and the photograph behind the third figure.' }, M.proof],
        friction: Q.ianPain,
        why: [
          { text: 'Ian does not recognise triumphs. A daily walk is something he can measure himself against.', ref: 1 },
          { text: 'Leaving the ending open is the most honest thing the page does, and honesty is what sells it.' },
        ],
      },
      {
        id: 'dec-5',
        tag: 'Conversion',
        title: 'One book, one button',
        call: 'Buying the book on Amazon is the page’s one main action. The yellow button sits in the header, on the first screen, under the contents and at the close.',
        images: [{ ...D.action, label: 'The close: one line, one book, one button.' }, M.action],
        friction: { who: 'From the conversion flow', text: 'A reader who has just searched “life after stroke” at 2am will not survive a five-step funnel.', plain: true },
        why: [
          { text: 'A one-product site can afford to repeat itself. It cannot afford to offer a choice.' },
          { text: 'Kindle and paperback are both named beside the button, so the format question never needs a page.' },
        ],
      },
      {
        id: 'dec-6',
        tag: 'Mobile',
        title: 'Design for a phone in a dark room',
        call: 'Contrast, line length and tap targets were resolved for one-handed reading in bed. The first screen and the story sit on a near-black ground, and every section reads on a phone without zooming.',
        images: [{ ...M.hero, label: 'The first screen, the origin story and the contents on a phone.' }, M.origin, M.contents],
        friction: { who: 'From the community research', text: 'This book is found at 2am, on a phone, in bed.', plain: true },
        why: [
          { text: 'Ian reads on a phone, late and alone. That is the main use of the page, not an edge case.', ref: 1 },
          { text: 'A stroke can leave a reader with one good hand. Big targets are the least the page can do.' },
        ],
      },
    ],
    todo: ownerNotes('not-gone-yet', 'decisions'),
  },

  screens: {
    statement: { ink: 'The page, section by section,', dim: 'on desktop and phone.' },
    groups: [
      { label: 'Desktop', images: [D.hero, D.gap, D.origin, D.recognition, D.contents, D.proof, D.author, D.action] },
      { label: 'Phone', images: [M.hero, M.gap, M.origin, M.recognition, M.contents, M.proof, M.author, M.action] },
    ],
  },

  style: {
    statement: { ink: 'The palette is the book cover:', dim: 'near-black, cream, and one yellow.' },
    note: 'The yellow carries every action. A soft blue marks section numbers and nothing else. Poppins runs from the title to the small print.',
    ramp: [
      { hex: '#080c12', step: '900' },
      { hex: '#0d1117', step: '800' },
      { hex: '#151b25', step: '700' },
      { hex: '#252d3a', step: '600' },
      { hex: '#3d4655', step: '500' },
      { hex: '#5a6270', step: '400' },
      { hex: '#8c93a1', step: '300' },
      { hex: '#c2c7d0', step: '200' },
      { hex: '#e8e3d2', step: '100' },
      { hex: '#fefdf8', step: '50' },
    ],
    semantic: [
      { hex: '#FBD457', name: 'Signal yellow' },
      { hex: '#8A6A00', name: 'Yellow, deepened' },
      { hex: '#76A9D4', name: 'Section blue' },
      { hex: '#0D1117', name: 'Page ground' },
    ],
    type: [
      { face: 'sans', weight: 800, name: 'Poppins ExtraBold', use: 'Display, 44px', px: 44, sample: 'Not Gone Yet' },
      { face: 'sans', weight: 600, name: 'Poppins SemiBold', use: 'Interface, 18px', px: 18, sample: 'Read Bobby’s Story' },
      { face: 'sans', weight: 400, name: 'Poppins Regular', use: 'Body, 15px', px: 15, sample: 'You Survived Your Stroke. Now, Here Is the Roadmap to Reclaiming Your Life.' },
    ],
    kit: <NgyKit />,
    kitNote: 'Rebuilt here from the live page, in its own colours and words. The five statements can be ticked.',
  },

  outcome: {
    statement: { ink: 'Live, with one job,', dim: 'and one number to watch.' },
    status: 'The site is live at notgoneyet.au, and the book is on sale on Amazon in Kindle and paperback.',
    link: { label: 'Visit notgoneyet.au', href: 'https://notgoneyet.au' },
    delivered: [
      { label: 'Website', sub: 'Full desktop UI' },
      { label: 'Mobile', sub: 'Every breakpoint' },
      { label: 'Book showcase', sub: 'Cover and two buttons' },
      { label: 'Author platform', sub: 'About Bobby' },
    ],
    carried: [
      { v: '9', l: 'sections, numbered like a book' },
      { v: '1', l: 'conversion goal, uncompromised' },
      { v: '3', l: 'readerships addressed by name' },
      { v: '2', l: 'formats, one button' },
    ],
    tellsLabel: 'What it tells the author',
    measures: [
      { metric: 'Clicks through to Amazon', tells: 'Whether the page earns the sale.' },
      { metric: 'Readers who reach section four', tells: 'Whether the story holds them until they see themselves in it.' },
      { metric: 'Clicks by button position', tells: 'Whether readers decide early, or only after the story.' },
      { metric: 'Phone share after 10pm', tells: 'Whether the dark-room assumption is right.' },
    ],
    measuresNote: 'A plan, not a report: these are the numbers the design was built to move. None of them is claimed here.',
    todo: ownerNotes('not-gone-yet', 'outcome'),
  },

  sources: {
    items: [
      'The discovery research for the site: stroke-community reading and an analysis of competing memoirs.',
      'The author’s story and figures as published at notgoneyet.au: fifteen years as a veterinary surgeon; December 3, 2023; seventeen days; 6.5 km walked daily; Kindle and paperback on Amazon.',
    ],
    todo: ownerNotes('not-gone-yet', 'sources'),
  },
};
