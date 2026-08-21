import { PageStage } from '../components/PageStage';
import { ServicesGrid } from '../sections/ServicesGrid';

export function Services() {
  return (
    <>
      {/* Mixed forms — no two alike, for the page about range. */}
      <PageStage variant="services" />
      <ServicesGrid />
    </>
  );
}
