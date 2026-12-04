import { Plus } from 'lucide-react';
import { FAQS } from '@/lib/creative-studio/data';
import styles from './creative-studio.module.css';
import { Container, cx, Eyebrow } from './ui';

/** Native <details> disclosure: keyboard and screen-reader friendly with no JavaScript. */
export function FAQSection() {
  return (
    <section id="faq" aria-labelledby="cs-faq-title" className="border-t border-[var(--cs-line)] bg-[var(--cs-card)] py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow index="11">FAQ</Eyebrow>
          <h2 id="cs-faq-title" className={cx(styles.serif, 'mt-5 text-[2.5rem] leading-[1.02] sm:text-[3.25rem]')}>
            Good questions, <em className="italic">straight answers.</em>
          </h2>
          <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">
            Anything else? Ask us in the enquiry form and we&apos;ll reply directly.
          </p>
        </div>
        <div className="lg:col-span-8">
          {FAQS.map((f) => (
            <details key={f.q} className={cx(styles.faq, 'group border-t border-[var(--cs-line-strong)] last:border-b')}>
              <summary className="flex items-start justify-between gap-6 py-6 text-left">
                <span className="text-[1.0625rem] font-semibold text-[var(--cs-ink)] sm:text-[1.125rem]">{f.q}</span>
                <Plus className={cx(styles.faqIcon, 'mt-0.5 h-5 w-5 shrink-0 text-[var(--cs-accent)]')} aria-hidden="true" />
              </summary>
              <p className="-mt-1 max-w-2xl pb-7 pr-10 text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
