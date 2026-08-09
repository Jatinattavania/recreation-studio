import { createContext, useContext } from 'react';

/** The four fixed marks printed on every slide of a case study. */
export type Chrome = {
  studio: string;
  label: string;
  role: string;
  site: string;
};

const ChromeContext = createContext<Chrome>({ studio: '', label: '', role: '', site: '' });

export const ChromeProvider = ChromeContext.Provider;

export function useChrome() {
  return useContext(ChromeContext);
}
