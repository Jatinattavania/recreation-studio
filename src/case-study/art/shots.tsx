import { assetUrl } from '../../lib/assetUrl';
import styles from '../CaseStudy.module.css';

/**
 * A real screenshot of the live site, mounted into the same device frames the
 * drawn screens used.
 *
 * Every screen in these documents used to be inline SVG — an honest depiction,
 * but a drawing. These are captures of the shipped product, which is what a
 * prospective client is actually trying to judge. The diagrams stay drawn:
 * an architecture tree or a user flow has no photograph.
 *
 * `src` is a path inside `public/`, no leading slash, resolved through
 * `assetUrl` — a hardcoded `/work/...` would 404 on GitHub Pages, which serves
 * from `/recreation-studio/`.
 *
 * `crop` is for a full-page capture. Those are many screens tall, so shown
 * whole they become an unreadable strip; cropped to the top of the page inside
 * the browser frame, the frame reads as a viewport onto the real thing.
 */
export function Shot({
  src,
  alt,
  crop,
}: {
  src: string;
  alt: string;
  crop?: boolean;
}) {
  return (
    <img
      className={crop ? styles.shotCrop : styles.shot}
      src={assetUrl(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
