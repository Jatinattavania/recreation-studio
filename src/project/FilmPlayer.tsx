import { useEffect, useRef, useState } from 'react';
import { Icon } from '../components/Icon';
import { Img } from '../components/Img';
import { ccvPlayerUrl } from '../lib/behance';
import { IS_ARTIFACT } from '../lib/routes';
import { hasFinePointer, slowNetwork } from '../motion/prefs';
import type { ReelProject, ReelSource } from '../types/project';
import { pictureOf } from './media';
import styles from './FilmPlayer.module.css';

function embedUrl(v: ReelSource) {
  if (v.provider === 'behance') return ccvPlayerUrl(v.player, true);
  if (v.provider === 'youtube') return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`;
  return `https://player.vimeo.com/video/${v.id}?autoplay=1`;
}

export function watchUrl(v: ReelSource) {
  if (v.provider === 'behance') return v.url;
  if (v.provider === 'youtube') return `https://youtu.be/${v.id}`;
  return `https://vimeo.com/${v.id}`;
}

export const providerName: Record<ReelSource['provider'], string> = { behance: 'Behance', youtube: 'YouTube', vimeo: 'Vimeo' };

/**
 * poster   only our still and the Play button
 * warming  Behance's player is loading behind the still
 * ready    it holds its first seconds: a click goes straight through to it
 * starting Play was pressed too early for that: a player that starts itself
 * playing  the still has gone
 */
type Phase = 'poster' | 'warming' | 'ready' | 'starting' | 'playing';

/**
 * A film behind its own still. Behance's player takes a chain of thirty files
 * to show its first picture, about eight seconds on a slow line, so it is
 * loaded behind the still as soon as the page opens. It has no remote
 * control, so once it is ready the still lets the visitor's click fall through
 * onto the player itself, and the film moves at once. The player can't tell us
 * it is ready either: we give it as long again as its own files took, and a
 * click before that opens the version that starts by itself.
 */
export function FilmPlayer({ p }: { p: ReelProject }) {
  const [phase, setPhase] = useState<Phase>('poster');
  /* which player is in the frame: the one that waits, or the one that starts itself */
  const [startsItself, setStartsItself] = useState(false);
  const frame = useRef<HTMLIFrameElement>(null);
  const asked = useRef(0);
  const wait = useRef<ReturnType<typeof setTimeout>>();
  const pic = pictureOf(p);
  const where = providerName[p.video.provider];
  const player = p.video.provider === 'behance' ? p.video.player : null;

  useEffect(() => {
    if (!player || IS_ARTIFACT || slowNetwork()) return;
    /* a moment for our own still to go first */
    const t = setTimeout(() => {
      asked.current = performance.now();
      setPhase((s) => (s === 'poster' ? 'warming' : s));
    }, 400);
    return () => clearTimeout(t);
  }, [player]);

  useEffect(() => () => clearTimeout(wait.current), []);

  /* the click lands in the player, so all we see is that it now has the focus */
  useEffect(() => {
    if (phase !== 'ready') return;
    const check = () => {
      if (document.activeElement === frame.current) setPhase('playing');
    };
    const onBlur = () => setTimeout(check);
    window.addEventListener('blur', onBlur);
    const id = setInterval(check, 300);
    return () => {
      window.removeEventListener('blur', onBlur);
      clearInterval(id);
    };
  }, [phase]);

  const loaded = () => {
    clearTimeout(wait.current);
    if (phase === 'warming') {
      /* Not every phone lets the page see that a tap went into the player, so
         a tap always opens the self-starting one, by now from the cache. */
      if (!hasFinePointer()) return;
      const grace = Math.min(6000, Math.max(1800, performance.now() - asked.current));
      wait.current = setTimeout(() => setPhase((s) => (s === 'warming' ? 'ready' : s)), grace);
    } else if (phase === 'starting') {
      wait.current = setTimeout(() => setPhase('playing'), 700);
    }
  };

  const play = () => {
    setStartsItself(true);
    setPhase('starting');
  };

  const src = phase === 'poster' || IS_ARTIFACT ? null : player && !startsItself ? ccvPlayerUrl(player, false) : embedUrl(p.video);

  return (
    <div className={styles.player} data-vertical={p.ratio === '9:16' || undefined} data-phase={phase}>
      {src && (
        <iframe
          /* a new frame, not a new address in the old one: Back must not step through players */
          key={src}
          ref={frame}
          className={styles.frame}
          src={src}
          title={`${p.title}, video`}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          tabIndex={phase === 'playing' ? undefined : -1}
          onLoad={loaded}
        />
      )}
      <div className={styles.cover} {...({ inert: phase === 'playing' ? '' : undefined } as object)}>
        {pic ? (
          <Img src={pic.src} alt={pic.alt} w={pic.w} h={pic.h} className={styles.poster} eager />
        ) : (
          <div className={styles.titleCard} style={{ background: p.bg }}>
            <span>{p.title}</span>
          </div>
        )}
        <div className={styles.shade} aria-hidden="true" />
        {IS_ARTIFACT ? (
          <a className={styles.play} href={watchUrl(p.video)} target="_blank" rel="noopener noreferrer" data-cursor="play">
            <span className={styles.playDisc}>
              <Icon name="play" size={26} />
            </span>
            <span className={styles.playText}>Watch on {where}</span>
          </a>
        ) : (
          <button type="button" className={styles.play} onClick={play} data-cursor="play">
            <span className={styles.playDisc}>
              <Icon name="play" size={26} />
              <svg className={styles.ring} viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="48" pathLength={100} />
              </svg>
            </span>
            <span className={styles.playText} aria-live="polite">
              {phase === 'starting' ? 'Loading the film' : `Play ${p.title}`}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
