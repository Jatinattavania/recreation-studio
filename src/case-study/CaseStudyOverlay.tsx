import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { useOverlay } from '../hooks/useOverlay';
import { useScrollProgress } from '../hooks/useScrollProgress';
import type { CaseStudy } from '../types/caseStudy';
import styles from './CaseStudy.module.css';
import { ChromeProvider } from './chrome';
import { Slide } from './Slide';
import { SlideBody } from './SlideBody';

/**
 * A case study opens as a window over the Works page — the grid stays mounted
 * behind it and closing puts you back exactly where you were. Same conventions
 * as `ProjectModal`: body scroll lock, Escape to close, backdrop click to close.
 */
export function CaseStudyOverlay({ study, onClose }: { study: CaseStudy; onClose: () => void }) {
  const windowRef = useRef<HTMLDivElement>(null);
  const progress = useScrollProgress(windowRef);

  // Scroll lock, Escape and the document title — shared with the gallery and
  // player overlays so the three can't drift apart.
  useOverlay({ onClose, title: study.label });

  // A different case study reuses this window — start it at the top.
  useEffect(() => {
    windowRef.current?.scrollTo(0, 0);
  }, [study.slug]);

  const { studio, label, role, site, accent, accentInk, slides, format = 'document' } = study;

  return (
    // The accent lives on the backdrop so the close button inherits it too.
    <div
      className={styles.backdrop}
      style={{ '--accent': accent, '--accent-ink': accentInk } as CSSProperties}
      onClick={onClose}
      data-cursor="click"
    >
      <div className={styles.window} ref={windowRef} onClick={(e) => e.stopPropagation()}>
        <div className={styles.progress} style={{ transform: `scaleX(${progress})` }} />
        <ChromeProvider value={{ studio, label, role, site, format }}>
          {/* Every format override in CaseStudy.module.css hangs off this. */}
          <div className={styles.root} data-format={format}>
            {slides.map((slide, i) => (
              <Slide
                key={`${slide.kind}-${i}`}
                title={slide.title}
                titlePos={slide.titlePos}
                sub={slide.sub}
                tone={slide.tone}
                bleed={slide.bleed}
              >
                {SlideBody(slide)}
              </Slide>
            ))}
          </div>
        </ChromeProvider>
      </div>
      <button
        type="button"
        className={styles.close}
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Close case study"
        data-cursor="click"
      >
        ✕
      </button>
    </div>
  );
}
