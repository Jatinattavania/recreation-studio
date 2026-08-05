import type { ReactNode } from 'react';

export type ProjectResult = {
  val: string;
  lbl: string;
  color: string;
};

export type SimpleProject = {
  kind: 'simple';
  cat: string;
  title: string;
  sub: string;
  bg: string;
  thumb: ReactNode;
  span: 'wide' | 'half';
  tags: string[];
  challenge: string;
  solution: string;
  results: ProjectResult[];
  cta: string;
};

export type DividerSection = {
  kind: 'divider';
  title: string;
  sub?: string;
};

export type AboutSection = {
  kind: 'about';
  skills: string[];
  projectInfo: { k: string; v: string }[];
  aboutParagraphs: string[];
  achieved: string[];
  challenge: string;
  solution: string;
};

export type RoleSection = {
  kind: 'role';
  bullets: string[];
  text: string;
};

export type ResearchSection = {
  kind: 'research';
  note: string;
  questions: { cat: string; q: string }[];
  bubbles: string[];
  pullquote: string;
};

export type DeliverablesSection = {
  kind: 'deliverables';
  items: { icon: string; label: string; sub: string }[];
};

export type DarkScreensSection = {
  kind: 'darkScreens';
  title: string;
  labels: string[];
};

export type BentoSection = {
  kind: 'bento';
  big?: string;
  desc?: string;
  cards: { eye: string; title: string; desc?: string; wide: boolean }[];
};

export type ResultsSection = {
  kind: 'results';
  stats: { val: string; label: string }[];
  processTitle: string;
  steps: { num: string; icon: string; title: string; desc: string }[];
};

export type ThankYouSection = {
  kind: 'thankYou';
  metas: string[];
  buttons: { variant: 'primary' | 'secondary'; href: string; label: string }[];
};

export type CaseStudySection =
  | DividerSection
  | AboutSection
  | RoleSection
  | ResearchSection
  | DeliverablesSection
  | DarkScreensSection
  | BentoSection
  | ResultsSection
  | ThankYouSection;

export type CaseStudyProject = {
  kind: 'case-study';
  cat: string;
  title: string;
  titleLines: string[];
  highlight: string;
  sub: string;
  chips: string[];
  meta: { l: string; v: string }[];
  liveUrl: string;
  accent: string;
  bg: string;
  thumb: ReactNode;
  sections: CaseStudySection[];
};

export type Project = SimpleProject | CaseStudyProject;
