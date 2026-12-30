/* Icon and accent names from the v3 site; kept as data, not rendered. */
type IconName = string;
type AccentName = string;

export const aboutValues: { icon: IconName; accent: AccentName; name: string; desc: string }[] = [
  {
    icon: 'target',
    accent: 'orange',
    name: 'Strategy First',
    desc: 'Design decisions follow from research, not the other way around.',
  },
  {
    icon: 'spark',
    accent: 'pink',
    name: 'Original Work',
    desc: "Every project is built specifically for the business it's designed for.",
  },
  {
    icon: 'link',
    accent: 'purple',
    name: 'Long-Term Partners',
    desc: 'Relationships that continue well past the first delivery.',
  },
  {
    icon: 'precision',
    accent: 'blue',
    name: 'Precision',
    desc: 'Refined until every detail earns its place.',
  },
];

export const aboutParagraphs = [
  'Most identity work today starts from a template — a layout adjusted, a colour palette swapped, delivered against a deadline rather than a brief. ReCreation Studio starts differently: with the business itself.',
  "Every project begins with research into the market, the audience and the competition, before a single design decision is made. What's delivered is specific to that business — not adaptable to the next one.",
  'The name reflects the approach. Re·Creation: each project is treated as its own act of creation, built on research, strategy and craft.',
];

/*
 * Anything added here is a factual claim shown beside the studio's mark, so it
 * needs to be checkable before it goes in. ("Founded 2019" was removed for
 * exactly that reason.)
 */
export const aboutTags = [{ num: '80+', label: 'Brands Created' }];
