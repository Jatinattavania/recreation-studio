import { recover } from '../lib/recover';
import type { Report } from '../types/report';
import type { Study } from '../types/study';

/**
 * The long read behind a case study, fetched one at a time: each is a file of
 * its own, so opening one project never downloads the other five.
 *
 * `studies/index.ts` and `reports/index.ts` still list them all, for the
 * Figma boards and scripts.
 */
export type Story = { study: Study } | { report: Report };

const FILES: Record<string, () => Promise<Story>> = {
  'unicorn-medi-spa': () => import('./studies/unicorn').then((m) => ({ study: m.unicornStudy })),
  'asas-capital': () => import('./studies/asas').then((m) => ({ study: m.asasStudy })),
  'krypton-global-re': () => import('./studies/kgre').then((m) => ({ study: m.kgreStudy })),
  'not-gone-yet': () => import('./studies/notGoneYet').then((m) => ({ study: m.ngyStudy })),
  nihtek: () => import('./studies/nihtek').then((m) => ({ study: m.nihtekStudy })),
  'amblitz-design': () => import('./reports/amblitz').then((m) => ({ report: m.amblitzReport })),
};

const ready = new Map<string, Story>();
const loading = new Map<string, Promise<void>>();
const failed = new Map<string, unknown>();

export function loadStory(slug: string): Promise<void> {
  if (!FILES[slug] || ready.has(slug)) return Promise.resolve();
  let p = loading.get(slug);
  if (!p) {
    p = FILES[slug]().then(
      (s) => {
        ready.set(slug, s);
      },
      (e) => {
        loading.delete(slug);
        throw e;
      },
    );
    loading.set(slug, p);
  }
  return p;
}

/** The story, or undefined for work without one. Suspends until it is here. */
export function readStory(slug: string): Story | undefined {
  if (!FILES[slug]) return undefined;
  if (failed.has(slug)) throw failed.get(slug);
  const s = ready.get(slug);
  if (!s) throw loadStory(slug).catch((e) => recover(e).catch((error) => void failed.set(slug, error)));
  return s;
}
