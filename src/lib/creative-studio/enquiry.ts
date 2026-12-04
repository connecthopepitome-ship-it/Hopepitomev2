/**
 * HOPEPITOME CREATIVE STUDIO — ENQUIRY VALIDATION & SUBMISSION ADAPTER
 *
 * Client-side validation for the Creative Studio enquiry form, plus a small
 * adapter that maps the form onto the payload accepted by the existing
 * site-wide endpoint (POST /api/enquiry, handled in src/worker.ts and
 * validated by src/lib/enquiry.ts). That endpoint is reused unchanged.
 *
 * Honesty rules:
 *  - The form only reports success when the server responds with success.
 *  - If submission is disabled by config, the visitor is told so and offered
 *    a pre-filled email instead. Nothing pretends to have been sent.
 */

import { CS_CONTACT_EMAIL, CS_ENQUIRY_ENDPOINT } from './config';
import { COUNTRIES, type CountryCode } from './data';

export type ProjectType = 'one-time' | 'monthly';

export interface CreativeEnquiryValues {
  country: CountryCode;
  businessName: string;
  contactPerson: string;
  email: string;
  phone: string;
  businessCategory: string;
  service: string;
  projectType: ProjectType | '';
  platform: string;
  budget: string;
  referenceLink: string;
  description: string;
  consent: boolean;
  /** Honeypot. Must stay empty. */
  website: string;
}

export type CreativeEnquiryErrors = Partial<Record<keyof CreativeEnquiryValues, string>>;

export const EMPTY_ENQUIRY: CreativeEnquiryValues = {
  country: 'IN',
  businessName: '',
  contactPerson: '',
  email: '',
  phone: '',
  businessCategory: '',
  service: '',
  projectType: '',
  platform: '',
  budget: '',
  referenceLink: '',
  description: '',
  consent: false,
  website: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateCreativeEnquiry(v: CreativeEnquiryValues): CreativeEnquiryErrors {
  const e: CreativeEnquiryErrors = {};
  if (v.businessName.trim().length < 2) e.businessName = 'Please enter your business name.';
  if (v.contactPerson.trim().length < 2) e.contactPerson = 'Please enter the name of the contact person.';
  else if (v.contactPerson.trim().length > 100) e.contactPerson = 'Please keep the name under 100 characters.';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address, like name@business.com.';
  const digits = v.phone.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 15) e.phone = 'Please enter a phone or WhatsApp number with country code.';
  if (!v.businessCategory) e.businessCategory = 'Please choose your business category.';
  if (!v.service) e.service = 'Please choose the service you need.';
  if (!v.projectType) e.projectType = 'Please choose one-time or monthly.';
  if (v.referenceLink.trim()) {
    try {
      const u = new URL(v.referenceLink.trim());
      if (u.protocol !== 'https:' && u.protocol !== 'http:') throw new Error('protocol');
    } catch {
      e.referenceLink = 'Please paste a full link starting with https://';
    }
  }
  if (v.description.trim().length < 15) e.description = 'Please add a short description (at least 15 characters).';
  else if (v.description.trim().length > 3000) e.description = 'Please keep the description under 3,000 characters.';
  if (!v.consent) e.consent = 'Please confirm we may contact you about this enquiry.';
  return e;
}

function projectTypeLabel(t: ProjectType | ''): string {
  return t === 'monthly' ? 'Monthly subscription' : t === 'one-time' ? 'One-time project' : 'Not specified';
}

export function buildEnquirySummary(v: CreativeEnquiryValues): string {
  return [
    'Division: HOPEPITOME Creative Studio',
    `Country: ${COUNTRIES[v.country].label}`,
    `Business: ${v.businessName.trim()}`,
    `Business category: ${v.businessCategory}`,
    `Service required: ${v.service}`,
    `Project type: ${projectTypeLabel(v.projectType)}`,
    `Preferred platform: ${v.platform || 'Not specified'}`,
    `Budget range: ${v.budget || 'Not specified'}`,
    v.referenceLink.trim() ? `Reference link: ${v.referenceLink.trim()}` : null,
    '',
    'Project description:',
    v.description.trim(),
  ]
    .filter((line) => line !== null)
    .join('\n');
}

/** Payload shape accepted by the existing /api/enquiry endpoint (see src/lib/enquiry.ts). */
export function toSiteEnquiryPayload(v: CreativeEnquiryValues) {
  return {
    fullName: v.contactPerson.trim(),
    email: v.email.trim(),
    phoneWhatsapp: v.phone.trim(),
    businessName: v.businessName.trim(),
    serviceTitle: `Creative Studio · ${v.service}`,
    requirements: buildEnquirySummary(v),
    budgetRange: v.budget || 'Not specified',
    desiredTimeline: projectTypeLabel(v.projectType),
    attachmentUrl: v.referenceLink.trim() || undefined,
    consent: v.consent,
    botHoneypot: v.website,
  };
}

export function buildMailtoUrl(v: CreativeEnquiryValues): string {
  const subject = `Creative Studio enquiry · ${v.businessName.trim() || 'New business'}`;
  const body = `${buildEnquirySummary(v)}\n\nContact: ${v.contactPerson.trim()}\nEmail: ${v.email.trim()}\nPhone / WhatsApp: ${v.phone.trim()}`;
  return `mailto:${CS_CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export type SubmitResult =
  | { status: 'sent'; referenceCode?: string }
  | { status: 'disabled' }
  | { status: 'invalid'; message: string }
  | { status: 'error'; message: string };

export async function submitCreativeEnquiry(v: CreativeEnquiryValues): Promise<SubmitResult> {
  if (!CS_ENQUIRY_ENDPOINT) return { status: 'disabled' };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);

  try {
    const res = await fetch(CS_ENQUIRY_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(toSiteEnquiryPayload(v)),
      signal: controller.signal,
    });
    const data = (await res.json().catch(() => null)) as
      | { success?: boolean; referenceCode?: string; errors?: Record<string, string>; error?: string }
      | null;

    if (res.ok && data?.success === true) {
      return { status: 'sent', referenceCode: data.referenceCode };
    }
    if (res.status === 400 && data?.errors) {
      const first = Object.values(data.errors)[0];
      return { status: 'invalid', message: first || 'Some details could not be accepted. Please check the form.' };
    }
    return { status: 'error', message: 'Our server could not record your enquiry right now.' };
  } catch {
    return { status: 'error', message: 'We could not reach our server. Please check your connection.' };
  } finally {
    clearTimeout(timer);
  }
}
