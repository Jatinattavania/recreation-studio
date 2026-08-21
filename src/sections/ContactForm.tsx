import { useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Reveal } from '../components/Reveal';
import { FORM_ENDPOINT, STUDIO_EMAIL } from '../data/contact';
import { pointerGlow } from '../lib/pointerGlow';
import styles from './Contact.module.css';

const SERVICES = [
  'Brand Identity',
  'Web Design & Dev',
  'UI/UX Design',
  'Motion & Video',
  'Packaging & Print',
  'Social Media',
  'Full Brand Package',
];

const TIMELINES = ['As soon as possible', 'Within 2–4 weeks', '1–2 months', 'Flexible'];

const INDUSTRIES = [
  'Technology & SaaS',
  'Retail & Fashion',
  'Food & Hospitality',
  'Healthcare',
  'Real Estate',
  'Education',
  'Finance & Fintech',
  'Other',
];

const EMPTY = {
  name: '',
  email: '',
  company: '',
  industry: '',
  service: '',
  brief: '',
  timeline: '',
};

/** The fields the completeness meter counts. `company` is genuinely optional. */
const COUNTED = ['name', 'email', 'industry', 'service', 'brief', 'timeline'] as const;

/**
 * How the brief is laid out in the notification email.
 *
 * FormSubmit builds its table from the *keys* it receives, so posting the raw
 * state keys meant a mail full of `brief` and `service` — readable to whoever
 * wrote the component and to nobody else. These are the labels, in the order
 * they should be read: who, how to reach them, what they want, when.
 */
const MAIL_FIELDS: [keyof typeof EMPTY, string][] = [
  ['name', 'Name'],
  ['email', 'Email'],
  ['company', 'Company'],
  ['industry', 'Industry'],
  ['service', 'Service needed'],
  ['timeline', 'Timeline'],
  ['brief', 'Project description'],
];

