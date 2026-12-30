import { useState } from 'react';

/**
 * Copy a string, and report for a couple of seconds that it worked.
 *
 * The failure path is deliberately silent: `navigator.clipboard` is undefined
 * outside a secure context, and everywhere this is used the value is also
 * reachable some other way — a `mailto:` beside it, or the text itself on the
 * page. There is nothing for the reader to recover from, so there is nothing to
 * tell them.
 */
export function useCopy(ms = 2000) {
  const [copied, setCopied] = useState(false);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), ms);
    } catch {
      /* no clipboard here — see above */
    }
  };

  return [copied, copy] as const;
}
