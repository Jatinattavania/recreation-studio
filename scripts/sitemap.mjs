import fs from 'fs';
import path from 'path';

/**
 * Writes `dist/sitemap.xml` and `dist/robots.txt` after every build.
 *
 * Generated rather than hand-written because the project routes come from data:
 * a slug added to `src/data/projects/` has to appear here, and a hand-kept file
 * silently stops being true the first time someone forgets. The slugs are read
 * straight out of the data files — importing them would mean compiling TSX for
 * a build step that only needs a list of strings.
 *
 * `BASE` has to match `vite.config.ts`'s production `base` and the real host.
 */
const BASE = 'https://jatinattavania.github.io/recreation-studio';

const PAGES = [
  { path: '/', priority: '1.0', changefreq: 'monthly' },
  { path: '/services', priority: '0.9', changefreq: 'monthly' },
  { path: '/projects', priority: '0.9', changefreq: 'weekly' },
  { path: '/process', priority: '0.7', changefreq: 'yearly' },
  { path: '/about', priority: '0.7', changefreq: 'yearly' },
  { path: '/resume', priority: '0.6', changefreq: 'monthly' },
  { path: '/contact', priority: '0.8', changefreq: 'yearly' },
];

const dir = 'src/data/projects';
const slugs = fs
  .readdirSync(dir)
  .filter((f) => /\.tsx?$/.test(f) && !f.startsWith('index'))
  .flatMap((f) => {
    const src = fs.readFileSync(path.join(dir, f), 'utf8');
    return [...src.matchAll(/slug:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]);
  });

const unique = [...new Set(slugs)].sort();
const today = new Date().toISOString().slice(0, 10);

const urls = [
  ...PAGES.map((p) => ({ loc: BASE + p.path, priority: p.priority, changefreq: p.changefreq })),
  ...unique.map((slug) => ({
    loc: `${BASE}/projects/${slug}`,
    priority: '0.6',
    changefreq: 'yearly',
  })),
];

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

fs.writeFileSync('dist/sitemap.xml', xml);

fs.writeFileSync(
  'dist/robots.txt',
  `User-agent: *
Allow: /

Sitemap: ${BASE}/sitemap.xml
`
);

console.log(`sitemap.xml: ${urls.length} urls (${unique.length} projects) · robots.txt written`);
