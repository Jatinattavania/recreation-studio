import type { ComponentType } from 'react';
import { recover } from './recover';

/**
 * A page whose code arrives in its own file, so a visitor only downloads the
 * pages they open. Unlike React.lazy it draws at once when the file is
 * already here, with no blank frame, which is what lets the page curtain and
 * the card-to-page cut fetch the next page first and then hand over to it.
 */
export function splitPage<P extends object>(load: () => Promise<ComponentType<P>>) {
  let Page: ComponentType<P> | undefined;
  let loading: Promise<void> | undefined;
  let failed: { error: unknown } | undefined;

  const preload = () =>
    (loading ??= load().then(
      (c) => {
        Page = c;
      },
      (e) => {
        /* let the next try fetch it again */
        loading = undefined;
        throw e;
      },
    ));

  function Split(props: P) {
    if (failed) throw failed.error; // caught by layout/PageError
    if (!Page) {
      // caught by <Suspense>, which draws again when it settles
      throw preload().catch((e) => recover(e).catch((error) => void (failed = { error })));
    }
    return <Page {...props} />;
  }

  return Object.assign(Split, { preload });
}
