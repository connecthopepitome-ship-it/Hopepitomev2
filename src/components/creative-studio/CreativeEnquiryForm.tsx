'use client';

import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail } from 'lucide-react';
import { CS_CONTACT_EMAIL } from '@/lib/creative-studio/config';
import {
  BUDGET_OPTIONS,
  BUSINESS_CATEGORIES,
  FORM_SERVICES,
  PLATFORM_OPTIONS,
  type CountryCode,
} from '@/lib/creative-studio/data';
import {
  buildMailtoUrl,
  EMPTY_ENQUIRY,
  submitCreativeEnquiry,
  validateCreativeEnquiry,
  type CreativeEnquiryErrors,
  type CreativeEnquiryValues,
} from '@/lib/creative-studio/enquiry';
import { useStudio } from './StudioContext';
import styles from './creative-studio.module.css';
import { cx } from './ui';

type Status =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; referenceCode?: string }
  | { kind: 'disabled' }
  | { kind: 'error'; message: string };

const FIELD_ORDER: Array<keyof CreativeEnquiryValues> = [
  'country',
  'businessName',
  'contactPerson',
  'email',
  'phone',
  'businessCategory',
  'service',
  'projectType',
  'platform',
  'budget',
  'referenceLink',
  'description',
  'consent',
];

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  hint?: string;
  children: ReactNode;
  className?: string;
}

