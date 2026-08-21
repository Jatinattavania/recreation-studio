import { useEffect, useRef, useState } from 'react';
import type { PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-mark-light.png';
import { STUDIO_EMAIL as EMAIL } from '../data/contact';
import { pointerGlow } from '../lib/pointerGlow';
import styles from './Footer.module.css';

const services = [
  'Brand Identity',
  'Web Design & Dev',
  'UI/UX Design',
  'Motion & Video',
  'Packaging & Print',
  'Social Media',
];

const company = [
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/services' },
  { label: 'Process', to: '/process' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/*
 * Platform names only — no handles. The ones here previously were invented,
 * and a made-up @name on a real studio's footer is worse than no name at all.
 * Add the real handle beside the label once the accounts are confirmed, and
 * swap `#` for the real URL at the same time.
 */
const socials = [
  { label: 'LinkedIn', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'X', href: '#' },
  { label: 'YouTube', href: '#' },
];

/** The studio's local time, so the footer is showing something genuinely live. */
function useStudioClock() {
  const format = () =>
    new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());

  const [time, setTime] = useState(format);

  useEffect(() => {
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

/**
 * The footer, with things worth touching.
 *
 * Four bits of interaction, each earning its place rather than moving for the
 * sake of it: the email can be copied in one click (the most common thing
 * anyone wants from a footer), the CTA leans toward the cursor, the studio
 * wordmark lights under the pointer, and the clock is real — India time,
 * ticking. The clock is also the honest version of an "available now" badge,
 * since it tells you whether anyone is actually awake.
 */
export function Footer() {
  const time = useStudioClock();
  const [copied, setCopied] = useState(false);
  const ctaRef = useRef<HTMLAnchorElement>(null);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* Clipboard is unavailable outside secure contexts — the mailto link
         beside this still works, so there's nothing to recover from. */
    }
  };

  /* Magnetic CTA: nudges toward the pointer, springs back on leave. Written
     straight to the node — a re-render per pointer move would cost far more
     than the transform it sets. */
  const magnet = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = ctaRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.24;
    el.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  const releaseMagnet = () => {
    if (ctaRef.current) ctaRef.current.style.transform = '';
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.lead}>
        <div className={styles.leadText}>
          <span className={styles.leadLabel}>Start a project</span>
          <div className={styles.mailRow}>
            <a href={`mailto:${EMAIL}`} className={styles.leadMail} data-cursor="click">
              {EMAIL}
            </a>
            <button
              type="button"
              className={`${styles.copy} ${copied ? styles.copyDone : ''}`}
              onClick={copyEmail}
              data-cursor="click"
              aria-label={`Copy ${EMAIL} to clipboard`}
            >
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>

        <Link
          to="/contact"
          ref={ctaRef}
          className={styles.leadCta}
          data-cursor="click"
          onPointerMove={magnet}
          onPointerLeave={releaseMagnet}
        >
          Send a brief
          <span className={styles.leadArrow}>→</span>
        </Link>
      </div>

      <div className={styles.grid}>
        <div className={styles.brand}>
          <div className={styles.brandMark}>
            <img src={logo} alt="" className={styles.brandLogo} />
            <span className={styles.brandName}>ReCreation Studio</span>
          </div>
          <p className={styles.brandDesc}>
            A creative studio building every brand, website and visual experience from scratch.
            No templates.
          </p>
          <div className={styles.clock}>
            <span className={styles.clockDot} />
            <span className={styles.clockLabel}>India</span>
            <span className={styles.clockTime}>{time}</span>
          </div>
        </div>

        <div className={styles.col}>
          <h4>What we do</h4>
          <ul className={styles.plain}>
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Studio</h4>
          <ul className={styles.links}>
            {company.map((item) => (
              <li key={item.to}>
                <Link to={item.to} data-cursor="click">
                  <span className={styles.linkDash} />
                  <span className={styles.linkLabel}>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.col}>
          <h4>Elsewhere</h4>
          <ul className={styles.links}>
            {socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} data-cursor="click">
                  <span className={styles.linkDash} />
                  <span className={styles.linkLabel}>{social.label}</span>
                  <span className={styles.out}>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Lights under the pointer; flat and quiet otherwise. */}
      <div className={styles.wordmark} onPointerMove={pointerGlow} aria-hidden="true">
        ReCreation Studio
      </div>

      <div className={styles.bottom}>
        <span className={styles.copyright}>© 2026 ReCreation Studio</span>
        <span className={styles.place}>India · Available worldwide</span>
      </div>
    </footer>
  );
}
