import { PageStage } from '../components/PageStage';
import { ProcessSteps } from '../sections/ProcessSteps';

export function Process() {
  return (
    <>
      {/* Spheres stepping down the page — the sequence the section describes. */}
      <PageStage variant="process" />
      <ProcessSteps />
    </>
  );
}
