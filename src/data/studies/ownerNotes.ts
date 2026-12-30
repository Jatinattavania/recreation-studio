import type { Todo } from '../../types/study';

type Notes = Record<string, Record<string, Todo>>;

/**
 * What only the owner can supply for a case study. The questions live in
 * `owner-notes.local.ts`, which is not in the repository, so a copy without
 * that file still builds. The published site never carries them.
 */
const files = import.meta.glob<{ notes: Notes }>('./owner-notes.local.ts', { eager: true });

export function ownerNotes(slug: string, section: string): Todo | undefined {
  if (!import.meta.env.DEV) return undefined;
  return files['./owner-notes.local.ts']?.notes[slug]?.[section];
}
