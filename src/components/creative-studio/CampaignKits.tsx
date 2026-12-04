'use client';

import { CAMPAIGN_KITS, formatPrice } from '@/lib/creative-studio/data';
import { CountrySelector } from './CountrySelector';
import { AnimatedPrice } from './PricingSection';
import { Reveal } from './Reveal';
import { useStudio } from './StudioContext';
import styles from './creative-studio.module.css';
import { Container, cx, SectionHeading } from './ui';

export function CampaignKits() {
  const { country, requestQuote } = useStudio();

  return (
    <section id="kits" aria-labelledby="cs-kits-title" className="border-t border-[var(--cs-line)] bg-[var(--cs-sage)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-kits-title"
          index="07"
          eyebrow="Productised campaign kits"
          title={
            <>
              Ready-made kits for <em className="italic">the moments that matter.</em>
            </>
          }
          intro="A bundled set of creatives for one clear goal, at one example price. Exact deliverables are confirmed in your quotation."
          aside={
            <div className="mt-6">
              <CountrySelector />
            </div>
          }
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAMPAIGN_KITS.map((k, i) => (
            <Reveal as="li" key={k.id} delay={i * 0.05} className="flex flex-col border border-[var(--cs-line-strong)] bg-[var(--cs-card)] p-6">
              <p className={cx(styles.eyebrow, 'text-[var(--cs-accent-deep)]')}>Kit {String(i + 1).padStart(2, '0')}</p>
              <h3 className={cx(styles.serif, 'mt-4 text-[1.75rem] leading-[1.05] text-[var(--cs-ink)]')}>{k.name}</h3>
              <p className="mt-3 text-[0.875rem] leading-relaxed text-[var(--cs-ink-soft)]">{k.forWhom}</p>
              <p className="mt-6 text-[0.75rem] font-semibold uppercase tracking-wide text-[var(--cs-muted)]">Typically includes</p>
              <ul className="mt-2 flex-1 space-y-1.5 text-[0.875rem] text-[var(--cs-ink)]">
                {k.typically.map((t) => (
                  <li key={t} className="flex gap-2">
                    <span aria-hidden="true" className="text-[var(--cs-accent)]">—</span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-[var(--cs-line)] pt-5">
                <p className="text-[0.75rem] text-[var(--cs-muted)]">Example price</p>
                <AnimatedPrice value={formatPrice(country, k.prices[country])} className={cx(styles.serif, 'mt-1 block text-[2.25rem] leading-none text-[var(--cs-ink)]')} />
              </div>
              <button
                type="button"
                onClick={() => requestQuote({ service: k.name, projectType: 'one-time' })}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--cs-ink)] px-5 text-[0.875rem] font-semibold text-[var(--cs-ink)] transition-colors hover:bg-[var(--cs-ink)] hover:text-[var(--cs-paper)]"
              >
                Ask about this kit
              </button>
            </Reveal>
          ))}
        </ul>
        <p className="mt-6 text-[0.8125rem] text-[var(--cs-muted)]">
          Kit contents shown are typical examples. Exact deliverables, formats and quantities are confirmed in your quotation.
        </p>
      </Container>
    </section>
  );
}
