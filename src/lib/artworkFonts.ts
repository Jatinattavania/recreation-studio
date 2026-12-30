/**
 * The typefaces the *artwork* is drawn in, loaded only where artwork exists.
 *
 * Playfair Display, Lato, Montserrat and Poppins are not site fonts — nothing in the
 * chrome, the copy or the UI uses them. They belong to the depictions of client
 * work: the Amblitz thumbnail on the projects grid is set in Playfair and Lato,
 * and the case-study screens use all three, because the point of those drawings
 * is that they show the real product. Poppins is Unicorn's interface face, set
 * in that case study's type specimens and rebuilt components. Cinzel stands in
 * for Krypton's headline face; Hind Vadodara and General Sans are the body faces
 * Krypton and ASAS ship.
 *
 * Loading them in `index.html` meant every visitor to the home page downloaded
 * ten font files for pictures they may never reach. This fetches them the first
 * time a page that actually draws them mounts, and never again.
 *
 * The stylesheet is injected rather than imported so it stays off the critical
 * path — a `<link rel="stylesheet">` in the head blocks first paint; one added
 * afterwards does not.
 */
const HREF =
  'https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700' +
  '&family=Montserrat:wght@400;500;600;700' +
  '&family=Playfair+Display:wght@400;600;700' +
  '&family=Poppins:wght@400;500;600;800' +
  '&family=Cinzel:wght@400;600' +
  '&family=Hind+Vadodara:wght@400;500;600&display=swap';

/* ASAS Capital's interface face is General Sans, which Fontshare serves. */
const GENERAL_SANS = 'https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600&display=swap';

const ID = 'artwork-fonts';

export function loadArtworkFonts() {
  if (typeof document === 'undefined' || document.getElementById(ID)) return;
  [HREF, GENERAL_SANS].forEach((href, i) => {
    const link = document.createElement('link');
    if (i === 0) link.id = ID;
    link.rel = 'stylesheet';
    link.href = href;
    document.head.appendChild(link);
  });
}
