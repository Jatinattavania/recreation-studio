/**
 * Playing a video that lives on Behance.
 *
 * Behance publishes no media file, and its own `/embed/project/:id` frame is
 * not the answer: it scales one board to the frame's width and pins Behance's
 * footer across it, so the visitor sees a crop of the work and somebody else's
 * branding. That was tried and removed.
 *
 * What the project page *does* carry, inside each `VideoModule`, is the player
 * Behance itself uses — Adobe's CCV player, addressed by its own id. That URL
 * is a bare 16:9 (or 9:16) video player: no chrome, no footer, no branding, and
 * framable, since it sends no `X-Frame-Options` and no `frame-ancestors`.
 *
 * The id is not derivable from the Behance URL. It's read off the project page
 * once and stored on the project, next to the page URL that the link-out uses.
 */

/**
 * The bare Adobe player for a Behance-hosted video. With `start` it plays by
 * itself as soon as it can; the player only understands the word "true" there
 * (it ignores `autoplay=1` and waits for a second click).
 */
export function ccvPlayerUrl(player: string, start: boolean) {
  return `https://www-ccv.adobe.io/v1/player/ccv/${player}/embed?api_key=behance1&bgcolor=%23000000${start ? '&autoplay=true' : ''}`;
}