function Field({ id, label, error, optional, hint, children, className }: FieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3 text-[0.875rem] font-semibold text-[var(--cs-ink)]">
        <span>{label}</span>
        {optional && <span className="text-[0.75rem] font-normal text-[var(--cs-muted)]">Optional</span>}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1 text-[0.75rem] text-[var(--cs-muted)]">
          {hint}
        </p>
      )}
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] text-[var(--cs-accent-deep)]">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function CreativeEnquiryForm() {
  const { country, setCountry, prefill } = useStudio();
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);

  const [values, setValues] = useState<CreativeEnquiryValues>({ ...EMPTY_ENQUIRY, country });
  const [errors, setErrors] = useState<CreativeEnquiryErrors>({});
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  // Keep the form's country in step with the page-wide selector.
  useEffect(() => {
    setValues((v) => (v.country === country ? v : { ...v, country, budget: '' }));
  }, [country]);

  // Apply "request a quote" pre-fills coming from pricing, kits and services.
  useEffect(() => {
    if (!prefill) return;
    setValues((v) => ({
      ...v,
      service: prefill.service && FORM_SERVICES.includes(prefill.service) ? prefill.service : v.service,
      projectType: prefill.projectType ?? v.projectType,
    }));
    if (status.kind === 'sent' || status.kind === 'error' || status.kind === 'disabled') setStatus({ kind: 'idle' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefill]);

  const update = <K extends keyof CreativeEnquiryValues>(key: K, value: CreativeEnquiryValues[K]) => {
    const next = { ...values, [key]: value };
    setValues(next);
    if (touched) setErrors(validateCreativeEnquiry(next));
    if (key === 'country') setCountry(value as CountryCode);
  };

  const onText = (key: keyof CreativeEnquiryValues) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    update(key, e.target.value as never);

  const describedBy = (name: keyof CreativeEnquiryValues, hint = false) =>
    [hint ? `${id(name)}-hint` : null, errors[name] ? `${id(name)}-error` : null].filter(Boolean).join(' ') || undefined;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status.kind === 'submitting') return;
    setTouched(true);
    const found = validateCreativeEnquiry(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      el?.focus();
      return;
    }

    setStatus({ kind: 'submitting' });
    const result = await submitCreativeEnquiry(values);

    if (result.status === 'sent') {
      setStatus({ kind: 'sent', referenceCode: result.referenceCode });
    } else if (result.status === 'disabled') {
      setStatus({ kind: 'disabled' });
    } else {
      setStatus({ kind: 'error', message: result.message });
    }
    requestAnimationFrame(() => statusRef.current?.focus());
  };

  const reset = () => {
    setValues({ ...EMPTY_ENQUIRY, country });
    setErrors({});
    setTouched(false);
    setStatus({ kind: 'idle' });
  };

  if (status.kind === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="bg-[var(--cs-card)] p-7 text-[var(--cs-ink)] sm:p-10">
        <CheckCircle2 className="h-9 w-9 text-[#2f6b4f]" aria-hidden="true" />
        <h3 className={cx(styles.serif, 'mt-5 text-[2.25rem] leading-tight')}>Thank you. Your enquiry has been sent.</h3>
        <p className="mt-4 text-[1rem] leading-relaxed text-[var(--cs-ink-soft)]">
          Our team has received your details and will reply by email or WhatsApp to discuss your requirements and next steps.
        </p>
        {status.referenceCode && (
          <p className="mt-6 inline-flex flex-wrap items-baseline gap-2 border border-[var(--cs-line-strong)] px-4 py-3 text-[0.9375rem]">
            <span className="text-[var(--cs-muted)]">Your reference</span>
            <strong className="font-mono tracking-wide">{status.referenceCode}</strong>
          </p>
        )}
        <button type="button" onClick={reset} className="mt-8 block text-[0.9375rem] font-semibold underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  const errorCount = Object.keys(errors).length;
  const inputCls = styles.field;

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-labelledby={`${uid}-title`}
      className="relative bg-[var(--cs-card)] p-6 text-[var(--cs-ink)] sm:p-10"
    >
      <h3 id={`${uid}-title`} className={cx(styles.serif, 'text-[2rem] leading-tight')}>
        Tell us about your project
      </h3>
      <p className="mt-2 text-[0.875rem] text-[var(--cs-muted)]">
        All fields are required unless marked optional. A member of our team will reply to you directly.
      </p>

      {touched && errorCount > 0 && (
        <p role="alert" className="mt-6 flex items-start gap-2 border-l-2 border-[var(--cs-accent)] bg-[var(--cs-accent-soft)] px-4 py-3 text-[0.875rem] text-[var(--cs-accent-deep)]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          Please check {errorCount === 1 ? 'the highlighted field' : `the ${errorCount} highlighted fields`} below.
        </p>
      )}

      <fieldset className="mt-8">
        <legend className="text-[0.875rem] font-semibold">Country</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(['IN', 'AE'] as CountryCode[]).map((c) => (
            <label
              key={c}
              className={cx(
                'flex min-h-[48px] cursor-pointer items-center gap-3 border px-4 text-[0.9375rem] transition-colors',
                values.country === c ? 'border-[var(--cs-ink)] bg-[var(--cs-paper)] font-semibold' : 'border-[var(--cs-line-strong)]'
              )}
            >
              <input
                type="radio"
                name="country"
                value={c}
                checked={values.country === c}
                onChange={() => update('country', c)}
                className="h-4 w-4 accent-[var(--cs-ink)]"
              />
              {c === 'IN' ? 'India' : 'UAE'}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id={id('businessName')} label="Business name" error={errors.businessName}>
          <input
            id={id('businessName')}
            name="businessName"
            type="text"
            autoComplete="organization"
            value={values.businessName}
            onChange={onText('businessName')}
            aria-invalid={Boolean(errors.businessName)}
            aria-describedby={describedBy('businessName')}
            className={inputCls}
          />
        </Field>
        <Field id={id('contactPerson')} label="Contact person" error={errors.contactPerson}>
          <input
            id={id('contactPerson')}
            name="contactPerson"
            type="text"
            autoComplete="name"
            value={values.contactPerson}
            onChange={onText('contactPerson')}
            aria-invalid={Boolean(errors.contactPerson)}
            aria-describedby={describedBy('contactPerson')}
            className={inputCls}
          />
        </Field>
        <Field id={id('email')} label="Email" error={errors.email}>
          <input
            id={id('email')}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={values.email}
            onChange={onText('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy('email')}
            className={inputCls}
          />
        </Field>
        <Field id={id('phone')} label="Phone / WhatsApp" error={errors.phone}>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder={values.country === 'IN' ? '+91' : '+971'}
            value={values.phone}
            onChange={onText('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy('phone')}
            className={inputCls}
          />
        </Field>
        <Field id={id('businessCategory')} label="Business category" error={errors.businessCategory}>
          <select
            id={id('businessCategory')}
            name="businessCategory"
            value={values.businessCategory}
            onChange={onText('businessCategory')}
            aria-invalid={Boolean(errors.businessCategory)}
            aria-describedby={describedBy('businessCategory')}
            className={inputCls}
          >
            <option value="">Select a category</option>
            {BUSINESS_CATEGORIES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id={id('service')} label="Required service" error={errors.service}>
          <select
            id={id('service')}
            name="service"
            value={values.service}
            onChange={onText('service')}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={describedBy('service')}
            className={inputCls}
          >
            <option value="">Select a service</option>
            {FORM_SERVICES.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-6" aria-describedby={errors.projectType ? `${id('projectType')}-error` : undefined}>
        <legend className="text-[0.875rem] font-semibold">Project type</legend>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {(
            [
              ['one-time', 'One-time project'],
              ['monthly', 'Monthly subscription'],
            ] as const
          ).map(([val, lbl]) => (
            <label
              key={val}
              className={cx(
                'flex min-h-[48px] cursor-pointer items-center gap-3 border px-4 text-[0.9375rem] transition-colors',
                values.projectType === val
                  ? 'border-[var(--cs-ink)] bg-[var(--cs-paper)] font-semibold'
                  : errors.projectType
                    ? 'border-[var(--cs-accent)]'
                    : 'border-[var(--cs-line-strong)]'
              )}
            >
              <input
                type="radio"
                name="projectType"
                value={val}
                checked={values.projectType === val}
                onChange={() => update('projectType', val)}
                className="h-4 w-4 accent-[var(--cs-ink)]"
              />
              {lbl}
            </label>
          ))}
        </div>
        {errors.projectType && (
          <p id={`${id('projectType')}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] text-[var(--cs-accent-deep)]">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.projectType}
          </p>
        )}
      </fieldset>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <Field id={id('platform')} label="Preferred platform" optional>
          <select id={id('platform')} name="platform" value={values.platform} onChange={onText('platform')} className={inputCls}>
            <option value="">Select a platform</option>
            {PLATFORM_OPTIONS.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field id={id('budget')} label={`Budget range (${values.country === 'IN' ? 'INR' : 'AED'})`} optional>
          <select id={id('budget')} name="budget" value={values.budget} onChange={onText('budget')} className={inputCls}>
            <option value="">Select a range</option>
            {BUDGET_OPTIONS[values.country].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </Field>
        <Field
          id={id('referenceLink')}
          label="Reference files link"
          optional
          hint="Share a Google Drive, Dropbox or website link to your logo, photos or examples."
          error={errors.referenceLink}
          className="sm:col-span-2"
        >
          <input
            id={id('referenceLink')}
            name="referenceLink"
            type="url"
            inputMode="url"
            placeholder="https://"
            value={values.referenceLink}
            onChange={onText('referenceLink')}
            aria-invalid={Boolean(errors.referenceLink)}
            aria-describedby={describedBy('referenceLink', true)}
            className={inputCls}
          />
        </Field>
        <Field id={id('description')} label="Project description" error={errors.description} className="sm:col-span-2">
          <textarea
            id={id('description')}
            name="description"
            rows={5}
            value={values.description}
            onChange={onText('description')}
            placeholder="What do you need, by when, and what would make it a success?"
            aria-invalid={Boolean(errors.description)}
            aria-describedby={describedBy('description')}
            className={cx(inputCls, 'resize-y')}
          />
        </Field>
      </div>

      {/* Honeypot: hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id('website')}>Website</label>
        <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onText('website')} />
      </div>

      <div className="mt-6">
        <label className="flex cursor-pointer items-start gap-3 text-[0.875rem] leading-relaxed text-[var(--cs-ink-soft)]">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => update('consent', e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? `${id('consent')}-error` : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-[var(--cs-ink)]"
          />
          <span>I agree that Hopepitome may contact me by email, phone or WhatsApp about this enquiry.</span>
        </label>
        {errors.consent && (
          <p id={`${id('consent')}-error`} className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] text-[var(--cs-accent-deep)]">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {errors.consent}
          </p>
        )}
      </div>

      {(status.kind === 'error' || status.kind === 'disabled') && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-8 border border-[var(--cs-accent)] bg-[var(--cs-accent-soft)] p-5 text-[0.9375rem]">
          <p className="font-semibold text-[var(--cs-accent-deep)]">
            {status.kind === 'disabled' ? 'Online submission is not available right now.' : `Your enquiry was not sent. ${status.message}`}
          </p>
          <p className="mt-1 text-[var(--cs-ink-soft)]">
            Your details are still in the form. {status.kind === 'error' ? 'You can try again, or ' : 'You can '}
            send them to us by email instead.
          </p>
          <a
            href={buildMailtoUrl(values)}
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--cs-ink)] px-5 text-[0.875rem] font-semibold text-[var(--cs-ink)] hover:bg-[var(--cs-ink)] hover:text-[var(--cs-paper)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" /> Email {CS_CONTACT_EMAIL}
          </a>
        </div>
      )}

      <button
        type="submit"
        disabled={status.kind === 'submitting'}
        aria-disabled={status.kind === 'submitting'}
        className="mt-8 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-[var(--cs-ink)] px-7 text-[1rem] font-semibold text-[var(--cs-paper)] transition-colors hover:bg-[var(--cs-accent-deep)] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
      >
        {status.kind === 'submitting' ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending enquiry…
          </>
        ) : (
          <>
            Send enquiry <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
      <p className="sr-only" aria-live="polite">
        {status.kind === 'submitting' ? 'Sending your enquiry.' : ''}
      </p>
    </form>
  );
}
