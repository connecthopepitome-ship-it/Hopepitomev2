'use client';

import { ArrowRight } from 'lucide-react';
import { ONE_TIME_SERVICES } from '@/lib/creative-studio/data';
import { useStudio } from './StudioContext';
import styles from './creative-studio.module.css';
import { Container, cx, SectionHeading } from './ui';

export function OneTimeServices() {
  const { requestQuote } = useStudio();

  return (
    <section id="one-time" aria-labelledby="cs-onetime-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-onetime-title"
          index="06"
          eyebrow="One-time creative services"
          title={
            <>
              Just need <em className="italic">one design?</em>
            </>
          }
          intro="Single pieces of work at competitive rates. Every project is quoted on scope, size, number of variations and complexity."
        />

        <div className="mt-14 border-t border-[var(--cs-ink)]">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">One-time creative services</caption>
            <thead className="sr-only">
              <tr>
                <th scope="col">Service</th>
                <th scope="col">Details</th>
                <th scope="col">Enquire</th>
              </tr>
            </thead>
            <tbody>
              {ONE_TIME_SERVICES.map((s, i) => (
                <tr key={s.id} className="group border-b border-[var(--cs-line)] align-baseline">
                  <th scope="row" className="py-5 pr-4 font-normal sm:py-6">
                    <span className="flex items-baseline gap-4">
                      <span className={cx(styles.eyebrow, 'hidden w-8 text-[var(--cs-accent-deep)] sm:inline')}>{String(i + 1).padStart(2, '0')}</span>
                      <span className={cx(styles.serif, 'text-[1.5rem] leading-tight text-[var(--cs-ink)] sm:text-[1.875rem]')}>{s.name}</span>
                    </span>
                    <span className="mt-1 block text-[0.8125rem] text-[var(--cs-muted)] sm:hidden">{s.note}</span>
                  </th>
                  <td className="hidden py-6 pr-4 text-[0.9375rem] text-[var(--cs-ink-soft)] sm:table-cell">{s.note}</td>
                  <td className="py-5 pl-3 text-right sm:py-6">
                    <button
                      type="button"
                      onClick={() => requestQuote({ service: s.service, projectType: 'one-time' })}
                      className="inline-flex min-h-[40px] items-center gap-2 whitespace-nowrap rounded-full border border-[var(--cs-line-strong)] px-4 text-[0.8125rem] font-semibold text-[var(--cs-ink)] transition-colors hover:bg-[var(--cs-ink)] hover:text-[var(--cs-paper)]"
                      aria-label={`Get a quote for ${s.name.toLowerCase()}`}
                    >
                      Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-6 max-w-2xl text-[0.8125rem] leading-relaxed text-[var(--cs-muted)]">
          Competitive rates, quoted on request. Final pricing depends on scope and complexity, and is confirmed before work begins. Printing, stock photography, translations and paid media are not included.
        </p>
      </Container>
    </section>
  );
}
