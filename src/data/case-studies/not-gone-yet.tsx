import { BrowserFrame } from '../../case-study/art/frames';
import {
  AboutScreen,
  HomeScreen,
  InsideScreen,
  NgyArchitecture,
  NgyAudience,
  NgyDeviceStage,
  NgyFlow,
  NgyMobileRow,
  NgyResearch,
  NgyRoleDevices,
  NgyWireframes,
  StoryScreen,
} from '../../case-study/art/notGoneYet';
import {
  IconArticles,
  IconBook,
  IconDesktop,
  IconMail,
  IconMobile,
  IconTeam,
} from '../../case-study/art/primitives';
import type { CaseStudy } from '../../types/caseStudy';

export const notGoneYet: CaseStudy = {
  slug: 'not-gone-yet',
  studio: 'RECREATION',
  label: 'Not Gone Yet Case study',
  role: 'UI & Web Design',
  site: 'recreationstudio.in',
  /* From the live site: the signal yellow on every CTA, deepened for white slides. */
  accent: '#FBD457',
  accentInk: '#8A6A00',
  slides: [
    {
      kind: 'hero',
      titleLines: ['Not Gone', 'Yet'],
      tagline: 'A memoir of stroke, survival, and the uneven road back — Australia',
      chips: ['Book Website', 'Memoir', 'Personal Brand', 'Emotional UX', 'Conversion Design'],
      meta: [
        { k: 'Main Role', v: 'UI/UX Design Lead' },
        { k: 'Duration', v: '6 Weeks' },
        { k: 'Project Type', v: 'Author Website' },
      ],
      art: (
        <BrowserFrame url="notgoneyet.au">
          <HomeScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'overview',
      title: 'Project Overview',
      titlePos: 'br',
      skills: [
        'Book Website Design',
        'Personal Brand Design',
        'Emotional UX',
        'Conversion Design',
        'Editorial Layout',
        'Responsive Design',
        'Author Platform',
        'SEO Architecture',
      ],
      about: [
        '“Not Gone Yet” is Dr Ramandeep “Bobby” Chaggar’s memoir about surviving a stroke and rebuilding an identity that no longer fit the old shape — written by a working doctor who became the patient.',
        'The site had one job and one conversion: make a stranger believe the book is honest, then send them to Amazon. A generic author template would have failed on the first half, so the whole thing was built around the book’s own emotional register instead.',
      ],
      achieved: [
        'A site that reads like the book — dark, warm, and unsentimental',
        'The story told in four chapters before a single sales line appears',
        'Four distinct readerships named on the page, not assumed',
        'Real lines from the memoir used as pull-quote moments',
        'An EKG motif running through the site as a quiet recovery metaphor',
        'A free first chapter as the low-commitment route to a sale',
        'SEO architecture around what survivors and caregivers actually search',
      ],
      responsibilities: [
        'Built the visual identity from the book cover — near-black, cream, signal yellow',
        'Designed the hero around the cover itself, with a dual CTA',
        'Structured the story into four beats before any commercial ask',
        'Designed the About the Author section around ongoing recovery, not a finished arc',
        'Created the pull-quote system using real lines from the manuscript',
        'Built the blog architecture for survivor and caregiver search traffic',
      ],
      info: [
        { k: 'Project Type:', v: 'Author / Book Website' },
        { k: 'Genre:', v: 'Memoir · Stroke Recovery' },
        { k: 'Client:', v: 'Dr Ramandeep “Bobby” Chaggar' },
        { k: 'Location:', v: 'Australia' },
        { k: 'Status:', v: 'Live in production' },
      ],
      live: {
        label: 'See it running',
        note: 'The full experience, live and selling the book.',
        url: 'notgoneyet.au',
      },
      art: (
        <BrowserFrame url="notgoneyet.au/whats-inside">
          <InsideScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'role',
      title: 'My Role',
      titlePos: 'tl',
      statement:
        'As UI/UX Design Lead I designed this from scratch — an author platform built to carry the emotional weight of the memoir and still do the commercial job of selling it.',
      highlights: ['carry the emotional weight', 'still do the commercial job'],
      bullets: [
        'Pulled the entire palette and register out of the book cover itself',
        'Designed the hero around the cover, with Kindle and paperback routes side by side',
        'Sequenced the story into four beats so the ask arrives after the trust does',
        'Designed the author section around a recovery still in progress, not a tidy ending',
        'Built the pull-quote system from real lines in the manuscript',
        'Structured the blog around what survivors and caregivers actually type into search',
      ],
      art: <NgyRoleDevices />,
    },

    { kind: 'art', tone: 'dark', art: <NgyDeviceStage /> },

    {
      kind: 'quote',
      tone: 'dark',
      title: 'Key Research Insights',
      titlePos: 'bc',
      quote:
        'Readers in this category are afraid of two things: toxic positivity and a stranger’s misery. They are scanning for evidence that the author actually went through it and is not going to lie about how it went. Honesty is the conversion mechanism — everything else is decoration.',
      art: <NgyResearch />,
    },

    {
      kind: 'audience',
      tone: 'dark',
      title: 'Target Audience',
      titlePos: 'bl',
      left: 'Survivors rebuilding',
      center: 'One book, four readerships',
      right: 'Carers holding it together',
      art: <NgyAudience />,
    },

    {
      kind: 'personas',
      title: 'Personas & Empathy Maps',
      titlePos: 'bl',
      note:
        'Stroke-community research and memoir competitor analysis produced two readers who arrive at 2am from very different places.',
      personas: [
        {
          name: 'Ian, 57',
          role: 'Eight months post-stroke',
          about:
            'Back at home, not back at work. Rehab has plateaued and everyone around him has quietly moved on. Looking for someone who will describe this accurately.',
          thinks: '“Did they actually go through it, or is this another inspirational fable?”',
          does: 'Reads on a phone, late, alone.',
          feels: 'Tired of being told how well he is doing.',
          pain: 'Every recovery book ends in a triumph he does not recognise.',
        },
        {
          name: 'Priya, 34',
          role: 'Caring for a parent',
          about:
            'Her father had a stroke four months ago. She is coordinating rehab, work and a household, and nobody has written anything for her.',
          thinks: '“Is there anything in here for the person doing the caring?”',
          does: 'Searches caregiver forums, follows links out.',
          feels: 'Exhausted and largely invisible.',
          pain: 'Recovery content is addressed entirely to the patient.',
        },
      ],
    },

    { kind: 'art', title: 'Site Architecture', titlePos: 'bl', art: <NgyArchitecture /> },
    { kind: 'art', title: 'Conversion Flow', titlePos: 'bl', art: <NgyFlow /> },

    {
      kind: 'art',
      title: 'Concept & Wireframes',
      titlePos: 'tl',
      sub: 'The order of the story beats was settled at low fidelity, before anything was styled.',
      art: <NgyWireframes />,
    },

    {
      kind: 'system',
      title: 'Style & System',
      titlePos: 'bl',
      note: 'The palette is the book cover — near-black, cream, and the yellow that carries every CTA.',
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
        { name: 'Poppins ExtraBold · display', size: '44px' },
        { name: 'Poppins SemiBold · UI', size: '18px' },
        { name: 'Poppins Regular · body', size: '15px' },
      ],
      specimen: ['AaBbCcDdEeFfGgHhIiJjKkLlMm', 'NnOoPpQqRrSsTtUuVv', 'WwXxYyZz'],
      specimenFace: 'sans',
    },

    {
      kind: 'panels',
      title: 'Desktop UI Snaps',
      titlePos: 'bc',
      sub: 'Final screens, across every key page and breakpoint.',
      panels: [
        {
          label: 'Homepage — the cover does the selling',
          art: (
            <BrowserFrame url="notgoneyet.au">
              <HomeScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'The story — four beats before any commercial ask',
          art: (
            <BrowserFrame url="notgoneyet.au/story">
              <StoryScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'panels',
      title: 'Substance & Author',
      titlePos: 'bc',
      panels: [
        {
          label: 'What’s inside — the chapters, stated plainly',
          art: (
            <BrowserFrame url="notgoneyet.au/whats-inside">
              <InsideScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'About Bobby — a recovery still in progress',
          art: (
            <BrowserFrame url="notgoneyet.au/about-bobby">
              <AboutScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'art',
      title: 'Mobile UI Snaps',
      titlePos: 'br',
      art: <NgyMobileRow />,
      note: 'This book is found at 2am on a phone, in bed — that is the primary breakpoint, not a fallback.',
    },

    {
      kind: 'bento',
      title: 'Integrated Features',
      titlePos: 'br',
      cards: [
        {
          eye: 'Emotional UX',
          title: 'The site reads like the book',
          desc: 'Near-black ground, warm cream type, and the cover’s yellow on every action. The register was set by the manuscript, not by an author-website template — which is the whole reason a stranger believes it.',
          wide: true,
        },
        {
          eye: 'Narrative Sequence',
          title: 'Story first, ask second',
          desc: 'Four chapters — before, the stroke, rehab, the new normal — run before any commercial line. Trust has to arrive before the buy button means anything.',
        },
        {
          eye: 'Audience Design',
          title: 'Four readerships, named',
          desc: 'Survivors, family caregivers, healthcare workers and anyone rebuilding are each addressed on the page, instead of assuming every visitor is the patient.',
        },
        {
          eye: 'Conversion',
          title: 'A free first chapter carries the sale',
          desc: 'Asking a grieving stranger for $18 is a big ask; asking them to read one chapter is not. The sample is the real conversion step, and the Amazon buttons close what it opens.',
          wide: true,
        },
        {
          eye: 'Visual Motif',
          title: 'An EKG line, running quietly through',
          desc: 'A heartbeat trace threads the story section — the only piece of metaphor the design allows itself.',
        },
        {
          eye: 'Search Architecture',
          title: 'Written for what people actually type',
          desc: 'The blog targets “life after stroke”, “invisible illness”, “caring for a stroke survivor” — the searches that happen at 2am.',
        },
        {
          eye: 'Responsive Design',
          title: 'A phone in a dark room',
          desc: 'Contrast, line length and tap targets were resolved for one-handed reading in bed before anything was checked on a desktop.',
        },
      ],
    },

    {
      kind: 'stats',
      title: 'Outcomes',
      titlePos: 'bl',
      stats: [
        { val: '1', lbl: 'Conversion goal, uncompromised' },
        { val: '4', lbl: 'Readerships addressed by name' },
        { val: '2', lbl: 'Buy routes — Kindle & paperback' },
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
        { label: 'Book Showcase', sub: 'Cover + dual CTA', art: <IconBook /> },
        { label: 'Author Platform', sub: 'About Bobby', art: <IconTeam /> },
        { label: 'Blog', sub: 'SEO architecture', art: <IconArticles /> },
        { label: 'Mailing List', sub: 'Chapter one', art: <IconMail /> },
      ],
    },

    {
      kind: 'thankYou',
      title: 'Thank You',
      titlePos: 'center',
      metas: [
        'Not Gone Yet · Dr Ramandeep “Bobby” Chaggar · Australia',
        'Book Website · Memoir · Personal Brand · ReCreation Studio',
      ],
      links: [
        { label: 'View Live Website →', href: 'https://notgoneyet.au', variant: 'primary' },
        { label: 'Start a Similar Project', href: '/contact', variant: 'ghost' },
      ],
    },
  ],
};
