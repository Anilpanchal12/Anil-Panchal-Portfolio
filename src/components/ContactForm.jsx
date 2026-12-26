import { useMemo, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { contactInfo } from '../data/socials';
import { siteConfig } from '../config/site';
import MagneticButton from './MagneticButton';
import HoldToConfirmButton from './HoldToConfirmButton';

const initialValues = { name: '', email: '', subject: '', message: '' };

function validateField(name, value) {
  const trimmed = value.trim();
  if (name === 'name') {
    if (!trimmed || trimmed.length < 2) return 'Please enter your name (minimum 2 characters).';
  }
  if (name === 'email') {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return 'Please enter a valid email address.';
  }
  if (name === 'subject') {
    if (!trimmed || trimmed.length < 3) return 'Please add a short subject line.';
  }
  if (name === 'message') {
    if (!trimmed || trimmed.length < 15) return 'Please write at least 15 characters.';
  }
  return '';
}

function validateAll(values) {
  const errs = {};
  Object.keys(initialValues).forEach((key) => {
    const err = validateField(key, values[key]);
    if (err) errs[key] = err;
  });
  return errs;
}

export default function ContactForm({ onSuccessBurst }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState('');
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const hasAnyInput = Object.values(values).some((v) => v.length > 0);
  const validFieldCount = useMemo(
    () => Object.keys(initialValues).filter((k) => !validateField(k, values[k])).length,
    [values]
  );
  const completionPct = (validFieldCount / 4) * 100;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    } else if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setFocusedField('');
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleClearForm = () => {
    setValues(initialValues);
    setTouched({});
    setErrors({});
    setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    const validationErrors = validateAll(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (siteConfig.contactFormEndpoint) {
      setStatus({ type: 'submitting', message: 'Sending your message...' });
      try {
        const res = await fetch(siteConfig.contactFormEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(values),
        });
        if (!res.ok) throw new Error('Request failed');
        setValues(initialValues);
        setTouched({});
        setStatus({
          type: 'success',
          message: 'Message sent successfully. Thank you for reaching out.',
        });
        onSuccessBurst?.(e);
      } catch {
        setStatus({
          type: 'error',
          message: `Unable to send right now. Please email ${contactInfo.email} directly.`,
        });
      }
      return;
    }

    const subject = encodeURIComponent(`[Portfolio] ${values.subject.trim()}`);
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    window.location.href = `mailto:${contactInfo.email}?subject=${subject}&body=${body}`;
    setStatus({
      type: 'success',
      message:
        'Your email client has been opened with your message pre-filled. Configure VITE_CONTACT_FORM_ENDPOINT in .env for direct submission.',
    });
    onSuccessBurst?.(e);
  };

  const isFieldValid = (name) => values[name].trim().length > 0 && !validateField(name, values[name]);

  const inputClass = (name) => {
    const hasErr = Boolean(errors[name]);
    const valid = isFieldValid(name);
    const active = focusedField === name;
    return [
      'w-full rounded-xl border bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted transition-all duration-150 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60',
      hasErr
        ? 'border-danger bg-danger-soft/40'
        : active
          ? 'border-signal ring-2 ring-signal/15'
          : valid
            ? 'border-success/60'
            : 'border-line-strong',
    ].join(' ');
  };

  const FieldMeta = ({ name, label, extra }) => {
    const valid = isFieldValid(name);
    const filled = values[name].trim().length > 0;
    return (
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor={`contact-${name}`}
          className={`font-mono text-[11px] font-medium transition-colors ${
            focusedField === name ? 'text-signal' : 'text-stone'
          }`}
        >
          {label}
        </label>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          {extra}
          {valid && (
            <span className="inline-flex items-center gap-1 font-medium text-success">
              <Check className="h-3 w-3" />
              Ready
            </span>
          )}
          {!valid && filled && touched[name] && (
            <span className="font-medium text-danger">Check</span>
          )}
        </div>
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="studio-card space-y-5 p-6 sm:p-9 lg:p-10">
      <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs font-medium text-signal">// send_message()</p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Write a message
          </h3>
        </div>

        <div className="w-full sm:w-44">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
            <span>Readiness</span>
            <span className={validFieldCount === 4 ? 'font-semibold text-success' : 'text-ink'}>
              {validFieldCount}/4
            </span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuenow={validFieldCount}
            aria-valuemin={0}
            aria-valuemax={4}
            aria-label="Form completion readiness"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-signal to-cobalt transition-[width] duration-300 ease-out"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <FieldMeta name="name" label="Name" />
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            onFocus={() => setFocusedField('name')}
            onBlur={handleBlur}
            disabled={status.type === 'submitting'}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={inputClass('name')}
          />
          {errors.name && (
            <p id="error-name" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-danger">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <FieldMeta name="email" label="Email" />
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            onFocus={() => setFocusedField('email')}
            onBlur={handleBlur}
            disabled={status.type === 'submitting'}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={inputClass('email')}
          />
          {errors.email && (
            <p id="error-email" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-danger">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <FieldMeta name="subject" label="Subject" />
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
          onFocus={() => setFocusedField('subject')}
          onBlur={handleBlur}
          disabled={status.type === 'submitting'}
          placeholder="Data Analyst Opportunity / Project Inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'error-subject' : undefined}
          className={inputClass('subject')}
        />
        {errors.subject && (
          <p id="error-subject" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-danger">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <FieldMeta
          name="message"
          label="Message"
          extra={
            <span className={values.message.trim().length >= 15 ? 'text-success' : 'text-muted'}>
              {values.message.trim().length}/15 min
            </span>
          }
        />
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          onFocus={() => setFocusedField('message')}
          onBlur={handleBlur}
          disabled={status.type === 'submitting'}
          placeholder="Share details about the opportunity, project, or question..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${inputClass('message')} resize-none`}
        />
        {errors.message && (
          <p id="error-message" role="alert" className="mt-1.5 flex items-center gap-1 text-xs text-danger">
            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
            {errors.message}
          </p>
        )}
      </div>

      {status.type === 'submitting' && (
        <div className="space-y-2 rounded-xl border border-line bg-paper-alt p-3.5" role="status" aria-live="polite">
          <p className="font-mono text-xs text-ink">{status.message}</p>
          <div className="h-1 w-full overflow-hidden rounded-full bg-line">
            <div className="skeleton-block h-full w-full" />
          </div>
        </div>
      )}

      {status.type !== 'idle' && status.type !== 'submitting' && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border p-4 text-xs leading-relaxed sm:text-sm ${
            status.type === 'error'
              ? 'border-danger/50 bg-danger-soft text-ink'
              : 'border-success/50 bg-success-soft text-ink'
          }`}
        >
          {status.type === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <MagneticButton
          type="submit"
          disabled={status.type === 'submitting'}
          className="studio-btn-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
        >
          <Send className="h-4 w-4" />
          {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
        </MagneticButton>

        {hasAnyInput && status.type !== 'submitting' && (
          <HoldToConfirmButton
            onConfirm={handleClearForm}
            holdLabel="Keep holding..."
            confirmedLabel="Form cleared"
            ariaLabel="Hold to clear contact form draft"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Hold to Clear
          </HoldToConfirmButton>
        )}
      </div>
    </form>
  );
}
