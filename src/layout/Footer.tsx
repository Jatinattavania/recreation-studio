import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <div className={styles.brandName}>
            <img src={logo} alt="ReCreation Studio" className={styles.brandLogo} />
            ReCreation Studio
          </div>
          <div className={styles.brandDesc}>
            A premium creative agency that builds every brand, website, and visual experience
            from scratch. No templates. Pure creation.
          </div>
          <div className={styles.socials}>
            <a href="#" className={styles.social} data-cursor="click">
              in
            </a>
            <a href="#" className={styles.social} data-cursor="click">
              𝕏
            </a>
            <a href="#" className={styles.social} data-cursor="click">
              ▶
            </a>
            <a href="#" className={styles.social} data-cursor="click">
              📸
            </a>
          </div>
        </div>
        <div className={styles.col}>
          <h4>Services</h4>
          <Link to="/services" data-cursor="click">
            Brand Identity
          </Link>
          <Link to="/services" data-cursor="click">
            Web Design & Dev
          </Link>
          <Link to="/services" data-cursor="click">
            UI/UX Design
          </Link>
          <Link to="/services" data-cursor="click">
            Motion & Video
          </Link>
          <Link to="/services" data-cursor="click">
            Packaging & Print
          </Link>
          <Link to="/services" data-cursor="click">
            Social Media
          </Link>
        </div>
        <div className={styles.col}>
          <h4>Company</h4>
          <Link to="/about" data-cursor="click">
            About Us
          </Link>
          <Link to="/works" data-cursor="click">
            Our Work
          </Link>
          <Link to="/process" data-cursor="click">
            Process
          </Link>
          <Link to="/#testimonials" data-cursor="click">
            Testimonials
          </Link>
          <Link to="/contact" data-cursor="click">
            Contact
          </Link>
        </div>
        <div className={styles.col}>
          <h4>Get Started</h4>
          <Link to="/contact" data-cursor="click">
            Start a Project
          </Link>
          <a href="mailto:hello@recreationstudio.in" data-cursor="click">
            Email Us
          </a>
        </div>
      </div>
      <div className={styles.bottom}>
        <div className={styles.copy}>© 2025 ReCreation Studio. All rights reserved.</div>
        <div className={styles.tagline}>BRANDING · DESIGN · WEB · UI/UX · VIDEO · & MORE</div>
      </div>
    </footer>
  );
}
