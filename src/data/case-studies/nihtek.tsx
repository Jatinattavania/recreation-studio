import { BrowserFrame } from '../../case-study/art/frames';
import {
  HomeScreen,
  InsightsScreen,
  NihtekArchitecture,
  NihtekAudience,
  NihtekDeviceStage,
  NihtekFlow,
  NihtekMobileRow,
  NihtekResearch,
  NihtekRoleDevices,
  NihtekWireframes,
  PartnersScreen,
  TechnologyScreen,
} from '../../case-study/art/nihtek';
import {
  IconArticles,
  IconDesktop,
  IconFlask,
  IconMobile,
  IconShield,
  IconTeam,
} from '../../case-study/art/primitives';
import type { CaseStudy } from '../../types/caseStudy';

export const nihtek: CaseStudy = {
  slug: 'nihtek',
  studio: 'RECREATION',
  label: 'NiHTEK® Case study',
  role: 'UI & Web Design',
  site: 'recreationstudio.in',
  /* From the live site: the gold on its product marks, deepened for small text. */
  accent: '#E0B054',
  accentInk: '#A97C1E',
  slides: [
    {
      kind: 'hero',
      titleLines: ['NiHTEK®'],
      tagline: 'Branded Ingredient Technology for Global Sports Nutrition — B2B',
      chips: ['Web Design', 'Nutrition Science', 'B2B Branding', 'Ingredient Tech', 'Category Creation'],
      meta: [
        { k: 'Main Role', v: 'UI/UX Design Lead' },
        { k: 'Duration', v: '11 Weeks' },
        { k: 'Project Type', v: 'Client Website' },
      ],
      art: (
        <BrowserFrame url="nihtek.com">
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
        'B2B Brand Application',
        'Science Communication',
        'Trust Architecture',
        'Video-led Content',
        'Responsive Design',
        'Information Design',
        'Category Positioning',
      ],
      about: [
        'NiHTEK® — Nature’s Innovative Health Technologies — develops patent-pending branded ingredients, NiHPRO® and KARBFiX®, sold to global sports nutrition manufacturers rather than to consumers.',
        'The science was genuinely category-defining; the website read like a supplement brand. The brief was to reposition NiHTEK as a science-led ingredient technology company, and to make dense food science legible to buyers who are not scientists.',
      ],
      achieved: [
        'Repositioned from supplement brand to science-led ingredient technology',
        'Two branded technologies given their own architecture — NiHPRO® and KARBFiX®',
        'Ingredient science translated for buyers who are not chemists',
        'A global partner wall placed before the science, not after it',
        'Certifications and manufacturing proof surfaced as a first-class section',
        'A video-led insights hub positioning the PhD team as category authorities',
        'Every path ends at a brochure, a sample, or a call — never a cart',
      ],
      responsibilities: [
        'Audited the old site for where buyers dropped off before understanding the science',
        'Rebuilt the IA around two branded technology lines instead of a product list',
        'Designed the homepage, technology explainers, partner wall and insights hub',
        'Created the certifications and manufacturing proof system',
        'Designed the three-step explainer pattern that carries the science on every page',
        'Built the mobile-first responsive system for trade-show floor browsing',
      ],
      info: [
        { k: 'Project Type:', v: 'B2B Website Design' },
        { k: 'Industry:', v: 'Nutrition Technology · Ingredients' },
        { k: 'Client:', v: 'NiHTEK® · Nature’s Innovative Health Technologies' },
        { k: 'Audience:', v: 'Manufacturers & brand owners' },
        { k: 'Status:', v: 'Live in production' },
      ],
      live: {
        label: 'See it running',
        note: 'The full experience, live and taking enquiries.',
        url: 'nihtek.com',
      },
      art: (
        <BrowserFrame url="nihtek.com/partners">
          <PartnersScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'role',
      title: 'My Role',
      titlePos: 'tl',
      statement:
        'As UI/UX Design Lead I took this from discovery to production — the work was not a redesign so much as a translation, turning patent-pending food science into something a buyer grasps while standing on a trade-show floor.',
      highlights: ['not a redesign so much as a translation', 'grasps while standing on a trade-show floor'],
      bullets: [
        'Audited where buyers gave up before they understood what the ingredient did',
        'Rebuilt the IA around two branded technologies rather than an undifferentiated product list',
        'Designed the homepage, both technology explainers, partner wall and insights hub',
        'Built the certifications and manufacturing proof section that partners ask for first',
        'Created the three-step explainer pattern used on every technology page',
        'Designed the video-led hub that positions the PhD team as the category’s authority',
      ],
      art: <NihtekRoleDevices />,
    },

    { kind: 'art', tone: 'dark', art: <NihtekDeviceStage /> },

    {
      kind: 'quote',
      tone: 'dark',
      title: 'Key Research Insights',
      titlePos: 'bc',
      quote:
        'Buyers do not buy protein — they buy trust in the science behind it. Across eight interviews the same thing happened: nobody understood what made NiHPRO® different from whey until a human explained it, and every partner asked about certifications before they asked about performance.',
      art: <NihtekResearch />,
    },

    {
      kind: 'audience',
      tone: 'dark',
      title: 'Target Audience',
      titlePos: 'bl',
      left: 'Brand owners formulating',
      center: 'B2B, never B2C',
      right: 'Contract manufacturers',
      art: <NihtekAudience />,
    },

    {
      kind: 'personas',
      title: 'Personas & Empathy Maps',
      titlePos: 'bl',
      note:
        'Eight buyer and partner interviews across three markets produced two people who evaluate the same ingredient on completely different criteria.',
      personas: [
        {
          name: 'Daniel, 44',
          role: 'Head of product, sports nutrition brand',
          about:
            'Reformulating a flagship protein line and looking for a branded ingredient he can put on the front of the pack as a differentiator.',
          thinks: '“Is this worth label space, or is it just expensive whey?”',
          does: 'Shortlists ingredients at trade shows, on a phone.',
          feels: 'Wary — a bad ingredient decision is an eighteen-month problem.',
          pain: 'The science is real but written for scientists, so he cannot evaluate it.',
        },
        {
          name: 'Meera, 39',
          role: 'Procurement lead, contract manufacturer',
          about:
            'Qualifying suppliers for a plant that runs multiple brands. Compliance and supply reliability outrank performance claims.',
          thinks: '“Do the certifications hold up, and who else is already running this?”',
          does: 'Checks COA and allergen status before reading a word of marketing.',
          feels: 'Responsible for a risk that lands on her if it goes wrong.',
          pain: 'Certification and manufacturing detail buried three clicks deep.',
        },
      ],
    },

    { kind: 'art', title: 'Site Architecture', titlePos: 'bl', art: <NihtekArchitecture /> },
    { kind: 'art', title: 'Conversion Flow', titlePos: 'bl', art: <NihtekFlow /> },

    {
      kind: 'art',
      title: 'Concept & Wireframes',
      titlePos: 'tl',
      sub: 'The explainer pattern was proven at low fidelity before any of the science was styled.',
      art: <NihtekWireframes />,
    },

    {
      kind: 'system',
      title: 'Style & System',
      titlePos: 'bl',
      note: 'Institutional navy, a gold for the product marks, a teal for the second technology — nothing decorative.',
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
        { hex: '#002D72', name: 'Primary / CTA' },
      ],
      type: [
        { name: 'Montserrat SemiBold · display', size: '44px' },
        { name: 'Montserrat Medium · UI', size: '18px' },
        { name: 'Montserrat Regular · body', size: '15px' },
      ],
      specimen: ['AaBbCcDdEeFfGgHhIiJjKkLlMm', 'NnOoPpQqRrSsTtUuVv', 'WwXxYyZz'],
      specimenFace: 'montserrat',
    },

    {
      kind: 'panels',
      title: 'Desktop UI Snaps',
      titlePos: 'bc',
      sub: 'Final screens, across every key page and breakpoint.',
      panels: [
        {
          label: 'Homepage — a technology company, from the first frame',
          art: (
            <BrowserFrame url="nihtek.com">
              <HomeScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'NiHPRO® — the science, translated in three steps',
          art: (
            <BrowserFrame url="nihtek.com/nihpro">
              <TechnologyScreen />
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
          label: 'Partners & certifications — the first question, answered first',
          art: (
            <BrowserFrame url="nihtek.com/partners">
              <PartnersScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Insights hub — the PhD team as category authority',
          art: (
            <BrowserFrame url="nihtek.com/insights">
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
      art: <NihtekMobileRow />,
      note: 'Half of this audience meets the brand on a phone, on a trade-show floor, with thirty seconds to spare.',
    },

    {
      kind: 'bento',
      title: 'Integrated Features',
      titlePos: 'br',
      cards: [
        {
          eye: 'Science Communication',
          title: 'Ingredient technology, translated',
          desc: 'A three-step Source / Process / Deliver explainer carries both technologies, written with no unexplained term anywhere. The opportunity here was never a redesign — it was translation.',
          wide: true,
        },
        {
          eye: 'Trust Architecture',
          title: 'The partner wall comes first',
          desc: 'Nutritech, Day One, My Wellness and four more sit above the science, because in B2B ingredients the first question is who else already trusts it.',
        },
        {
          eye: 'Compliance',
          title: 'Certifications, not buried',
          desc: 'Kosher, halal, non-GMO and zero major allergens get a section of their own — procurement checks these before it reads a single performance claim.',
        },
        {
          eye: 'Category Architecture',
          title: 'Two technologies, one coherent system',
          desc: 'NiHPRO® and KARBFiX® each get their own colour, page architecture and spec table, while sharing one explainer pattern — so the company reads as a platform rather than two products.',
          wide: true,
        },
        {
          eye: 'Authority',
          title: 'A video-led insights hub',
          desc: 'The PhD team on camera, explaining bioavailability and release curves — the fastest route from unknown supplier to category authority.',
        },
        {
          eye: 'B2B Conversion',
          title: 'No cart, three exits',
          desc: 'Every path ends at a brochure download, a sample request, or a call with the science team. Nothing on the site pretends to be retail.',
        },
        {
          eye: 'Responsive Design',
          title: 'Built for a trade-show floor',
          desc: 'The mobile layouts assume a buyer standing at a stand with thirty seconds and one hand free.',
        },
      ],
    },

    {
      kind: 'stats',
      title: 'Outcomes',
      titlePos: 'bl',
      stats: [
        { val: '7+', lbl: 'Global partner brands surfaced' },
        { val: '2', lbl: 'Branded technologies architected' },
        { val: '0', lbl: 'Major allergens, stated up front' },
        { val: '100+', lbl: 'Years combined R&D made visible' },
      ],
    },

    {
      kind: 'deliveries',
      title: 'Final Deliveries',
      titlePos: 'bl',
      items: [
        { label: 'Website', sub: 'Full desktop UI', art: <IconDesktop /> },
        { label: 'Mobile', sub: 'Every breakpoint', art: <IconMobile /> },
        { label: 'Technologies', sub: 'NiHPRO® + KARBFiX®', art: <IconFlask /> },
        { label: 'Partner Wall', sub: '7+ brands', art: <IconTeam /> },
        { label: 'Certifications', sub: 'Compliance proof', art: <IconShield /> },
        { label: 'Insights Hub', sub: 'Video + articles', art: <IconArticles /> },
      ],
    },

    {
      kind: 'thankYou',
      title: 'Thank You',
      titlePos: 'center',
      metas: [
        'NiHTEK® · Nature’s Innovative Health Technologies',
        'Web Design · Nutrition Science · B2B Branding · ReCreation Studio',
      ],
      links: [
        { label: 'View Live Website →', href: 'https://nihtek.com', variant: 'primary' },
        { label: 'Start a Similar Project', href: '/contact', variant: 'ghost' },
      ],
    },
  ],
};
