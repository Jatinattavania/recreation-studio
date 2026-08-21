/*
 * Card artwork for the placeholder projects only — deliberately abstract and
 * geometric so nothing here reads as a real client deliverable. Delete this
 * file together with `src/data/projects/placeholders.tsx`.
 */

type Palette = { ground: string; accent: string; ink: string };

/** 4:5 — print and posters. */
export function ThumbPoster({ palette, mark }: { palette: Palette; mark: string }) {
  const { accent, ink } = palette;
  return (
    <svg width="100%" height="100%" viewBox="0 0 800 1000" xmlns="http://www.w3.org/2000/svg">
      <rect x="86" y="96" width="628" height="2.5" fill={accent} opacity="0.75" />
      <text
        x="400"
        y="470"
        fontFamily="'Poppins',sans-serif"
        fontSize="220"
        fontWeight="800"
        fill={ink}
        textAnchor="middle"
        letterSpacing="-8"
      >
        {mark}
      </text>
      <circle cx="400" cy="392" r="168" fill="none" stroke={accent} strokeWidth="2" opacity="0.45" />
      <rect x="290" y="546" width="220" height="9" rx="4" fill={ink} opacity="0.5" />
      <rect x="330" y="574" width="140" height="7" rx="3" fill={ink} opacity="0.28" />
      <rect x="86" y="660" width="628" height="1.5" fill={accent} opacity="0.35" />
      <rect x="86" y="694" width="96" height="6" rx="3" fill={ink} opacity="0.22" />
      <rect x="196" y="694" width="150" height="6" rx="3" fill={ink} opacity="0.16" />
    </svg>
  );
}

/** 16:9 — landscape video. Safe-area guides plus an edit timeline. */
export function ThumbFilm({ palette }: { palette: Palette }) {
  const { accent, ink } = palette;
  const clips = [
    { w: 300, o: 0.62 },
    { w: 190, o: 0.34 },
    { w: 400, o: 0.16 },
    { w: 120, o: 0.55 },
    { w: 210, o: 0.1 },
  ];
  let x = 96;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="150"
        y="86"
        width="980"
        height="440"
        rx="8"
        fill="none"
        stroke={ink}
        strokeWidth="1.5"
        strokeDasharray="9 9"
        opacity="0.22"
      />
      <line x1="640" y1="240" x2="640" y2="372" stroke={ink} strokeWidth="1" opacity="0.14" />
      <line x1="574" y1="306" x2="706" y2="306" stroke={ink} strokeWidth="1" opacity="0.14" />
      <rect x="96" y="566" width="1088" height="62" rx="7" fill="#000" opacity="0.42" />
      {clips.map((c, i) => {
        const el = <rect key={i} x={x + 6} y="574" width={c.w} height="46" rx="4" fill={accent} opacity={c.o} />;
        x += c.w + 6;
        return el;
      })}
    </svg>
  );
}

/** 9:16 — vertical reel. Subtitle bars sit clear of the card's own caption. */
export function ThumbReel({ palette }: { palette: Palette }) {
  const { accent, ink } = palette;
  return (
    <svg width="100%" height="100%" viewBox="0 0 720 1280" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="72"
        y="104"
        width="576"
        height="800"
        rx="10"
        fill="none"
        stroke={ink}
        strokeWidth="1.5"
        strokeDasharray="10 10"
        opacity="0.2"
      />
      <circle cx="360" cy="470" r="150" fill={accent} opacity="0.16" />
      <circle cx="360" cy="470" r="92" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.5" />
      <rect x="150" y="742" width="420" height="16" rx="8" fill={ink} opacity="0.5" />
      <rect x="222" y="778" width="276" height="12" rx="6" fill={ink} opacity="0.28" />
    </svg>
  );
}
