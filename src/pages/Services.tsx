import { useState } from 'react';
import { Button } from '../components/Button';
import { Icon } from '../components/Icon';
import { PageIntro } from '../components/PageIntro';
import { Reveal } from '../components/Reveal';
import { ServiceVisual, serviceShape } from '../components/ServiceVisual';
import { SplitText } from '../components/SplitText';
import { projects } from '../data/projects';
import { services, type ServiceKey } from '../data/services';
import { TLink } from '../layout/transition';
import { kindLabel } from '../project/media';
import styles from './Services.module.css';

/** Real projects that show each service. */
const RELATED: Record<ServiceKey, string[]> = {
  brand: ['logo-design', 'monogram-designs', 'nihtek'],
  web: ['krypton-global-re', 'asas-capital', 'amblitz-design'],
  uiux: ['unicorn-medi-spa', 'not-gone-yet', 'nihtek'],
  motion: ['motion-graphic-product-intro', 'logo-animation', 'product-introduction-video'],
  print: ['brochure-design', 'presentation-design'],
  social: ['promotional-offer-video', 'product-introduction-reel', 'fitness-education-youtube-ad'],
};

export function Services() {
  const [open, setOpen] = useState<ServiceKey | null>(services[0].key);

  return (
    <>
      <PageIntro
        title="Services"
        lede="Six disciplines under one roof, so the identity, the website and the film are made by the same hands and read as one brand."
        aside={
          <Button to="/contact" variant="secondary">
            Start a project
          </Button>
        }
      />

      <section className={styles.services} data-theme="dark" aria-label="Services">
        {services.map((s, i) => {
          const isOpen = open === s.key;
          const related = RELATED[s.key].map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean);
          return (
            <Reveal as="article" key={s.key} className={styles.item} data-step={i + 1} y={24}>
              <h2 className={styles.h}>
                <button
                  type="button"
                  className={styles.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`svc-${s.key}`}
                  id={`svc-${s.key}-t`}
                  onClick={() => setOpen(isOpen ? null : s.key)}
                >
                  <span className={styles.name}>{s.name}</span>
                  <span className={styles.line}>{s.line}</span>
                  <span className={styles.toggle} aria-hidden="true">
                    <Icon name="plus" size={20} />
                  </span>
                </button>
              </h2>
              <div
                id={`svc-${s.key}`}
                role="region"
                aria-labelledby={`svc-${s.key}-t`}
                className={styles.panel}
                data-open={isOpen || undefined}
                {...({ inert: isOpen ? undefined : '' } as object)}
              >
                <div className={styles.panelClip}>
                  <div className={styles.panelInner}>
                    <div className={styles.panelText}>
                      <p className={styles.desc}>{s.desc}</p>
                      <ul className={styles.tags} aria-label="Includes">
                        {s.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <div className={styles.related}>
                        <p className={styles.relatedLabel}>See it in</p>
                        <ul>
                          {related.map((p) =>
                            p ? (
                              <li key={p.slug}>
                                <TLink to={`/projects/${p.slug}`} className={styles.relatedLink}>
                                  <span>{p.title}</span>
                                  <span className={styles.relatedKind}>{kindLabel[p.kind]}</span>
                                  <Icon name="arrow-right" size={16} />
                                </TLink>
                              </li>
                            ) : null,
                          )}
                        </ul>
                      </div>
                    </div>
                    <div className={styles.visual} data-shape={serviceShape(s.key)}>
                      <ServiceVisual service={s.key} />
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </section>

      <section className={styles.how} data-theme="light" aria-labelledby="how-title">
        <SplitText as="h2" id="how-title" className={styles.howTitle} text={'One studio,\nfrom brief to launch.'} />
        <div className={styles.howGrid}>
          {[
            ['Research first', 'Every project starts with the business, its market, its audience and its competition, before a single design decision is made.'],
            ['Made from scratch', 'No templates and no themes. What we deliver is specific to the business it was made for.'],
            ['Built, not handed off', 'We design and build the websites ourselves, with motion planned from the first sketch.'],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 100} className={styles.howItem}>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
        <div className={styles.howFoot}>
          <Button to="/process" variant="secondary">
            How a project runs
          </Button>
        </div>
      </section>
    </>
  );
}
