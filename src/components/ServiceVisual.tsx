import type { ServiceKey } from '../data/services';
import { Icon } from './Icon';
import { Img } from './Img';
import styles from './ServiceVisual.module.css';

type Visual =
  | { kind: 'image'; src: string; w: number; h: number; alt: string; caption: string; play?: boolean }
  | { kind: 'site'; src: string; w: number; h: number; alt: string; caption: string }
  | { kind: 'screens'; shots: { src: string; w: number; h: number; alt: string }[]; caption: string };

/**
 * Each service shown through a real piece of the studio's work, filling its
 * frame edge to edge. Social is a vertical reel, so its frame is reel-shaped
 * (see `serviceShape`).
 */
const VISUALS: Record<ServiceKey, Visual> = {
  brand: {
    kind: 'image',
    src: 'work/logo-design/cover.webp',
    w: 808,
    h: 632,
    alt: 'The Realtrium logo and lockup',
    caption: 'Realtrium, logo and lockup',
  },
  web: {
    kind: 'site',
    src: 'work/case-studies/krypton-global-re/d01.webp',
    w: 1600,
    h: 838,
    alt: 'The Krypton Global RE homepage',
    caption: 'Krypton Global RE, website',
  },
  uiux: {
    kind: 'screens',
    caption: 'Unicorn Medi Spa, mobile screens',
    shots: [
      { src: 'work/case-studies/unicorn-medi-spa/m01.webp', w: 219, h: 478, alt: 'The Unicorn Medi Spa homepage on a phone' },
      { src: 'work/case-studies/unicorn-medi-spa/m03.webp', w: 217, h: 478, alt: 'Monthly plans on a phone' },
      { src: 'work/case-studies/unicorn-medi-spa/m06.webp', w: 220, h: 480, alt: 'Patient results on a phone' },
    ],
  },
  motion: {
    kind: 'image',
    src: 'work/reels/motion-graphic-product-intro.webp',
    w: 808,
    h: 632,
    alt: 'A still from the motion graphic product intro',
    caption: 'Motion graphic product intro',
    play: true,
  },
  print: {
    kind: 'image',
    src: 'work/brochure-design/cover.webp',
    w: 808,
    h: 632,
    alt: 'The Samoa IBFC bi-fold brochure',
    caption: 'Samoa IBFC, bi-fold brochure',
  },
  social: {
    kind: 'image',
    src: 'work/reels/promotional-offer-video-reel.webp',
    w: 431,
    h: 758,
    alt: 'A still from a promotional offer reel cut for social',
    caption: 'Promotional offer reel',
    play: true,
  },
};

/** The shape a service's frame should take: social work is a vertical reel. */
export const serviceShape = (service: ServiceKey): 'reel' | undefined => (service === 'social' ? 'reel' : undefined);

export function ServiceVisual({ service }: { service: ServiceKey }) {
  const v = VISUALS[service];
  return (
    <figure className={styles.figure}>
      {v.kind === 'image' && (
        <>
          <Img src={v.src} alt={v.alt} w={v.w} h={v.h} className={styles.cover} />
          {v.play && (
            <span className={styles.play} aria-hidden="true">
              <Icon name="play" size={22} />
            </span>
          )}
        </>
      )}
      {v.kind === 'site' && (
        <div className={styles.site}>
          <div className={styles.bar} aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <Img src={v.src} alt={v.alt} w={v.w} h={v.h} className={styles.siteShot} />
        </div>
      )}
      {v.kind === 'screens' && (
        <div className={styles.screens}>
          {v.shots.map((s) => (
            <Img key={s.src} src={s.src} alt={s.alt} w={s.w} h={s.h} className={styles.screen} />
          ))}
        </div>
      )}
      <figcaption className={styles.caption}>{v.caption}</figcaption>
    </figure>
  );
}
