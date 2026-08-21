import { createContext, useContext } from 'react';
import type { CaseStudyFormat } from '../types/caseStudy';

/** The four fixed marks printed on every slide, plus the document's format. */
export type Chrome = {
  studio: string;
  label: string;
  role: string;
  site: string;
  /**
   * Which layout `Slide` builds. This is a structural choice, not a palette —
   * each format arranges the title, body and marks differently, so it has to
   * reach the component rather than living only in CSS.
   */
  format: CaseStudyFormat;
};

const ChromeContext = createContext<Chrome>({
  studio: '',
  label: '',
  role: '',
  site: '',
  format: 'document',
});

export const ChromeProvider = ChromeContext.Provider;

export function useChrome() {
  return useContext(ChromeContext);
}
