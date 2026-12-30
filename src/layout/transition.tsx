import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useHref, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { ClapMark } from '../components/ClapMark';
import { prefersReducedMotion } from '../motion/prefs';
import { refreshScroll, restoreScroll, scrollToTop } from '../motion/scroll';
import { IS_ARTIFACT, toHashName } from '../lib/routes';
import { loadRoute } from '../pages';
import { ProjectHeroMedia } from '../project/media';
import styles from './Transition.module.css';

/*
 * Moving between pages is a cut. The default cut is a black slate that wipes
 * up over the page, claps, and wipes off the new one. Opening a project from
 * its card is the other cut: the card's picture opens to fill the screen and
 * becomes the top of the project page, which is drawn underneath in the same
 * place, so the hand-over is invisible.
 */

export type Expand = { slug: string; rect: DOMRect; radius: number };
type GoOptions = { expand?: Expand };

type Ctx = {
  go: (to: string, opts?: GoOptions) => void;
  /**
   * Leaves the page the way the visitor came in: one step back in history,
   * landing where they were scrolled. With no history inside the site (a
   * shared link), it goes to `fallback` instead.
   */
  back: (fallback?: string, opts?: { instant?: boolean }) => void;
  /** False while a cut covers the page, so intros wait for the reveal. */
  ready: boolean;
  setReady: (ready: boolean) => void;
};

const TransitionContext = createContext<Ctx>({ go: () => {}, back: () => {}, ready: true, setReady: () => {} });

/** The last scroll position of each path, for the preview build's own Back. */
export const scrollByPath = new Map<string, number>();

export const useGo = () => useContext(TransitionContext).go;
export const useBack = () => useContext(TransitionContext).back;
export const usePageReady = () => useContext(TransitionContext).ready;
export const useSetPageReady = () => useContext(TransitionContext).setReady;

const frame = () => new Promise<void>((r) => requestAnimationFrame(() => r()));
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const CUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

export function TransitionProvider({ children, initiallyReady }: { children: ReactNode; initiallyReady: boolean }) {
  const navigate = useNavigate();
  const location = useLocation();
  const navType = useNavigationType();
  const here = useRef(location.pathname);
  here.current = location.pathname;
  const hereKey = useRef(location.key);
  hereKey.current = location.key;
  const busy = useRef(false);
  /* true while a restore is moving the page, so its scrolling isn't saved */
  const restoring = useRef(false);
  const popped = useRef<() => void>();
  const curtain = useRef<HTMLDivElement>(null);
  const [clapKey, setClapKey] = useState(0);
  const [ready, setReady] = useState(initiallyReady);
  const [expand, setExpand] = useState<(Expand & { out: boolean }) | null>(null);
  const covered = useRef<() => void>();
  const positions = useRef(new Map<string, number>());

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  /* Remember where each history entry was scrolled, for back and forward.
     Nothing is recorded while a cut or a restore is moving the page. */
  useEffect(() => {
    const key = location.key;
    const path = location.pathname;
    const save = () => {
      if (busy.current || restoring.current) return;
      positions.current.set(key, window.scrollY);
      scrollByPath.set(path, window.scrollY);
    };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location.key, location.pathname]);

  /* Back and Forward land where that page was left. */
  useEffect(() => {
    if (navType !== 'POP') return;
    const y = positions.current.get(location.key) ?? 0;
    restoring.current = true;
    restoreScroll(y).finally(() => {
      restoring.current = false;
      popped.current?.();
      popped.current = undefined;
    });
  }, [location.key, navType]);

  /** Records where the page is before a cut takes it away. */
  const remember = useCallback(() => {
    positions.current.set(hereKey.current, window.scrollY);
    scrollByPath.set(here.current, window.scrollY);
  }, []);

  const go = useCallback(
    async (to: string, opts: GoOptions = {}) => {
      const path = to.split('#')[0] || here.current;
      if (busy.current) return;
      if (path === here.current) {
        scrollToTop(false);
        return;
      }
      remember();
      busy.current = true;
      /* The next page's code is fetched while the cut closes over this one,
         and the cut only opens once it is here. If it can't be fetched (the
         site was updated since this tab opened, say), the browser makes the
         move itself. */
      const arrived = loadRoute(path).then(
        () => true,
        () => false,
      );
      const navigateWhenHere = async () => {
        if (await arrived) navigate(to);
        else {
          window.location.assign(import.meta.env.BASE_URL.replace(/\/$/, '') + to);
          await new Promise(() => {});
        }
      };
      try {
        if (prefersReducedMotion()) {
          await navigateWhenHere();
          await frame();
          scrollToTop();
          refreshScroll();
          return;
        }

        if (opts.expand) {
          setReady(false);
          await new Promise<void>((resolve) => {
            covered.current = resolve;
            setExpand({ ...opts.expand!, out: false });
          });
          await navigateWhenHere();
          await frame();
          await frame();
          scrollToTop();
          refreshScroll();
          setReady(true);
          setExpand((e) => (e ? { ...e, out: true } : e));
          await wait(420);
          setExpand(null);
          return;
        }

        const el = curtain.current;
        if (!el) {
          await navigateWhenHere();
          return;
        }
        setReady(false);
        el.style.visibility = 'visible';
        setClapKey((k) => k + 1);
        await el.animate([{ transform: 'translate3d(0,100%,0)' }, { transform: 'translate3d(0,0,0)' }], {
          duration: 520,
          easing: CUT,
          fill: 'forwards',
        }).finished;
        await navigateWhenHere();
        await frame();
        await frame();
        scrollToTop();
        refreshScroll();
        await wait(120);
        setReady(true);
        await el.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,-100%,0)' }], {
          duration: 680,
          easing: CUT,
          fill: 'forwards',
        }).finished;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.visibility = 'hidden';
      } finally {
        busy.current = false;
      }
    },
    [navigate, remember],
  );

  const back = useCallback(
    async (fallback = '/projects', opts: { instant?: boolean } = {}) => {
      if (busy.current) return;
      /* the first page of a visit has no history inside the site */
      if (hereKey.current === 'default') {
        go(fallback);
        return;
      }
      remember();
      const landed = new Promise<void>((resolve) => {
        popped.current = resolve;
        setTimeout(resolve, 1600);
      });
      const el = curtain.current;
      /* keyboard and reduced motion: a plain step back, no cut */
      if (opts.instant || prefersReducedMotion() || !el) {
        navigate(-1);
        return;
      }
      busy.current = true;
      try {
        setReady(false);
        el.style.visibility = 'visible';
        setClapKey((k) => k + 1);
        await el.animate([{ transform: 'translate3d(0,100%,0)' }, { transform: 'translate3d(0,0,0)' }], {
          duration: 520,
          easing: CUT,
          fill: 'forwards',
        }).finished;
        navigate(-1);
        await landed;
        await wait(120);
        setReady(true);
        await el.animate([{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(0,-100%,0)' }], {
          duration: 680,
          easing: CUT,
          fill: 'forwards',
        }).finished;
        el.getAnimations().forEach((a) => a.cancel());
        el.style.visibility = 'hidden';
      } finally {
        busy.current = false;
      }
    },
    [go, navigate, remember],
  );

  const value = useMemo(() => ({ go, back, ready, setReady }), [go, back, ready]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div ref={curtain} className={styles.curtain} aria-hidden="true">
        <ClapMark className={styles.curtainMark} clapKey={clapKey || undefined} />
      </div>
      {expand && <ExpandOverlay {...expand} onCovered={() => covered.current?.()} />}
    </TransitionContext.Provider>
  );
}

