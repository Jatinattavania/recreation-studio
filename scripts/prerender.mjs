import fs from 'fs';
import path from 'path';
import { build } from 'esbuild';

/**
 * Writes a real HTML file for every route after each build.
 *
 * GitHub Pages has no rewrites, so before this a direct hit on `/about` or
 * `/projects/asas-capital` was answered by `404.html`: the SPA booted and the
 * visitor never noticed, but crawlers were told every page but the home page
 * didn't exist, and every link preview on WhatsApp, LinkedIn or Slack showed the
 * home page's title — unfurlers read the static head and never run JavaScript.
 *
 * Each file is the same app shell as `index.html`, so nothing about how the
 * site boots changes. Only the head differs: title, description, the og/twitter
 * card, and a canonical link. `PageMeta` finds that canonical and keeps it
 * current on client-side navigation.
 *
 * Pages serves `about/index.html` for `/about` by redirecting to `/about/`; the
 * `Layout` strips the trailing slash again once the app boots.
 *
 * The copy is read from the real data — `pageMeta.ts` and the project files —
 * bundled on the fly, so there is no second list of titles to keep in sync.
 * This must run after `404.html` is copied: that file answers for every
 * unknown URL and must not inherit the home page's canonical.
 *
 * `ORIGIN` has to match `src/layout/PageMeta.tsx` and `scripts/sitemap.mjs`.
 */
const ORIGIN = 'https://jatinattavania.github.io/recreation-studio';
const DIST = 'dist';

const bundled = await build({
  stdin: {
    contents: `
      export { pageMeta } from './src/data/pageMeta';
      export { projects } from './src/data/projects';
    `,
    resolveDir: process.cwd(),
    loader: 'ts',
  },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  jsx: 'automatic',
  // The project cards carry artwork; only their strings are needed here.
  loader: { '.css': 'empty', '.png': 'empty', '.jpg': 'empty', '.webp': 'empty', '.svg': 'empty' },
  logLevel: 'error',
});

const url = 'data:text/javascript;base64,' + Buffer.from(bundled.outputFiles[0].text).toString('base64');
const { pageMeta, projects } = await import(url);

const shell = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');

/*
 * Each page's code is a file of its own (src/pages/index.ts). Naming it in the
 * page's head lets the browser fetch it beside the main script instead of
 * after it, which is what a visitor arriving on a deep link waits for.
 */
const manifestFile = path.join(DIST, '.vite', 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
fs.rmSync(path.dirname(manifestFile), { recursive: true });

const PAGE_FILES = {
  '/': 'Home',
  '/projects': 'Work',
  '/services': 'Services',
  '/process': 'Process',
  '/about': 'About',
  '/resume': 'Resume',
  '/contact': 'Contact',
};
const STORY_FILES = Object.fromEntries(
  [...fs.readFileSync('src/data/story.ts', 'utf8').matchAll(/'?([a-z-]+)'?: \(\) => import\('\.\/([^']+)'\)/g)].map(
    ([, slug, file]) => [slug, `src/data/${file}.tsx`],
  ),
);

/** The scripts and styles a set of source files needs, beyond the main bundle. */
function filesFor(sources) {
  const js = new Set();
  const css = new Set();
  const seen = new Set();
  const walk = (key) => {
    const chunk = manifest[key];
    if (!chunk) throw new Error(`prerender: ${key} is not in the build`);
    if (seen.has(key) || chunk.isEntry) return;
    seen.add(key);
    js.add(chunk.file);
    chunk.css?.forEach((c) => css.add(c));
    chunk.imports?.forEach(walk);
  };
  sources.forEach(walk);
  return { js: [...js], css: [...css] };
}

const BASE = new URL(ORIGIN).pathname;
const preloads = (sources) => {
  const { js, css } = filesFor(sources);
  return [
    ...js.map((f) => `  <link rel="modulepreload" crossorigin href="${BASE}/${f}" />\n`),
    ...css.map((f) => `  <link rel="stylesheet" crossorigin href="${BASE}/${f}" />\n`),
  ]
    .filter((tag) => !shell.includes(tag.match(/href="([^"]+)"/)[1]))
    .join('');
};

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Swaps one attribute value on the tag that `selector` identifies. */
function setMeta(html, selector, value) {
  const re = new RegExp(`(<meta ${selector} content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: index.html has no <meta ${selector}>`);
  return html.replace(re, `$1${esc(value)}$2`);
}

function render({ title, description, canonical, share, sources }) {
  let html = shell.replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  html = setMeta(html, 'name="description"', description);
  html = setMeta(html, 'property="og:title"', title);
  html = setMeta(html, 'property="og:description"', description);
  html = setMeta(html, 'property="og:url"', share);
  html = setMeta(html, 'name="twitter:title"', title);
  html = setMeta(html, 'name="twitter:description"', description);
  return html.replace('</head>', `${preloads(sources)}  <link rel="canonical" href="${esc(canonical)}" />\n</head>`);
}

function write(route, html) {
  const file = route === '/' ? path.join(DIST, 'index.html') : path.join(DIST, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

const link = (route) => ORIGIN + (route === '/' ? '/' : route);

for (const [route, meta] of Object.entries(pageMeta)) {
  if (!PAGE_FILES[route]) throw new Error(`prerender: add ${route} to PAGE_FILES`);
  write(
    route,
    render({ ...meta, canonical: link(route), share: link(route), sources: [`src/pages/${PAGE_FILES[route]}.tsx`] }),
  );
}

/*
 * A project window is a view over the grid, so its canonical is `/projects` —
 * the same call `PageMeta` makes. Its share card is its own, though: a link to
 * a case study should unfurl as that case study.
 */
for (const p of projects) {
  const route = `/projects/${p.slug}`;
  write(
    route,
    render({
      title: `${p.title} — ReCreation Studio`,
      description: p.sub,
      canonical: link('/projects'),
      share: link(route),
      sources: ['src/pages/ProjectPage.tsx', STORY_FILES[p.slug]].filter(Boolean),
    })
  );
}

console.log(`prerender: ${Object.keys(pageMeta).length} pages + ${projects.length} projects`);
