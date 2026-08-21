import { PageStage } from '../components/PageStage';
import { AboutStory } from '../sections/AboutStory';

export function About() {
  return (
    <>
      {/* One larger form with two smaller ones held near it. */}
      <PageStage variant="about" />
      <AboutStory />
    </>
  );
}
