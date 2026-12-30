import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { ClapMark } from '../../components/ClapMark';
import { ProgressButton } from '../../components/ProgressButton';
import { BOOKING_LENGTH, BOOKING_URL, FORM_ENDPOINT, STUDIO_EMAIL } from '../../data/contact';
import { IS_ARTIFACT } from '../../lib/routes';
import { prefersReducedMotion } from '../../motion/prefs';
import styles from './BriefForm.module.css';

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
  timeline: '',
  brief: '',
  meeting: 'No',
};

type Values = typeof EMPTY;
type Key = keyof Values;

const REQUIRED: Key[] = ['name', 'email', 'service', 'timeline', 'brief'];

/* The claude.ai preview reloads the page when a new version is published; it
   hands back a snapshot so a half-written brief survives. The live site has no
   such host, so this is a no-op there. */
type Hot = {
  snapshot?: (take: () => unknown) => void;
  ready?: (start: (data: unknown) => void) => void;
  data?: unknown;
};
const hot: Hot | undefined = IS_ARTIFACT
  ? (window as unknown as { claude?: { hot?: Hot } }).claude?.hot
  : undefined;

function restore(data: unknown): Partial<Values> {
  const saved = (data as { values?: Record<string, unknown> } | undefined)?.values;
  if (!saved) return {};
  const out: Partial<Values> = {};
  (Object.keys(EMPTY) as Key[]).forEach((k) => {
    if (typeof saved[k] === 'string') out[k] = saved[k] as string;
  });
  return out;
}

