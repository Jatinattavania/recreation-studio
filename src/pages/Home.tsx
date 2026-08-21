import { StudioStage } from '../components/StudioStage';
import { Cta } from '../sections/Cta';
import { FeaturedWork } from '../sections/FeaturedWork';
import { Hero } from '../sections/Hero';
import { Industries } from '../sections/Industries';
import { Marquee } from '../sections/Marquee';
import { StatsBar } from '../sections/StatsBar';
import { Tech } from '../sections/Tech';

/*
 * `StudioStage` is a fixed WebGL canvas behind everything — one lit room the
 * whole page scrolls through. Every section below it must stay transparent; an
 * opaque `--bg`/`--bg2` on any of them hides the room and the page goes back to
 * looking like a stack of boxes.
 *
 * `Testimonials` is deliberately not mounted. The section is finished and left
 * in place (`src/sections/Testimonials.tsx` + `src/data/testimonials.ts`) — it
 * comes back the moment real client reviews are collected. Re-import it and
 * drop it between `Industries` and `Tech`.
 */
export function Home() {
  return (
    <>
      <StudioStage />
      <Hero />
      <Marquee />
      <StatsBar />
      <FeaturedWork />
      <Industries />
      <Tech />
      <Cta />
    </>
  );
}