function ExpandOverlay({ slug, rect, radius, out, onCovered }: Expand & { out: boolean; onCovered: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const from = `inset(${rect.top}px ${vw - rect.right}px ${vh - rect.bottom}px ${rect.left}px round ${radius}px)`;
    const anim = el.animate([{ clipPath: from }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], {
      duration: 1000,
      easing: CUT,
      fill: 'forwards',
    });
    inner.current?.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], {
      duration: 1000,
      easing: CUT,
      fill: 'forwards',
    });
    anim.finished.then(onCovered, onCovered);
    // run once per overlay
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <div ref={ref} className={`${styles.expand} ${out ? styles.expandOut : ''}`} data-theme="dark" aria-hidden="true">
      <div ref={inner} className={styles.expandInner}>
        <ProjectHeroMedia slug={slug} />
      </div>
    </div>,
    document.body,
  );
}

type TLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
  /** Open with the card-to-page cut, starting from this picture. */
  expand?: () => Expand | undefined;
};

/** An internal link that moves with the cut instead of a hard jump. */
export const TLink = forwardRef<HTMLAnchorElement, TLinkProps>(function TLink(
  { to, onClick, onPointerEnter, onFocus, children, expand, ...rest },
  ref,
) {
  const go = useGo();
  /* reaching for a link starts fetching its page; a failure here is retried on the click */
  const fetchAhead = () => void loadRoute(to).catch(() => {});
  const routerHref = useHref(to);
  const href = IS_ARTIFACT ? `#${toHashName(to)}` : routerHref;
  return (
    <a
      ref={ref}
      href={href}
      onPointerEnter={(e) => {
        onPointerEnter?.(e);
        fetchAhead();
      }}
      onFocus={(e) => {
        onFocus?.(e);
        fetchAhead();
      }}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        const from = expand?.();
        go(to, from ? { expand: from } : undefined);
      }}
      {...rest}
    >
      {children}
    </a>
  );
});
