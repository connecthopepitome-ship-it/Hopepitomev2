import Link from 'next/link';
import { CS_CONTACT_EMAIL, CS_LINKEDIN_URL } from '@/lib/creative-studio/config';
import { NAV_LINKS } from '@/lib/creative-studio/data';
import styles from './creative-studio.module.css';
import { Container, cx } from './ui';

/**
 * Page-specific footer. The parent site footer links to homepage-only anchors,
 * so it is left untouched and this footer is used on /creative-studio instead.
 */
export function CreativeFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--cs-line)] bg-[var(--cs-paper)] pt-16 text-[var(--cs-ink)]">
      <Container>
        <div className="grid gap-12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className={cx(styles.wordmark, 'text-[1.25rem] uppercase')}>Hopepitome</span>
              <span className={cx(styles.serif, 'whitespace-nowrap text-[1.4rem] italic text-[var(--cs-accent-deep)]')}>Creative Studio</span>
            </p>
            <p className={cx(styles.eyebrow, 'mt-4 text-[var(--cs-ink)]')}>Design. Create. Promote. Grow.</p>
            <p className="mt-4 max-w-sm text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">
              The creative design and digital marketing division of Hopepitome, serving businesses in India and the UAE.
            </p>
          </div>

          <nav aria-label="Creative Studio footer" className="lg:col-span-3">
            <p className={cx(styles.eyebrow, 'text-[var(--cs-muted)]')}>On this page</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[var(--cs-ink-soft)] hover:text-[var(--cs-ink)] hover:underline hover:underline-offset-4">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#get-a-quote" className="text-[var(--cs-ink-soft)] hover:text-[var(--cs-ink)] hover:underline hover:underline-offset-4">
                  Get a quote
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <p className={cx(styles.eyebrow, 'text-[var(--cs-muted)]')}>Hopepitome</p>
            <ul className="mt-4 space-y-2.5 text-[0.9375rem]">
              <li>
                <Link href="/" className="text-[var(--cs-ink-soft)] hover:text-[var(--cs-ink)] hover:underline hover:underline-offset-4">
                  Hopepitome home
                </Link>
              </li>
              <li>
                <Link href="/career-services" className="text-[var(--cs-ink-soft)] hover:text-[var(--cs-ink)] hover:underline hover:underline-offset-4">
                  Career Services
                </Link>
              </li>
              <li>
                <a href={`mailto:${CS_CONTACT_EMAIL}`} className="text-[var(--cs-ink-soft)] hover:text-[var(--cs-ink)] hover:underline hover:underline-offset-4">
                  {CS_CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={CS_LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-[var(--cs-ink-soft)] hover:text-[var(--cs-ink)] hover:underline hover:underline-offset-4">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li className="text-[var(--cs-muted)]">India | UAE</li>
            </ul>
          </div>
        </div>

        <div className={cx(styles.serif, 'select-none overflow-hidden whitespace-nowrap text-[18vw] leading-[0.8] text-[var(--cs-ink)] lg:text-[13rem]')} aria-hidden="true">
          Creative Studio
        </div>

        <div className="flex flex-col gap-3 border-t border-[var(--cs-line)] py-6 text-[0.8125rem] text-[var(--cs-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Hopepitome. All rights reserved.</p>
          <p>Portfolio pieces on this page are demonstration concepts featuring fictional brands.</p>
          <a href="#top" className="hover:text-[var(--cs-ink)]">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
