import { Clients } from './home/Clients';
import { FilmStrip } from './home/FilmStrip';
import { Hero } from './home/Hero';
import { ProcessStrip } from './home/ProcessStrip';
import { ResumeTeaser } from './home/ResumeTeaser';
import { ServiceStack } from './home/ServiceStack';
import { Statement } from './home/Statement';

/*
 * What we do, who we are and who we've built for, the services (each with its
 * own work), how a project runs, the films, and the person who leads it all.
 * The case studies live on /projects, one step away in the nav.
 */
export function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Clients />
      <ServiceStack />
      <ProcessStrip />
      <FilmStrip />
      <ResumeTeaser />
    </>
  );
}
