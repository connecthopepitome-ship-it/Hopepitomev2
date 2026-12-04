'use client';

import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS, type PortfolioCategory } from '@/lib/creative-studio/data';
import { PortfolioVisual } from './PortfolioVisual';
import styles from './creative-studio.module.css';
import { Container, cx, SectionHeading } from './ui';

type Filter = 'All' | PortfolioCategory;
const FILTERS: Filter[] = ['All', ...PORTFOLIO_CATEGORIES];

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Filter>('All');
  const reduce = useReducedMotion();

  const items = useMemo(
    () => (filter === 'All' ? PORTFOLIO_ITEMS : PORTFOLIO_ITEMS.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section id="portfolio" aria-labelledby="cs-portfolio-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-portfolio-title"
          index="04"
          eyebrow="Portfolio"
          title={
            <>
              Work that looks <em className="italic">considered.</em>
            </>
          }
          intro="A selection of demonstration concepts showing the range and finish we work to. Brand names are fictional; client work is shared privately on request."
        />

        <div className="mt-12 border-y border-[var(--cs-line)]">
          <div
            role="group"
            aria-label="Filter portfolio by category"
            className={cx(styles.scrollStrip, '-mx-5 flex gap-1 overflow-x-auto px-5 py-3 sm:mx-0 sm:flex-wrap sm:px-0')}
          >
            {FILTERS.map((f) => {
              const active = f === filter;
              const count = f === 'All' ? PORTFOLIO_ITEMS.length : PORTFOLIO_ITEMS.filter((p) => p.category === f).length;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f)}
                  className={cx(
                    'inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-4 text-[0.875rem] transition-colors',
                    active
                      ? 'bg-[var(--cs-ink)] font-semibold text-[var(--cs-paper)]'
                      : 'text-[var(--cs-ink-soft)] hover:bg-[var(--cs-paper-deep)] hover:text-[var(--cs-ink)]'
                  )}
                >
                  {f}
                  <span className={cx('text-[0.6875rem] tabular-nums', active ? 'opacity-70' : 'text-[var(--cs-muted)]')}>{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {items.length} {items.length === 1 ? 'concept' : 'concepts'}
          {filter === 'All' ? '' : ` in ${filter}`}.
        </p>

        <ul className="mt-10 columns-1 gap-6 sm:columns-2 lg:columns-3 [&>li]:mb-6">
            {items.map((item, i) => (
              <motion.li
                key={`${filter}-${item.id}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduce ? 0 : 0.45, delay: reduce ? 0 : Math.min(i, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                className="break-inside-avoid"
              >
                <figure className="group m-0">
                  <div className="relative overflow-hidden bg-[var(--cs-card)] shadow-[0_1px_0_rgba(23,21,15,0.06),0_20px_40px_-28px_rgba(23,21,15,0.5)]">
                    <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
                      <PortfolioVisual item={item} />
                    </div>
                  </div>
                  <figcaption className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[1rem] font-semibold text-[var(--cs-ink)]">{item.title}</p>
                      <p className="mt-0.5 text-[0.8125rem] text-[var(--cs-muted)]">{item.brand}</p>
                      <p className={cx(styles.eyebrow, 'mt-2 inline-block border border-[var(--cs-line-strong)] px-2 py-0.5 text-[0.5625rem] text-[var(--cs-ink-soft)]')}>
                        Sample concept
                      </p>
                    </div>
                    <p className={cx(styles.eyebrow, 'shrink-0 pt-1 text-right text-[0.625rem] text-[var(--cs-muted)]')}>
                      {item.category}
                      <br />
                      {item.format}
                    </p>
                  </figcaption>
                </figure>
              </motion.li>
            ))}
        </ul>
      </Container>
    </section>
  );
}
