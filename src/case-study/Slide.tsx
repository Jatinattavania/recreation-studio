import type { ReactNode } from 'react';
import { Reveal } from '../components/Reveal';
import type { SlideFrame, TitlePos } from '../types/caseStudy';
import styles from './CaseStudy.module.css';
import { useChrome } from './chrome';

const POS_CLASS: Record<TitlePos, string> = {
  tl: styles.titleTl,
  bl: styles.titleBl,
  bc: styles.titleBc,
  br: styles.titleBr,
  center: styles.titleCenter,
};

type SlideProps = SlideFrame & { children?: ReactNode };

/**
 * One full-viewport page of a case study.
 *
 * There are six **structurally different** layouts here, not one layout in six
 * colourways — where the title sits, whether the marks live on rails or in a
 * corner block, and how the page is divided all change per format:
 *
 * - `document`   marks on rails, body centred, title hanging off the bottom
 * - `dossier`    a fixed left sidebar carries number, title and marks
 * - `monograph`  title as a ruled band across the top of a keyline-framed page
 * - `manuscript` a running head, title inline above a narrow column, folio below
 * - `spec`       no rails at all; everything folded into a drawing title block
 * - `editorial`  a vertical split — title column left, body in the right column
 *
 * Every one renders the same `children` from the same data. The format decides
 * the frame, never the content.
 *
 * `.num` is filled by a CSS counter (see `.num::before`), so slide numbering
 * costs no props and no state.
 */
