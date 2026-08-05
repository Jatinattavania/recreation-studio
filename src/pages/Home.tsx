import { Cta } from '../sections/Cta';
import { Hero } from '../sections/Hero';
import { Industries } from '../sections/Industries';
import { Marquee } from '../sections/Marquee';
import { StatsBar } from '../sections/StatsBar';
import { Tech } from '../sections/Tech';
import { Testimonials } from '../sections/Testimonials';

export function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <StatsBar />
      <Industries />
      <Testimonials />
      <Tech />
      <Cta />
    </>
  );
}
