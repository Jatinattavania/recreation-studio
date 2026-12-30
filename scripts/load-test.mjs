import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';

/**
 * Sends many visits at once to the production build on this computer:
 *
 *   npm run build && npm start          (in one terminal)
 *   npm run loadtest                    (in another: 10,000 visits, 500 at a time)
 *   npm run loadtest -- 2000 100        (visits, how many at a time)
 *
 * One visit opens one page the way a browser does: its HTML, then every
 * script, stylesheet and preloaded file that HTML names, six at a time. Each
 * answer must be a 200 whose length matches the file in `dist`.
 *
 * It only ever talks to this computer. The real site is served by GitHub's
 * network, which must not be load-tested; what this proves is that the build
 * is whole, that no page depends on a server doing work, and how much data a
 * crowd would pull.
 */
const VISITS = Number(process.argv[2] ?? 10_000);
const AT_ONCE = Number(process.argv[3] ?? 500);
const PORT = Number(process.env.PORT ?? 3000);
const BASE = '/recreation-studio';
const DIST = 'dist';

const routes = [...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  ([, loc]) => new URL(loc).pathname.replace(BASE, '').replace(/\/$/, ''),
);
const agent = new http.Agent({ keepAlive: true, maxSockets: 256 });
const sizes = new Map();
const sizeOf = (url) => {
  if (!sizes.has(url)) sizes.set(url, fs.statSync(path.join(DIST, decodeURIComponent(url.slice(BASE.length)))).size);
  return sizes.get(url);
};

const tally = { requests: 0, bytes: 0, failed: new Map() };
const fail = (why) => tally.failed.set(why, (tally.failed.get(why) ?? 0) + 1);

function get(url, keep) {
  return new Promise((resolve) => {
    const req = http.get({ host: '127.0.0.1', port: PORT, path: url, agent }, (res) => {
      let n = 0;
      const parts = keep ? [] : null;
      res.on('data', (d) => {
        n += d.length;
        parts?.push(d);
      });
      res.on('end', () => {
        tally.requests += 1;
        tally.bytes += n;
        const file = url.endsWith('/') ? `${url}index.html` : url;
        if (res.statusCode !== 200) fail(`${res.statusCode} ${url}`);
        else if (n !== sizeOf(file)) fail(`short ${url}`);
        resolve(parts ? Buffer.concat(parts).toString() : '');
      });
    });
    req.setTimeout(20_000, () => req.destroy(new Error('no answer in 20 seconds')));
    req.on('error', (e) => {
      tally.requests += 1;
      fail(e.message);
      resolve('');
    });
  });
}

const times = [];
async function visit(i) {
  const t = performance.now();
  const html = await get(`${BASE}${routes[i % routes.length]}/`, true);
  const files = [...new Set([...html.matchAll(/(?:src|href)="(\/recreation-studio\/[^"]+\.(?:js|css|svg|png))"/g)].map((m) => m[1]))];
  if (html && !files.length) fail('a page that names no files');
  for (let k = 0; k < files.length; k += 6) await Promise.all(files.slice(k, k + 6).map((f) => get(f)));
  times.push(performance.now() - t);
}

const start = performance.now();
let next = 0;
await Promise.all(
  Array.from({ length: Math.min(AT_ONCE, VISITS) }, async () => {
    while (next < VISITS) await visit(next++);
  }),
);
const secs = (performance.now() - start) / 1000;
times.sort((a, b) => a - b);
const at = (p) => Math.round(times[Math.min(times.length - 1, Math.floor(times.length * p))]);

console.log(`${VISITS} visits, ${AT_ONCE} at a time, over ${routes.length} pages: ${secs.toFixed(1)}s`);
console.log(`${tally.requests} requests (${Math.round(tally.requests / secs)} a second), ${(tally.bytes / 1e9).toFixed(2)} GB`);
console.log(`a visit took ${at(0.5)} ms at the middle, ${at(0.95)} ms at the slow end (95%), ${at(1)} ms at worst`);
const bad = [...tally.failed].sort((a, b) => b[1] - a[1]);
console.log(bad.length ? `FAILED: ${bad.map(([w, n]) => `${n} × ${w}`).slice(0, 10).join('; ')}` : 'failed requests: 0');
process.exit(bad.length ? 1 : 0);
