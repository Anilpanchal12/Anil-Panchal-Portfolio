import { useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { contactInfo } from '../data/socials';
import { siteConfig } from '../config/site';
import MagneticButton from './MagneticButton';

const initialValues = { name: '', email: '', subject: '', message: '' };

function validate(values) {
  const errs = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errs.name = 'Please enter your name (minimum 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errs.email = 'Please enter a valid email address.';
  }
  if (!values.subject.trim() || values.subject.trim().length < 3) {
    errs.subject = 'Please add a short subject line.';
  }
  if (!values.message.trim() || values.message.trim().length < 15) {
    errs.message = 'Please write at least 15 characters.';
  }
  return errs;
}

export default function ContactForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (status.type !== 'idle') setStatus({ type: 'idle', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(values);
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
        setStatus({ type: 'success', message: 'Message sent successfully. Thank you for reaching out.' });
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
  };

  const inputBase =
    'w-full border bg-paper px-3.5 py-3 text-sm text-ink placeholder:text-stone/70 transition focus:border-signal focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="editorial-card space-y-5 p-6 sm:p-9">
      <div className="border-b border-line pb-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-signal">
          Direct Message
        </p>
        <h3 className="mt-1 font-display text-2xl font-bold text-ink">
          Write a note
        </h3>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            placeholder="Your name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'error-name' : undefined}
            className={`${inputBase} ${errors.name ? 'border-signal' : 'border-line-strong'}`}
          />
          {errors.name && (
            <p id="error-name" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'error-email' : undefined}
            className={`${inputBase} ${errors.email ? 'border-signal' : 'border-line-strong'}`}
          />
          {errors.email && (
            <p id="error-email" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
              <AlertCircle className="h-3.5 w-3.5" />
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={handleChange}
          placeholder="Data Analyst Opportunity / Project Inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'error-subject' : undefined}
          className={`${inputBase} ${errors.subject ? 'border-signal' : 'border-line-strong'}`}
        />
        {errors.subject && (
          <p id="error-subject" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-stone"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={handleChange}
          placeholder="Share details about the opportunity, project, or question..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'error-message' : undefined}
          className={`${inputBase} resize-none ${errors.message ? 'border-signal' : 'border-line-strong'}`}
        />
        {errors.message && (
          <p id="error-message" className="mt-1.5 flex items-center gap-1 text-xs text-signal">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.message}
          </p>
        )}
      </div>

      {status.type !== 'idle' && (
        <div
          role="status"
          className={`flex items-start gap-2.5 border p-3.5 text-xs leading-relaxed sm:text-sm ${
            status.type === 'error'
              ? 'border-signal bg-accent-soft text-ink'
              : 'border-ink bg-surface text-ink'
          }`}
        >
          {status.type === 'error' ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
          )}
          <span>{status.message}</span>
        </div>
      )}

      <MagneticButton
        type="submit"
        disabled={status.type === 'submitting'}
        className="editorial-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-editorial px-6 py-3.5 font-mono text-xs font-medium uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        <Send className="h-3.5 w-3.5" />
        {status.type === 'submitting' ? 'Sending...' : 'Send Message'}
      </MagneticButton>
    </form>
  );
}
