export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  avatarInitial: string;
  avatarGradient: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "ReCreation Studio didn't just design our logo — they figured out who we were as a company and gave us a visual identity that actually represents that. The process was thorough, fast, and genuinely exciting.",
    author: 'Arjun Mehta',
    role: 'CEO, Apex Ventures',
    avatarInitial: 'A',
    avatarGradient: 'linear-gradient(135deg,var(--orange),var(--pink))',
  },
  {
    quote:
      "Our new website gets compliments from every investor and customer we show it to. The Three.js animations and the overall polish are unlike anything we've seen from any other agency.",
    author: 'Siddharth Roy',
    role: 'Founder, NovaTech',
    avatarInitial: 'S',
    avatarGradient: 'linear-gradient(135deg,var(--blue),var(--purple))',
  },
  {
    quote:
      "I've worked with three agencies before ReCreation. None of them started from scratch. These guys actually questioned assumptions, challenged the brief, and delivered something genuinely original.",
    author: 'Priya Kapoor',
    role: 'CMO, Velvet Fashion',
    avatarInitial: 'P',
    avatarGradient: 'linear-gradient(135deg,var(--pink),var(--purple))',
  },
];
