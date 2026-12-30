import fs from 'fs';
import path from 'path';

/**
 * Writes each capture's real pixel size into the report data. Only Amblitz still
 * uses that format; the studies in `src/data/studies` carry their sizes already.
 *
 * Without `width`/`height` on an `<img>`, the browser cannot reserve space
 * until the file's header arrives — so every one of the 59 captures shoves the
 * content beneath it down as it decodes. `GalleryOverlay` already passes them;
 * the report format never inherited it.
 */
function size(b) {
  if (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') {
    const c = b.slice(12, 16).toString();
    if (c === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (c === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (c === 'VP8L') {
      const n = b.readUInt32LE(21);
      return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1];
    }
  }
  return null;
}

let written = 0;
let missed = 0;

for (const f of fs.readdirSync('src/data/reports')) {
  if (!f.endsWith('.tsx')) continue;
  const F = path.join('src/data/reports', f);
  let s = fs.readFileSync(F, 'utf8');
  const base = (/const S = '([^']+)'/.exec(s) || [])[1];
  if (!base) continue;

  // Every `{ src: `${S}/xxx.webp`, alt: '…' }` — add w/h after alt.
  s = s.replace(
    /\{ src: `\$\{S\}\/([a-z0-9-]+\.webp)`, alt: ('(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*")((?:, label: (?:'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"))?) \}/g,
    (whole, file, alt, label) => {
      const p = path.join('public', base, file);
      if (!fs.existsSync(p)) {
        missed++;
        return whole;
      }
      const d = size(fs.readFileSync(p));
      if (!d) {
        missed++;
        return whole;
      }
      written++;
      return `{ src: \`\${S}/${file}\`, alt: ${alt}${label}, w: ${d[0]}, h: ${d[1]} }`;
    }
  );

  // Multi-line form: `src:` and `alt:` on their own lines.
  s = s.replace(
    /(\{\s*\n\s*src: `\$\{S\}\/([a-z0-9-]+\.webp)`,\n(?:\s*alt:[\s\S]*?,\n)?)(\s*)(\})/g,
    (whole, head, file, indent, close) => {
      if (/\bw:\s*\d/.test(whole)) return whole;
      const p = path.join('public', base, file);
      if (!fs.existsSync(p)) return whole;
      const d = size(fs.readFileSync(p));
      if (!d) return whole;
      written++;
      return `${head}${indent}  w: ${d[0]},\n${indent}  h: ${d[1]},\n${indent}${close}`;
    }
  );

  fs.writeFileSync(F, s);
}

console.log(`  ${written} captures given intrinsic dimensions, ${missed} skipped`);
