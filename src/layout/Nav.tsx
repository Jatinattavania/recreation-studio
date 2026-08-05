import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import { navLinks } from '../data/nav';
import { useNavScroll } from '../hooks/useNavScroll';
import styles from './Nav.module.css';

export function Nav() {
  const scrolled = useNavScroll();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo} data-cursor="click">
        <div className={styles.logoR}>
          <img src={logo} alt="ReCreation Studio logo" />
        </div>
        <span>ReCreation Studio</span>
      </Link>

      <ul className={styles.links}>
        {navLinks.map((link) => (
          <li key={link.to}>
            <Link to={link.to} data-cursor={link.cursor}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>

      <Link to="/contact" className={styles.cta} data-cursor="click">
        Start a Project →
      </Link>

      <div
        className={styles.mobileToggle}
        data-cursor="click"
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </div>

      {menuOpen && (
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link to={link.to} data-cursor={link.cursor} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contact" data-cursor="click" onClick={() => setMenuOpen(false)}>
              Start a Project →
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
}
