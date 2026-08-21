/**
 * Which *page* a path belongs to, as opposed to which URL it is.
 *
 * `/projects` and `/projects/:slug` are one page — the slug only opens a project
 * window over the grid, which must never unmount (closing a case study returns
 * you to the scroll position you opened it from). Anything that reacts to
 * navigation has to know that, or it will reset the grid every time a project
 * opens: the scroll reset and the page transition both key off this.
 */
export function pageKey(pathname: string) {
  if (pathname === '/projects' || pathname.startsWith('/projects/')) return '/projects';
  return pathname;
}
