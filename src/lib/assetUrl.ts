/**
 * Resolves a file in `public/` against Vite's base — `/` in dev and
 * `/recreation-studio/` in the build. A hardcoded `/work/...` would 404 on
 * GitHub Pages, so gallery and poster paths are stored without the leading
 * slash and run through here.
 */
export function assetUrl(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
