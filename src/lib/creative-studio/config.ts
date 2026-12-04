/**
 * HOPEPITOME CREATIVE STUDIO — PAGE CONFIGURATION
 *
 * Everything here is scoped to the /creative-studio page. Nothing in this file
 * is imported by any other page.
 *
 * Contact details: only details that already exist and are published elsewhere
 * in this project are used. Do not add a phone number or WhatsApp link here
 * unless it is a verified business number.
 */

/** Verified studio email (already published in the parent site footer). */
export const CS_CONTACT_EMAIL = 'service@hopepitome.com';

/** Verified LinkedIn page (already published in the parent site footer). */
export const CS_LINKEDIN_URL = 'https://in.linkedin.com/company/hopepitome';

/**
 * WhatsApp business number, digits only with country code (e.g. 9715XXXXXXXX).
 * Intentionally empty by default: no verified WhatsApp number exists in the
 * project. Set NEXT_PUBLIC_CREATIVE_STUDIO_WHATSAPP at build time to enable the
 * WhatsApp actions. When empty, WhatsApp buttons are not rendered.
 */
export const CS_WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_CREATIVE_STUDIO_WHATSAPP || '').replace(/\D/g, '');

export function getWhatsAppUrl(message?: string): string | null {
  if (!CS_WHATSAPP_NUMBER || CS_WHATSAPP_NUMBER.length < 8) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${CS_WHATSAPP_NUMBER}${text}`;
}

/**
 * Enquiry submission endpoint.
 * Defaults to the existing site-wide lead endpoint (/api/enquiry), which is
 * handled by the Cloudflare Worker and records the lead in the CRM. The
 * endpoint is reused as-is; it is not modified for this page.
 *
 * Set NEXT_PUBLIC_CREATIVE_STUDIO_ENQUIRY_ENDPOINT="off" to disable server
 * submission. The form then tells the visitor honestly that online
 * submission is unavailable and offers a pre-filled email instead.
 */
const rawEndpoint = process.env.NEXT_PUBLIC_CREATIVE_STUDIO_ENQUIRY_ENDPOINT;
export const CS_ENQUIRY_ENDPOINT: string | null =
  rawEndpoint === 'off' ? null : rawEndpoint && rawEndpoint.trim() ? rawEndpoint.trim() : '/api/enquiry';