const MAIL_FIELDS: [Key, string][] = [
  ['name', 'Name'],
  ['email', 'Email'],
  ['company', 'Company'],
  ['industry', 'Industry'],
  ['service', 'Service needed'],
  ['timeline', 'Timeline'],
  ['meeting', 'Wants a call'],
  ['brief', 'Project description'],
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function problem(key: Key, v: Values): string {
  const value = v[key].trim();
  if (key === 'email' && value && !EMAIL_RE.test(value)) return 'That email address looks incomplete.';
  if (!REQUIRED.includes(key) || value) return '';
  return {
    name: 'Tell us who to reply to.',
    email: 'We need an email address to reply to.',
    service: 'Pick the service closest to what you need.',
    timeline: 'Pick a rough timeline — it can change.',
    brief: 'A sentence or two about the project is enough.',
  }[key as 'name' | 'email' | 'service' | 'timeline' | 'brief'];
}

/** The brief, written into the visitor's own mail app. */
function composeMail(v: Values) {
  const subject = `Project brief — ${v.name || 'New enquiry'}`;
  const body = MAIL_FIELDS.map(([k, label]) => `${label}: ${v[k] || '—'}`).join('\n');
  return `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * The brief. Five details are needed and the bar along the top fills as they
 * are given; problems are named under the field they belong to. It posts to
 * FormSubmit, which forwards it to the studio inbox. The preview build never
 * sends anything and says so.
 */
export function BriefForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>(() => ({ ...EMPTY, ...restore(hot?.data) }));
  const [errors, setErrors] = useState<Partial<Record<Key, string>>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'arrived' | 'sent' | 'error' | 'preview'>('idle');
  const [failure, setFailure] = useState('');

  const latest = useRef(values);
  latest.current = values;
  useEffect(() => {
    if (!hot) return;
    hot.snapshot?.(() => ({ values: latest.current }));
    hot.ready?.((data) => {
      const back = restore(data);
      if (Object.keys(back).length) setValues((prev) => ({ ...prev, ...back }));
    });
  }, []);

  const set = (key: Key, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    if (status === 'preview' || status === 'error') setStatus('idle');
  };
  const onInput = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    set(e.target.name as Key, e.target.value);
  const onBlur = (key: Key) => {
    const msg = values[key] ? problem(key, values) : '';
    setErrors((prev) => ({ ...prev, [key]: msg || undefined }));
  };

  const filled = REQUIRED.filter((k) => values[k].trim() && !problem(k, values)).length;
  const ready = filled === REQUIRED.length;

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'sending' || status === 'arrived') return;
    const found: Partial<Record<Key, string>> = {};
    (Object.keys(EMPTY) as Key[]).forEach((k) => {
      const msg = problem(k, values);
      if (msg) found[k] = msg;
    });
    setErrors(found);
    const first = (Object.keys(EMPTY) as Key[]).find((k) => found[k]);
    if (first) {
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }

    if (IS_ARTIFACT) {
      setStatus('preview');
      return;
    }

    setStatus('sending');
    try {
      const body = new FormData();
      MAIL_FIELDS.forEach(([k, label]) => body.append(label, values[k].trim() || '—'));
      body.append('_replyto', values.email);
      body.append(
        '_subject',
        `New brief — ${values.name} · ${values.service}${values.meeting === 'Yes' ? ' · CALL REQUESTED' : ''}`,
      );
      body.append('_template', 'table');
      body.append('_captcha', 'false');
      /* a mail service that has gone quiet counts as a failure after 15 seconds */
      const giveUp = new AbortController();
      const timer = setTimeout(() => giveUp.abort(), 15_000);
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
        signal: giveUp.signal,
      }).finally(() => clearTimeout(timer));
      const data = (await res.json().catch(() => null)) as { success?: string | boolean; message?: string } | null;
      const ok = res.ok && data?.success !== 'false' && data?.success !== false;
      if (!ok) throw new Error(data?.message || `Request failed (${res.status})`);
      /* the button draws its tick, then the thank-you takes its place */
      setStatus('arrived');
      setTimeout(() => setStatus('sent'), prefersReducedMotion() ? 500 : 1100);
    } catch (err) {
      setFailure(
        err instanceof DOMException && err.name === 'AbortError'
          ? 'the mail service did not answer'
          : err instanceof TypeError
            ? 'no connection to the mail service'
            : err instanceof Error
              ? err.message
              : '',
      );
      setStatus('error');
    }
  };

  if (status === 'sent') {
    return (
      <div className={styles.sent} role="status">
        <ClapMark className={styles.sentMark} clapKey={1} />
        <h2 className={styles.sentTitle}>Thanks{values.name ? `, ${values.name.trim().split(' ')[0]}` : ''}.</h2>
        <p className={styles.sentText}>
          Your brief is with a creative director now. You'll have a reply within 24 hours at{' '}
          <strong>{values.email}</strong>.
        </p>
        <div className={styles.sentActions}>
          {BOOKING_URL && (
            <Button href={BOOKING_URL} external>
              {`Pick a time for a ${BOOKING_LENGTH} call`}
            </Button>
          )}
          <Button
            variant="secondary"
            icon={null}
            onClick={() => {
              setValues(EMPTY);
              setStatus('idle');
            }}
          >
            Send another brief
          </Button>
        </div>
      </div>
    );
  }

  const field = (key: Key) => ({
    id: `${uid}-${key}`,
    name: key,
    value: values[key],
    onChange: onInput,
    onBlur: () => onBlur(key),
    required: REQUIRED.includes(key),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `${uid}-${key}-err` : undefined,
  });

  const err = (key: Key) =>
    errors[key] ? (
      <p id={`${uid}-${key}-err`} className={styles.error}>
        {errors[key]}
      </p>
    ) : null;

  const choices = (key: 'service' | 'timeline', options: string[], legend: string) => (
    <fieldset className={styles.fieldset} aria-describedby={errors[key] ? `${uid}-${key}-err` : undefined}>
      <legend className={styles.label}>{legend}</legend>
      <div className={styles.chips} id={`${uid}-${key}`} tabIndex={-1}>
        {options.map((opt) => (
          <label key={opt} className={styles.chip}>
            <input type="radio" name={key} value={opt} checked={values[key] === opt} onChange={() => set(key, opt)} />
            <span>{opt}</span>
          </label>
        ))}
      </div>
      {err(key)}
    </fieldset>
  );

  return (
    <form className={styles.form} onSubmit={submit} noValidate aria-describedby={`${uid}-progress`}>
      <div className={styles.progress}>
        <div className={styles.progressTrack} aria-hidden="true">
          {REQUIRED.map((k, i) => (
            <span key={k} data-on={i < filled || undefined} />
          ))}
        </div>
        <p id={`${uid}-progress`} className={styles.progressText} aria-live="polite">
          {ready ? 'Ready to send.' : `${filled} of ${REQUIRED.length} required details`}
        </p>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${uid}-name`}>
            Your name
          </label>
          <input className={styles.input} type="text" autoComplete="name" data-claude-hot="name" {...field('name')} />
          {err('name')}
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${uid}-email`}>
            Email
          </label>
          <input
            className={styles.input}
            type="email"
            autoComplete="email"
            inputMode="email"
            data-claude-hot="email"
            {...field('email')}
          />
          {err('email')}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${uid}-company`}>
            Company <span className={styles.opt}>Optional</span>
          </label>
          <input className={styles.input} type="text" autoComplete="organization" {...field('company')} />
        </div>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${uid}-industry`}>
            Industry <span className={styles.opt}>Optional</span>
          </label>
          <select className={`${styles.input} ${styles.select}`} {...field('industry')}>
            <option value="">Choose one</option>
            {INDUSTRIES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      {choices('service', SERVICES, 'What do you need?')}
      {choices('timeline', TIMELINES, 'When do you need it?')}

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${uid}-brief`}>
          About the project
        </label>
        <textarea
          className={`${styles.input} ${styles.textarea}`}
          rows={5}
          placeholder="What are you building, who is it for, and what does success look like?"
          {...field('brief')}
        />
        {err('brief')}
      </div>

      {BOOKING_URL && (
        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={values.meeting === 'Yes'}
            onChange={(e) => set('meeting', e.target.checked ? 'Yes' : 'No')}
          />
          <span>I'd like a {BOOKING_LENGTH} call to talk it through</span>
        </label>
      )}

      {status === 'error' && (
        <p className={styles.failure} role="alert">
          The brief didn't send{failure ? ` (${failure})` : ''}. Nothing is lost: try again, or{' '}
          <a href={composeMail(values)}>send it by email</a>.
        </p>
      )}

      {status === 'preview' && (
        <p className={styles.notice} role="status">
          This is a preview, so nothing was sent. On the live site this brief goes straight to the studio inbox.
        </p>
      )}

      <div className={styles.submitRow}>
        <ProgressButton
          state={status === 'sending' ? 'busy' : status === 'arrived' ? 'done' : 'idle'}
          busyLabel="Sending the brief…"
          doneLabel="Sent"
        >
          Send the brief
        </ProgressButton>
        <p className={styles.note}>A creative director replies personally within 24 hours.</p>
      </div>
    </form>
  );
}
