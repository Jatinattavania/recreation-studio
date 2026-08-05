import type { Project } from '../../types/project';
import { asasCapital } from './asas-capital';
import { kryptonGlobalRe } from './krypton-global-re';
import { nihtek } from './nihtek';
import { notGoneYet } from './not-gone-yet';
import { simpleProjects } from './simple';
import { unicornMediSpa } from './unicorn-medi-spa';

export const projects: Project[] = [
  ...simpleProjects,
  unicornMediSpa,
  asasCapital,
  kryptonGlobalRe,
  notGoneYet,
  nihtek,
];
