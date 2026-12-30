/**
 * Which text reads on a solid colour: 'dark' (black text) or 'light' (white).
 * Gradients and anything unparseable count as dark grounds, which every
 * gradient on the site is.
 */
export function inkOn(color: string | undefined): 'dark' | 'light' {
  const m = color?.trim().match(/^#([0-9a-f]{6})$/i);
  if (!m) return 'light';
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  // black and white text have equal contrast at L ≈ 0.179
  return L > 0.179 ? 'dark' : 'light';
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Keeps each separator dot with the words before it, so a wrapped line never starts with one. */
export const keepDots = (s: string) => s.replace(/ · /g, '\u00a0· ');
