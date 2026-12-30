const KEY = 'rs-reloaded-at';

/**
 * What to do when a page's code can't be fetched. Most often the site was
 * updated while this tab was open and the old file is gone, so the page is
 * loaded afresh, once. If that was tried within the last minute the trouble
 * is something else (no connection, say), and the error goes on to
 * layout/PageError, which says so.
 */
export function recover(error: unknown): Promise<never> {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY) ?? 0) > 60_000) {
      sessionStorage.setItem(KEY, String(Date.now()));
      window.location.reload();
      return new Promise(() => {});
    }
  } catch {
    /* no storage: don't risk reloading for ever */
  }
  return Promise.reject(error);
}
