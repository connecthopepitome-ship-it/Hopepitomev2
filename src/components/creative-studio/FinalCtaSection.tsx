import { ArrowUpRight, Linkedin, Mail, MapPin, MessageCircle } from 'lucide-react';
import { CS_CONTACT_EMAIL, CS_LINKEDIN_URL, getWhatsAppUrl } from '@/lib/creative-studio/config';
import { CreativeEnquiryForm } from './CreativeEnquiryForm';
import styles from './creative-studio.module.css';
import { Container, cx, Eyebrow } from './ui';

export function FinalCtaSection() {
  const whatsapp = getWhatsAppUrl('Hello HOPEPITOME Creative Studio, I would like to discuss a project.');

  return (
    <section
      id="get-a-quote"
      aria-labelledby="cs-cta-title"
      className={cx(styles.night, 'bg-[var(--cs-night)] py-20 text-[var(--cs-on-night)] sm:py-28')}
    >
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <Eyebrow index="12" tone="night">
            Get a quote
          </Eyebrow>
          <h2 id="cs-cta-title" className={cx(styles.serif, 'mt-6 text-[3rem] leading-[0.98] sm:text-[4rem] lg:text-[4.75rem]')}>
            Let&apos;s build something <em className="italic text-[#f0b8a6]">remarkable.</em>
          </h2>
          <p className="mt-6 max-w-md text-[1.0625rem] leading-relaxed text-[var(--cs-on-night-muted)]">
            Share a few details and we&apos;ll come back with ideas, a clear scope and a written quotation. No obligation, no pressure.
          </p>

          <ul className="mt-10 space-y-3">
            <li>
              <a
                href={`mailto:${CS_CONTACT_EMAIL}?subject=${encodeURIComponent('Creative Studio enquiry')}`}
                className="group flex min-h-[56px] items-center justify-between gap-4 border border-white/20 px-5 transition-colors hover:border-white/60"
              >
                <span className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-[#f0b8a6]" aria-hidden="true" />
                  <span>
                    <span className="block text-[0.75rem] text-[var(--cs-on-night-muted)]">Email us</span>
                    <span className="block font-semibold">{CS_CONTACT_EMAIL}</span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
              </a>
            </li>
            {whatsapp ? (
              <li>
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[56px] items-center justify-between gap-4 border border-white/20 px-5 transition-colors hover:border-white/60"
                >
                  <span className="flex items-center gap-3">
                    <MessageCircle className="h-5 w-5 text-[#f0b8a6]" aria-hidden="true" />
                    <span>
                      <span className="block text-[0.75rem] text-[var(--cs-on-night-muted)]">Chat on WhatsApp</span>
                      <span className="block font-semibold">Message the studio</span>
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  <span className="sr-only">(opens WhatsApp in a new tab)</span>
                </a>
              </li>
            ) : (
              <li className="flex items-start gap-3 border border-dashed border-white/20 px-5 py-4 text-[0.875rem] text-[var(--cs-on-night-muted)]">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#f0b8a6]" aria-hidden="true" />
                <span>Prefer WhatsApp? Add your WhatsApp number in the form and we&apos;ll message you there.</span>
              </li>
            )}
            <li>
              <a
                href={CS_LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[56px] items-center justify-between gap-4 border border-white/20 px-5 transition-colors hover:border-white/60"
              >
                <span className="flex items-center gap-3">
                  <Linkedin className="h-5 w-5 text-[#f0b8a6]" aria-hidden="true" />
                  <span className="font-semibold">Hopepitome on LinkedIn</span>
                </span>
                <ArrowUpRight className="h-4 w-4 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <p className="mt-8 flex items-center gap-2 text-[0.875rem] text-[var(--cs-on-night-muted)]">
            <MapPin className="h-4 w-4 text-[#f0b8a6]" aria-hidden="true" /> Serving businesses across India and the UAE
          </p>
        </div>

        <div className="lg:col-span-7">
          <CreativeEnquiryForm />
        </div>
      </Container>
    </section>
  );
}
