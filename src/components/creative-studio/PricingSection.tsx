'use client';

import { Check, Minus } from 'lucide-react';
import { PLAN_EXCLUSIONS, PLANS } from '@/lib/creative-studio/data';
import { useStudio } from './StudioContext';
import styles from './creative-studio.module.css';
import { buttonStyles, Container, cx, SectionHeading } from './ui';

export function PricingSection() {
  const { requestQuote } = useStudio();

  return (
    <section id="pricing" aria-labelledby="cs-pricing-title" className="bg-[var(--cs-card)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-pricing-title"
          index="05"
          eyebrow="Monthly subscription packages"
          title={
            <>
              Predictable plans, <em className="italic">clear deliverables.</em>
            </>
          }
          intro="Fixed monthly deliverables at competitive rates, so you always know what is coming. Tell us about your business and we will send a tailored quotation for India or the UAE."
        />

        <ul className="mt-14 grid gap-px border border-[var(--cs-line)] bg-[var(--cs-line)] lg:grid-cols-3">
          {PLANS.map((plan) => {
            const dark = plan.highlighted;
            return (
              <li
                key={plan.id}
                className={cx(
                  'relative flex flex-col p-7 sm:p-9',
                  dark ? cx(styles.night, 'bg-[var(--cs-night)] text-[var(--cs-on-night)]') : 'bg-[var(--cs-card)]'
                )}
              >
                {dark && (
                  <p className={cx(styles.eyebrow, 'absolute right-7 top-7 text-[#f0b8a6] sm:right-9 sm:top-9')}>Recommended</p>
                )}
                <h3 className={cx(styles.serif, 'text-[2rem] leading-none')}>{plan.name}</h3>
                <p className={cx('mt-3 min-h-[3rem] text-[0.9375rem] leading-relaxed', dark ? 'text-[var(--cs-on-night-muted)]' : 'text-[var(--cs-ink-soft)]')}>
                  {plan.tagline}
                </p>

                <p className={cx(styles.eyebrow, 'mt-8', dark ? 'text-[#f0b8a6]' : 'text-[var(--cs-accent-deep)]')}>Competitive monthly rates</p>
                <p className={cx(styles.serif, 'mt-2 text-[2.25rem] leading-none')}>Quote on request</p>

                <ul className={cx('mt-8 flex-1 space-y-3 border-t pt-6', dark ? 'border-white/15' : 'border-[var(--cs-line)]')}>
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[0.9375rem]">
                      <Check className={cx('mt-0.5 h-4 w-4 shrink-0', dark ? 'text-[#f0b8a6]' : 'text-[var(--cs-accent)]')} aria-hidden="true" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => requestQuote({ service: `${plan.name} plan`, projectType: 'monthly' })}
                  className={cx('mt-9 w-full', dark ? buttonStyles.light : buttonStyles.primary)}
                >
                  Enquire about {plan.name}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="mt-8 grid gap-6 border border-[var(--cs-line)] bg-[var(--cs-paper)] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <p className="text-[1rem] font-semibold text-[var(--cs-ink)]">Not included in any package</p>
            <p className="mt-1 text-[0.875rem] text-[var(--cs-muted)]">Quoted separately when you need them.</p>
          </div>
          <ul className="flex flex-wrap gap-2 lg:col-span-8">
            {PLAN_EXCLUSIONS.map((x) => (
              <li key={x} className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cs-line-strong)] px-3.5 py-1.5 text-[0.875rem] text-[var(--cs-ink-soft)]">
                <Minus className="h-3.5 w-3.5 text-[var(--cs-accent)]" aria-hidden="true" />
                {x}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[0.8125rem] text-[var(--cs-muted)]">
          Every plan is quoted at competitive rates for your market. Final scope, deliverables and price are confirmed in your written quotation before work begins.
        </p>
      </Container>
    </section>
  );
}