export function Slide({ title, titlePos = 'bl', sub, tone, bleed, children }: SlideProps) {
  const { studio, label, role, site, format } = useChrome();

  const cls = (...extra: (string | false | undefined)[]) =>
    [
      styles.slide,
      styles[`fmt${format[0].toUpperCase()}${format.slice(1)}`],
      tone === 'dark' ? styles.slideDark : '',
      bleed ? styles.slideBleed : '',
      ...extra,
    ]
      .filter(Boolean)
      .join(' ');

  const body = children ? <Reveal className={styles.body}>{children}</Reveal> : null;

  /* ---------------------------------------------------------------- dossier
     A fixed left column holds the number, the title and the marks; the body
     takes the rest. The title never hangs off the bottom here. */
  if (format === 'dossier') {
    return (
      <section className={cls()}>
        <aside className={styles.dossierSide}>
          <span className={styles.num} />
          {title && (
            <Reveal className={styles.dossierTitle}>
              <h2 className={styles.bigTitle}>
                {title}
                <span className={styles.dot}>.</span>
              </h2>
              {sub && <p className={styles.titleSub}>{sub}</p>}
            </Reveal>
          )}
          <div className={styles.dossierMarks}>
            <span className={styles.studio}>{studio}</span>
            <span className={styles.label}>{label}</span>
            <span className={styles.dossierFoot}>
              {role}
              <br />
              {site}
            </span>
          </div>
        </aside>
        <div className={styles.dossierMain}>{body}</div>
      </section>
    );
  }

  /* -------------------------------------------------------------- monograph
     A keyline-framed page. The title is a ruled band across the top, always —
     the body always sits beneath it. */
  if (format === 'monograph') {
    return (
      <section className={cls()}>
        <div className={styles.monoFrame}>
          <header className={styles.monoHead}>
            <span className={styles.monoMark}>{studio}</span>
            {title && (
              <Reveal className={styles.monoBand}>
                <span className={styles.monoRule} />
                <h2 className={styles.bigTitle}>{title}</h2>
                {sub && <p className={styles.titleSub}>{sub}</p>}
                <span className={styles.monoRule} />
              </Reveal>
            )}
          </header>
          {body}
          <footer className={styles.monoFoot}>
            <span>{label}</span>
            <span className={styles.num} />
            <span>{role}</span>
          </footer>
        </div>
      </section>
    );
  }

  /* ------------------------------------------------------------- manuscript
     A book page: running head, one narrow column with the title set inline at
     the top of it, and a folio centred at the foot. No separate title zone. */
  if (format === 'manuscript') {
    return (
      <section className={cls()}>
        <div className={styles.msRunHead}>
          <span>{label}</span>
          <span>{site}</span>
        </div>
        <div className={styles.msColumn}>
          {title && (
            <Reveal className={styles.msTitle}>
              <span className={styles.msChapter} />
              <h2 className={styles.bigTitle}>{title}</h2>
              {sub && <p className={styles.titleSub}>{sub}</p>}
            </Reveal>
          )}
          {body}
        </div>
        <div className={styles.msFolio}>
          <span className={styles.num} />
        </div>
      </section>
    );
  }

  /* -------------------------------------------------------------------- spec
     An engineering sheet. The rails are gone — the studio marks, the title and
     the sheet number are folded into a bordered title block in the corner,
     exactly where a drawing puts them. */
  if (format === 'spec') {
    return (
      <section className={cls()}>
        <span className={styles.specTick} data-corner="tl" aria-hidden="true" />
        <span className={styles.specTick} data-corner="tr" aria-hidden="true" />
        <span className={styles.specTick} data-corner="bl" aria-hidden="true" />
        {body}
        <Reveal className={styles.specBlock}>
          <div className={styles.specRow}>
            <span className={styles.specKey}>Title</span>
            <span className={styles.specVal}>{title ?? label}</span>
          </div>
          {sub && (
            <div className={styles.specRow}>
              <span className={styles.specKey}>Note</span>
              <span className={styles.specValSmall}>{sub}</span>
            </div>
          )}
          <div className={styles.specRow}>
            <span className={styles.specKey}>Project</span>
            <span className={styles.specValSmall}>{label}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specKey}>Drawn</span>
            <span className={styles.specValSmall}>
              {studio} · {role}
            </span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specKey}>Sheet</span>
            <span className={`${styles.specVal} ${styles.num}`} />
          </div>
        </Reveal>
      </section>
    );
  }

  /* --------------------------------------------------------------- editorial
     A magazine spread. A fixed title column on the left, the body in the wider
     column beside it — the two read side by side rather than stacked. */
  if (format === 'editorial') {
    return (
      <section className={cls()}>
        <div className={styles.edTitleCol}>
          <span className={`${styles.num} ${styles.edNum}`} />
          {title && (
            <Reveal className={styles.edTitle}>
              <span className={styles.edRule} />
              <h2 className={styles.bigTitle}>{title}</h2>
              {sub && <p className={styles.titleSub}>{sub}</p>}
            </Reveal>
          )}
          <div className={styles.edFoot}>
            <span>{role}</span>
            <span>{site}</span>
          </div>
        </div>
        <div className={styles.edBodyCol}>
          <div className={styles.edHead}>
            <span className={styles.studio}>{studio}</span>
            <span className={styles.rule} />
            <span className={styles.label}>{label}</span>
          </div>
          {body}
        </div>
      </section>
    );
  }

  /* --------------------------------------------------------------- document
     The original: marks on rails top and bottom, body centred, and the display
     title hanging off the bottom edge — `tl` and `center` being the two
     deliberate exceptions that lead instead. */
  const leads = titlePos === 'tl' || titlePos === 'center';
  const titleBlock = title ? (
    <Reveal className={`${styles.titleWrap} ${POS_CLASS[titlePos]}`} delay={leads ? undefined : 2}>
      <h2 className={styles.bigTitle}>
        {title}
        <span className={styles.dot}>.</span>
      </h2>
      {sub && <p className={styles.titleSub}>{sub}</p>}
    </Reveal>
  ) : null;

  return (
    <section className={cls(titlePos === 'center' && styles.slideCentered)}>
      <div className={styles.railTop}>
        <span className={styles.studio}>{studio}</span>
        <span className={styles.rule} />
        <span className={styles.label}>{label}</span>
      </div>

      {leads && titleBlock}
      {body}
      {!leads && titleBlock}

      <div className={styles.railBottom}>
        <span>{role}</span>
        <span>{site}</span>
      </div>
    </section>
  );
}
