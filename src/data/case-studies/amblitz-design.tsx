import { BrowserFrame } from '../../case-study/art/frames';
import {
  AmbArchitecture,
  AmbFlow,
  AmbHomeScreen,
  AmbMobileRow,
  AmbPortfolioScreen,
  AmbProofScreen,
  AmbRoleDevices,
  AmbServicesScreen,
  AmbWireframes,
} from '../../case-study/art/amblitz';
import {
  IconArticles,
  IconDesktop,
  IconGlobe,
  IconMobile,
  IconTeam,
} from '../../case-study/art/primitives';
import type { CaseStudy } from '../../types/caseStudy';

/**
 * Amblitz Design — the studio's own site, built from nothing.
 *
 * Palette and faces are the client's, taken from the live stylesheet's `:root`:
 * `--gold #AA8901`, `--black #0A0A0A`, `--white-off #F5F5F5`, Playfair Display
 * over Lato.
 *
 * No `live` block and no live link on the closing slide — this one isn't
 * published under a client domain, so there's nowhere honest to send people.
 * The work speaks through the slides instead.
 */
export const amblitzDesign: CaseStudy = {
  slug: 'amblitz-design',
  /* A magazine spread: near-black, gold rule, bleeding numeral — interiors are sold in magazines. */
  format: 'editorial',
  studio: 'RECREATION',
  label: 'Amblitz Design Case study',
  role: 'UI & Web Design',
  site: 'recreationstudio.in',
  /* --gold from the studio's own :root, deepened for 9px text on white. */
  accent: '#AA8901',
  accentInk: '#6E5800',
  slides: [
    {
      kind: 'hero',
      titleLines: ['Amblitz', 'Design'],
      tagline: 'Luxury interior design — New York',
      chips: ['Interior Design', 'Studio Identity', 'Portfolio Site', 'Editorial Layout', 'Responsive Design'],
      meta: [
        { k: 'Main Role', v: 'Design & Build' },
        { k: 'Engagement', v: 'Ongoing' },
        { k: 'Project Type', v: 'Studio Website' },
      ],
      art: (
        <BrowserFrame url="amblitzdesign.com">
          <AmbHomeScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'overview',
      title: 'Project Overview',
      titlePos: 'br',
      skills: [
        'Studio Website Design',
        'Interior Portfolio Layout',
        'Visual Identity',
        'Editorial Typography',
        'Responsive Design',
        'Front-end Build',
        'Content Structure',
        'Social Integration',
      ],
      about: [
        'Amblitz Design is a luxury interior studio in New York working across residential and commercial spaces — turnkey projects, bespoke furniture, consultancy and styling.',
        'The studio had no digital presence at all. In interiors, taste is the product, and taste is judged in the first three seconds of looking at a room — so the site had to lead with the work at full bleed and let everything else follow behind it.',
      ],
      achieved: [
        'A studio presence built from nothing, not adapted from a template',
        'The portfolio placed above the fold, before any explanation',
        'Four services stated plainly, at equal weight',
        'A statistics band and client testimonials carrying the proof',
        'An Instagram feed so the site stays current between projects',
        'Playfair Display over Lato — a serif that suits the price bracket',
      ],
      responsibilities: [
        'Set the identity: gold on near-black, warm neutrals, generous air',
        'Designed the hero around a single full-bleed room with a dual call to action',
        'Structured the portfolio grid and its filters by project type',
        'Laid out the four services so none reads as the upsell',
        'Designed the proof section — statistics, then testimonials',
        'Built the whole thing responsively, phone first',
      ],
      info: [
        { k: 'Project Type:', v: 'Studio / Portfolio Website' },
        { k: 'Sector:', v: 'Luxury Interior Design' },
        { k: 'Client:', v: 'Amblitz Design' },
        { k: 'Location:', v: 'New York' },
        { k: 'Status:', v: 'Ongoing engagement' },
      ],
      art: (
        <BrowserFrame url="amblitzdesign.com/portfolio">
          <AmbPortfolioScreen />
        </BrowserFrame>
      ),
    },

    {
      kind: 'role',
      title: 'My Role',
      titlePos: 'tl',
      statement:
        'I designed and built this end to end — a studio with no digital presence needed one that looked like it had always had it, and looked expensive without saying so.',
      highlights: ['no digital presence', 'looked expensive without saying so'],
      bullets: [
        'Built the identity from scratch — gold, near-black and a serif with real contrast',
        'Put the work above the fold, because taste is judged before copy is read',
        'Gave the four services equal weight so the studio reads as full-service',
        'Designed the proof band to answer "have they done this before?" without a hard sell',
        'Wired the Instagram feed in so the site ages well between project launches',
        'Handled the front-end build as well as the design',
      ],
      art: <AmbRoleDevices />,
    },

    {
      kind: 'quote',
      title: 'Key Research Insights',
      titlePos: 'bc',
      quote:
        'Nobody commissions an interior designer from a paragraph. They look at rooms, decide whether the taste matches their own, and only then read anything. A studio site that opens with an About section has already lost the visitor it was written for.',
    },

    {
      kind: 'audience',
      title: 'Target Audience',
      titlePos: 'bl',
      left: 'Homeowners with a house to finish',
      center: 'Two clients, one standard',
      right: 'Developers fitting out a building',
    },

    {
      kind: 'personas',
      title: 'Personas & Empathy Maps',
      titlePos: 'bl',
      note: 'Two very different budgets and timelines arrive at the same page expecting the same thing: proof of taste.',
      personas: [
        {
          name: 'Diane, 48',
          role: 'Renovating a family home',
          about:
            'Has the budget and no time. Has seen three studios already and every one of them showed her the same beige portfolio.',
          thinks: '“Would I actually want to live in a room they made?”',
          does: 'Saves images, sends them to her partner, compares two studios.',
          feels: 'Nervous about spending a lot on someone else’s taste.',
          pain: 'Every studio site looks identical and says nothing specific.',
        },
        {
          name: 'Marco, 39',
          role: 'Fitting out a commercial space',
          about:
            'Needs a studio that can run a project end to end and hand it over on a date. Design quality matters, but so does delivery.',
          thinks: '“Can they manage the whole thing, or only draw it?”',
          does: 'Looks for scope, process and previous commercial work.',
          feels: 'Wary of creatives who cannot run a schedule.',
          pain: 'Portfolios show rooms but never say who managed the build.',
        },
      ],
    },

    { kind: 'art', title: 'Site Architecture', titlePos: 'bl', art: <AmbArchitecture /> },
    { kind: 'art', title: 'Enquiry Flow', titlePos: 'bl', art: <AmbFlow /> },

    {
      kind: 'art',
      title: 'Concept & Wireframes',
      titlePos: 'tl',
      sub: 'The order — work, then services, then proof — was settled at low fidelity before anything was styled.',
      art: <AmbWireframes />,
    },

    {
      kind: 'system',
      title: 'Style & System',
      titlePos: 'bl',
      note: 'Straight from the studio’s stylesheet: one gold, a near-black ramp, and Playfair Display over Lato.',
      ramp: [
        { hex: '#0A0A0A', step: '900' },
        { hex: '#1A1A1A', step: '800' },
        { hex: '#2A2A2A', step: '700' },
        { hex: '#3D3D3D', step: '600' },
        { hex: '#5A5A5A', step: '500' },
        { hex: '#888888', step: '400' },
        { hex: '#AAAAAA', step: '300' },
        { hex: '#CCCCCC', step: '200' },
        { hex: '#F5F5F5', step: '100' },
        { hex: '#FFFFFF', step: '50' },
      ],
      semantic: [
        { hex: '#AA8901', name: 'Gold' },
        { hex: '#E8C547', name: 'Gold, light' },
        { hex: '#B8960C', name: 'Gold, dark' },
        { hex: '#0A0A0A', name: 'Page ground' },
      ],
      type: [
        { name: 'Playfair Display SemiBold · display', size: '58px' },
        { name: 'Playfair Display Medium · headings', size: '19px' },
        { name: 'Lato Regular · body', size: '14px' },
      ],
      specimen: ['AaBbCcDdEeFfGgHhIiJjKkLlMm', 'NnOoPpQqRrSsTtUuVv', 'WwXxYyZz'],
      specimenFace: 'serif',
    },

    {
      kind: 'panels',
      title: 'Desktop UI Snaps',
      titlePos: 'bc',
      sub: 'Final screens across the pages that carry the decision.',
      panels: [
        {
          label: 'Home — one room, full bleed, and a dual CTA',
          art: (
            <BrowserFrame url="amblitzdesign.com">
              <AmbHomeScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Portfolio — the work, filterable by type',
          art: (
            <BrowserFrame url="amblitzdesign.com/portfolio">
              <AmbPortfolioScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'panels',
      title: 'Services & Proof',
      titlePos: 'bc',
      panels: [
        {
          label: 'Services — four, at equal weight',
          art: (
            <BrowserFrame url="amblitzdesign.com/services">
              <AmbServicesScreen />
            </BrowserFrame>
          ),
        },
        {
          label: 'Proof — statistics, then client stories',
          art: (
            <BrowserFrame url="amblitzdesign.com/#testimonials">
              <AmbProofScreen />
            </BrowserFrame>
          ),
        },
      ],
    },

    {
      kind: 'art',
      title: 'Mobile UI Snaps',
      titlePos: 'br',
      art: <AmbMobileRow />,
      note: 'Interiors are browsed on a phone, on a sofa, in the room being replaced — so the phone layout was resolved first.',
    },

    {
      kind: 'bento',
      title: 'Integrated Features',
      titlePos: 'br',
      cards: [
        {
          eye: 'Visual Strategy',
          title: 'The room does the talking',
          desc: 'The hero is a single interior at full bleed with the type sitting over it. Nobody hires an interior designer from a paragraph — they decide whether they would want to live in the room, and everything else is read afterwards.',
          wide: true,
        },
        {
          eye: 'Portfolio',
          title: 'Work above the fold',
          desc: 'Three featured projects are visible before the first scroll, with the full grid and its filters one click away.',
        },
        {
          eye: 'Services',
          title: 'Four offers, equal weight',
          desc: 'Turnkey, bespoke furniture, consultancy and styling are given identical cards, so the studio reads as full-service rather than as one product with add-ons.',
        },
        {
          eye: 'Trust',
          title: 'Proof before the ask',
          desc: 'A statistics band and three client testimonials answer "have they done this before, and did it go well?" — the two questions standing between a visitor and an enquiry.',
          wide: true,
        },
        {
          eye: 'Typography',
          title: 'A serif that suits the bracket',
          desc: 'Playfair Display over Lato. The contrast in the serif is what puts the studio in the right price bracket before a number is mentioned.',
        },
        {
          eye: 'Social',
          title: 'A site that stays current',
          desc: 'The Instagram feed keeps the page alive between project launches, so the studio never looks dormant.',
        },
        {
          eye: 'Responsive',
          title: 'Phone first, genuinely',
          desc: 'Full-bleed photography is the hardest thing to make work on a narrow screen, so the phone layout was resolved before the desktop one.',
        },
      ],
    },

    {
      kind: 'stats',
      title: 'Outcomes',
      titlePos: 'bl',
      stats: [
        { val: '0 → 1', lbl: 'Digital presence, from nothing' },
        { val: '4', lbl: 'Services given equal weight' },
        { val: '1', lbl: 'Enquiry route, uncompromised' },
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
        { label: 'Portfolio', sub: 'Grid + filters', art: <IconArticles /> },
        { label: 'Identity', sub: 'Gold on near-black', art: <IconGlobe /> },
        { label: 'Proof Section', sub: 'Stats + stories', art: <IconTeam /> },
      ],
    },

    {
      kind: 'thankYou',
      title: 'Thank You',
      titlePos: 'center',
      metas: [
        'Amblitz Design · Luxury Interior Design · New York',
        'Studio Website · Identity · Front-end Build · ReCreation Studio',
      ],
      links: [{ label: 'Start a Similar Project', href: '/contact', variant: 'primary' }],
    },
  ],
};
