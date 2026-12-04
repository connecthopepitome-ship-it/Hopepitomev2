'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '@/lib/creative-studio/data';
import styles from './creative-studio.module.css';
import { cx } from './ui';

export function CreativeHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close on Escape and return focus to the toggle; lock background scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header
      className={cx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300',
        scrolled || open
          ? 'border-b border-[var(--cs-line)] bg-[rgba(244,240,232,0.95)] backdrop-blur-sm'
          : 'border-b border-transparent bg-transparent'
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-[var(--cs-ink)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--cs-paper)]"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-[68px] w-full max-w-[1240px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-baseline gap-1.5 whitespace-nowrap text-[var(--cs-ink)] sm:gap-2" aria-label="HOPEPITOME Creative Studio, back to top">
          <span className={cx(styles.wordmark, 'text-[0.9rem] uppercase tracking-tight sm:text-[1.05rem]')}>Hopepitome</span>
          <span className={cx(styles.serif, 'text-[1rem] italic text-[var(--cs-accent-deep)] sm:text-[1.15rem]')}>Creative Studio</span>
        </a>

        <nav aria-label="Creative Studio sections" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[0.875rem] font-medium text-[var(--cs-ink-soft)]">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-[var(--cs-ink)]">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link
            href="/"
            className="inline-flex items-center gap-1 text-[0.8125rem] text-[var(--cs-muted)] transition-colors hover:text-[var(--cs-ink)]"
          >
            Hopepitome <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href="#get-a-quote"
            className="inline-flex min-h-[42px] items-center rounded-full bg-[var(--cs-ink)] px-5 text-[0.875rem] font-semibold text-[var(--cs-paper)] transition-colors hover:bg-[var(--cs-accent-deep)]"
          >
            Get a quote
          </a>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--cs-line-strong)] text-[var(--cs-ink)] lg:hidden"
          aria-expanded={open}
          aria-controls="cs-mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div
          id="cs-mobile-menu"
          ref={panelRef}
          className="h-[calc(100dvh-68px)] overflow-y-auto border-t border-[var(--cs-line)] bg-[var(--cs-paper)] px-5 pb-10 pt-6 sm:px-8 lg:hidden"
        >
          <nav aria-label="Creative Studio sections">
            <ul className="divide-y divide-[var(--cs-line)] border-y border-[var(--cs-line)]">
              {NAV_LINKS.map((l, i) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-4 text-[var(--cs-ink)]"
                  >
                    <span className={cx(styles.serif, 'text-[1.9rem] leading-none')}>{l.label}</span>
                    <span className={cx(styles.eyebrow, 'text-[var(--cs-muted)]')}>{String(i + 1).padStart(2, '0')}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-8 flex flex-col gap-3">
            <a
              href="#get-a-quote"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-[var(--cs-ink)] px-6 font-semibold text-[var(--cs-paper)]"
            >
              Get a quote
            </a>
            <Link
              href="/"
              className="inline-flex min-h-[52px] items-center justify-center gap-1 rounded-full border border-[var(--cs-line-strong)] px-6 font-medium text-[var(--cs-ink)]"
            >
              Visit Hopepitome <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
