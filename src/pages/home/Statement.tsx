import { useEffect, useRef } from 'react';
import { Button } from '../../components/Button';
import { prefersReducedMotion } from '../../motion/prefs';
import { ScrollTrigger } from '../../motion/scroll';
import styles from './Statement.module.css';

const TEXT =
  'We are a designer-led studio for brand identity, websites and film. Every project starts with the business, its market, its audience and its competition, and ends in work made for that business alone. 80+ projects in four years, and not one template.';

/**
 * The studio in one paragraph, set large on night. The words light up as the
 * paragraph scrolls through the screen, so it reads at the pace of the page.
 */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>('[data-w]'));
    if (prefersReducedMotion()) {
      words.forEach((w) => w.setAttribute('data-on', ''));
      return;
    }
    let lit = -1;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      end: 'bottom 45%',
      onUpdate: (self) => {
        const n = Math.round(self.progress * words.length);
        if (n === lit) return;
        lit = n;
        words.forEach((w, i) => w.toggleAttribute('data-on', i < n));
      },
    });
    return () => st.kill();
  }, []);

  return (
    <section className={styles.statement} data-theme="dark" data-light="left" aria-label="About the studio">
      <p ref={ref} className={styles.text}>
        {TEXT.split(' ').map((word, i) => (
          <span key={i} data-w="" className={/^80\+$|^four$|^template\.$/.test(word) ? styles.key : undefined}>
            {word}{' '}
          </span>
        ))}
      </p>
      <div className={styles.foot}>
        <Button to="/about" variant="secondary">
          About the studio
        </Button>
        <Button to="/process" variant="ghost">
          How we work
        </Button>
      </div>
    </section>
  );
}
