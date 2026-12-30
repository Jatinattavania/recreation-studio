import fs from 'fs';
import path from 'path';

/**
 * Removes image provenance sidecars (`<image>.json`) from the build output.
 *
 * Every raster under `public/` records where it came from. PNG holds the note
 * inside the file; WebP cannot, so the note sits beside the image as
 * `<name>.webp.json`. The notes belong to the source tree, not the deployed
 * site, so they are dropped from `dist/` after Vite copies `public/` over.
 */
const IMAGE_JSON = /\.(png|jpe?g|webp|avif|gif)\.json$/i;
let removed = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (IMAGE_JSON.test(entry.name)) {
      fs.unlinkSync(p);
      removed++;
    }
  }
}

walk('dist');
console.log(`strip-provenance: removed ${removed} image note${removed === 1 ? '' : 's'} from dist`);

/**
 * Three reels show a title card because their poster holds characters the
 * studio doesn't own (`typographicPoster`). The page never loads those files,
 * so they don't go online either.
 */
const reels = fs.readFileSync('src/data/projects/reels.tsx', 'utf8').split(/\r?\n {2}\{\r?\n/);
const unseen = reels
  .filter((block) => /typographicPoster: true/.test(block))
  .flatMap((block) => [...block.matchAll(/'(work\/[^']+\.webp)'/g)].map((m) => path.join('dist', m[1])))
  .filter((file) => fs.existsSync(file));
unseen.forEach((file) => fs.unlinkSync(file));
console.log(`strip-provenance: left out ${unseen.length} poster${unseen.length === 1 ? '' : 's'} the site never shows`);
