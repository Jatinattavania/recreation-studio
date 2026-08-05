import { useState } from 'react';
import type { FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import styles from './Contact.module.css';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Reveal delay={2} as="form" className={styles.formWrap} onSubmit={handleSubmit}>
      <div className={styles.row}>
        <div className={styles.group}>
          <label>Your Name</label>
          <input type="text" placeholder="Rahul Sharma" required />
        </div>
        <div className={styles.group}>
          <label>Email Address</label>
          <input type="email" placeholder="you@company.com" required />
        </div>
      </div>
      <div className={styles.row}>
        <div className={styles.group}>
          <label>Company</label>
          <input type="text" placeholder="Company or Brand Name" />
        </div>
        <div className={styles.group}>
          <label>Industry</label>
          <select defaultValue="">
            <option value="">Select Industry</option>
            <option>Technology & SaaS</option>
            <option>Retail & Fashion</option>
            <option>Food & Hospitality</option>
            <option>Healthcare</option>
            <option>Real Estate</option>
            <option>Education</option>
            <option>Finance & Fintech</option>
            <option>Other</option>
          </select>
        </div>
      </div>
      <div className={styles.group}>
        <label>Service Needed</label>
        <select defaultValue="">
          <option value="">What do you need?</option>
          <option>Brand Identity & Logo</option>
          <option>Web Design & Development</option>
          <option>UI/UX Design</option>
          <option>Motion & Video</option>
          <option>Packaging & Print</option>
          <option>Social Media Creative</option>
          <option>Full Brand Package</option>
        </select>
      </div>
      <div className={styles.group}>
        <label>Project Description</label>
        <textarea placeholder="Tell us about your business, your goals, and what you'd like to achieve…" />
      </div>
      <div className={styles.group}>
        <label>Timeline</label>
        <select defaultValue="">
          <option value="">When do you need this?</option>
          <option>As soon as possible</option>
          <option>Within 2–4 weeks</option>
          <option>1–2 months</option>
          <option>Flexible</option>
        </select>
      </div>
      <button
        type="submit"
        className={`${styles.submit} ${submitted ? styles.submitted : ''}`}
        data-cursor="click"
        disabled={submitted}
      >
        {submitted ? "✓ Brief Sent! We'll be in touch within 24 hours." : 'Send Project Brief →'}
      </button>
    </Reveal>
  );
}