/** Turns the answers into the plain-text brief the mail fallback sends. */
function composeMail(values: typeof EMPTY) {
  const subject = `Project brief — ${values.name || 'New enquiry'}`;
  const body = [
    `Name:      ${values.name}`,
    `Email:     ${values.email}`,
    `Company:   ${values.company || '—'}`,
    `Industry:  ${values.industry || '—'}`,
    `Service:   ${values.service}`,
    `Timeline:  ${values.timeline}`,
    '',
    'Project description',
    '-------------------',
    values.brief,
  ].join('\n');

  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * The brief form.
 *
 * It used to validate and then do nothing at all — `setSubmitted(true)` and the
 * answers went nowhere. It now actually delivers:
 *
 * - with `FORM_ENDPOINT` set, it POSTs the fields to that form service, which
 *   forwards them to the studio inbox;
 * - with it empty, it falls back to opening the visitor's mail client with the
 *   whole brief pre-written, so a completed form is never silently lost.
 *
 * The site is static and `server.js` only serves files, so there is nothing
 * here that could send mail itself — see the note in `src/data/contact.ts`.
 */
export function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [missing, setMissing] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const submitted = status === 'sent';

  const set = (key: keyof typeof EMPTY, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setMissing((prev) => prev.filter((k) => k !== key));
  };

  const onInput = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    set(e.target.name as keyof typeof EMPTY, e.target.value);

  const filled = COUNTED.filter((key) => values[key].trim() !== '').length;
  const percent = Math.round((filled / COUNTED.length) * 100);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    /* The chip groups aren't native inputs, so `required` can't reach them. */
    const gaps = (['service', 'timeline'] as const).filter((key) => !values[key]);
    if (gaps.length) {
      setMissing(gaps);
      return;
    }

    /* No endpoint configured — hand the brief to the visitor's mail client
       rather than pretending it was sent. */
    if (!FORM_ENDPOINT) {
      window.location.href = composeMail(values);
      setStatus('sent');
      return;
    }

    setStatus('sending');
    try {
      const body = new FormData();
      /* Labelled and ordered — see MAIL_FIELDS. An em dash rather than a blank
         for the optional ones, so every row is present and an empty answer
         reads as answered-and-empty rather than as a missing field. */
      MAIL_FIELDS.forEach(([key, label]) => body.append(label, values[key].trim() || '—'));

      /* Reply-to, so answering the notification answers the person who wrote
         in rather than the form service. */
      body.append('_replyto', values.email);
      body.append('_subject', `New brief — ${values.name} · ${values.service}`);
      /* Lay the fields out as a table in the mail instead of one run-on line. */
      body.append('_template', 'table');
      /* No interstitial captcha page — the honeypot below does that job
         without making a real enquirer prove anything. */
      body.append('_captcha', 'false');

      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus('sent');
    } catch {
      /* Never swallow this: a brief the visitor believes was sent, and wasn't,
         is worse than an honest failure with a way to recover. */
      setStatus('error');
    }
  };

  return (
    <Reveal delay={2} as="form" className={styles.formWrap} onSubmit={handleSubmit}>
      <div className={styles.meterRow}>
        <span className={styles.meterLabel}>
          Brief {percent}% complete
          <span className={styles.meterHint}>
            {percent === 100 ? 'Ready to send' : `${COUNTED.length - filled} to go`}
          </span>
        </span>
        <span className={styles.meterTrack}>
          <span className={styles.meterFill} style={{ width: `${percent}%` }} />
        </span>
      </div>

      {/*
        Honeypot. Bots fill every field they find; a human never sees this one,
        so anything arriving with it filled is discarded by the form service.
        `tabIndex={-1}` and `autoComplete="off"` keep it away from keyboard
        users and password managers too.
      */}
      <input
        type="text"
        name="_honey"
        className={styles.honey}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="cf-name">Your Name</label>
          <input
            id="cf-name"
            name="name"
            type="text"
            placeholder="Rahul Sharma"
            value={values.name}
            onChange={onInput}
            required
          />
        </div>
        <div className={styles.group}>
          <label htmlFor="cf-email">Email Address</label>
          <input
            id="cf-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            value={values.email}
            onChange={onInput}
            required
          />
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.group}>
          <label htmlFor="cf-company">Company</label>
          <input
            id="cf-company"
            name="company"
            type="text"
            placeholder="Company or Brand Name"
            value={values.company}
            onChange={onInput}
          />
        </div>
        <div className={styles.group}>
          <label htmlFor="cf-industry">Industry</label>
          <select
            id="cf-industry"
            name="industry"
            value={values.industry}
            onChange={onInput}
            data-cursor="click"
          >
            <option value="">Select Industry</option>
            {INDUSTRIES.map((industry) => (
              <option key={industry}>{industry}</option>
            ))}
          </select>
        </div>
      </div>

      <div
        className={`${styles.group} ${missing.includes('service') ? styles.gap : ''}`}
        role="group"
        aria-labelledby="cf-service-label"
      >
        <span className={styles.groupLabel} id="cf-service-label">
          What do you need?
        </span>
        <div className={styles.chips}>
          {SERVICES.map((service) => (
            <button
              key={service}
              type="button"
              className={`${styles.chip} ${values.service === service ? styles.chipOn : ''}`}
              data-cursor="click"
              aria-pressed={values.service === service}
              onClick={() => set('service', service)}
            >
              {service}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.group}>
        <label htmlFor="cf-brief">Project Description</label>
        <textarea
          id="cf-brief"
          name="brief"
          placeholder="Tell us about your business, your goals, and what you'd like to achieve…"
          value={values.brief}
          onChange={onInput}
          required
        />
      </div>

      <div
        className={`${styles.group} ${missing.includes('timeline') ? styles.gap : ''}`}
        role="group"
        aria-labelledby="cf-timeline-label"
      >
        <span className={styles.groupLabel} id="cf-timeline-label">
          When do you need this?
        </span>
        <div className={styles.chips}>
          {TIMELINES.map((timeline) => (
            <button
              key={timeline}
              type="button"
              className={`${styles.chip} ${values.timeline === timeline ? styles.chipOn : ''}`}
              data-cursor="click"
              aria-pressed={values.timeline === timeline}
              onClick={() => set('timeline', timeline)}
            >
              {timeline}
            </button>
          ))}
        </div>
      </div>

      {missing.length > 0 && (
        <p className={styles.error} role="alert">
          Pick {missing.includes('service') ? 'a service' : ''}
          {missing.length === 2 ? ' and ' : ''}
          {missing.includes('timeline') ? 'a timeline' : ''} before sending.
        </p>
      )}

      {/* An honest failure with a way out, rather than a button that claims
          success while the brief went nowhere. */}
      {status === 'error' && (
        <p className={styles.error} role="alert">
          That didn&apos;t send. Email it straight to{' '}
          <a href={`mailto:${STUDIO_EMAIL}`} data-cursor="click">
            {STUDIO_EMAIL}
          </a>{' '}
          and we&apos;ll pick it up there.
        </p>
      )}

      <button
        type="submit"
        className={`${styles.submit} ${submitted ? styles.submitted : ''}`}
        data-cursor="click"
        disabled={status === 'sending' || submitted}
        onPointerMove={pointerGlow}
      >
        {status === 'sending' && 'Sending…'}
        {status === 'sent' && "✓ Brief Sent! We'll be in touch within 24 hours."}
        {(status === 'idle' || status === 'error') && 'Send Project Brief →'}
      </button>
    </Reveal>
  );
}
