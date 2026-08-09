import type { ReactNode } from 'react';

export type ProjectResult = {
  val: string;
  lbl: string;
  color: string;
};

/** Fields every work card needs to render in the grid. */
type ProjectCard = {
  cat: string;
  title: string;
  sub: string;
  bg: string;
  thumb: ReactNode;
  span: 'wide' | 'half';
};

/** A project whose card opens a detail modal. */
export type SimpleProject = ProjectCard & {
  kind: 'simple';
  tags: string[];
  challenge: string;
  solution: string;
  results: ProjectResult[];
  cta: string;
};

/** A project whose card links to a full case-study document at /works/:slug. */
export type CaseStudyProject = ProjectCard & {
  kind: 'case-study';
  slug: string;
};

export type Project = SimpleProject | CaseStudyProject;
