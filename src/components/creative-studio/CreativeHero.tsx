'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PORTFOLIO_ITEMS, type ArtworkVariant } from '@/lib/creative-studio/data';
import { ConceptArtwork } from './artwork/ConceptArtwork';
import styles from './creative-studio.module.css';
import { buttonStyles, Container, cx } from './ui';

const TAGLINE = ['Design.', 'Create.', 'Promote.', 'Grow.'];

interface CollageTile {
  variant: ArtworkVariant;
  className: string;
}

// Editorial collage: varied formats (poster, story, calendar, post) on an offset grid.
const TILES: CollageTile[] = [
  { variant: 'fashion', className: 'col-span-5 row-span-5 col-start-1 row-start-2' },
  { variant: 'social-story', className: 'col-span-3 row-span-5 col-start-6 row-start-1' },
  { variant: 'festival-crescent', className: 'col-span-4 row-span-5 col-start-9 row-start-2' },
  { variant: 'corporate-calendar', className: 'col-span-6 row-span-4 col-start-1 row-start-7' },
  { variant: 'food', className: 'col-span-4 row-span-4 col-start-7 row-start-7' },
];

function altFor(variant: ArtworkVariant) {
  return PORTFOLIO_ITEMS.find((p) => p.variant === variant)?.alt ?? 'Sample creative concept';
}

export function CreativeHero() {
  const reduce = useReducedMotion();

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 22 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section id="top" aria-labelledby="cs-hero-title" className={cx(styles.grain, 'relative overflow-hidden pt-[68px]')}>
      <Container className="grid gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="lg:col-span-6 lg:pt-6">
          <motion.p {...rise(0)} className={cx(styles.eyebrow, 'flex flex-wrap items-center gap-x-3 gap-y-1 text-[var(--cs-muted)]')}>
            <span className="text-[var(--cs-ink)]">Hopepitome Creative Studio</span>
            <span aria-hidden="true" className="h-px w-6 bg-[var(--cs-line-strong)]" />
            <span>India &amp; UAE</span>
          </motion.p>

          <motion.h1
            {...rise(0.08)}
            id="cs-hero-title"
            className={cx(styles.serif, 'mt-7 text-[3.25rem] leading-[0.95] text-[var(--cs-ink)] sm:text-[4.5rem] lg:text-[5.4rem] xl:text-[6rem]')}
          >
            Your brand deserves to <em className="italic text-[var(--cs-accent)]">stand&nbsp;out.</em>
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-7 max-w-[34rem] text-[1.0625rem] leading-relaxed text-[var(--cs-ink-soft)] sm:text-[1.1875rem]">
            Creative designs and digital marketing solutions that help your business build visibility, connect with
            customers and grow.
          </motion.p>

          <motion.ul {...rise(0.22)} aria-label="Studio tagline" className="mt-8 flex flex-wrap gap-x-5 gap-y-2">
            {TAGLINE.map((w, i) => (
              <li key={w} className={cx(styles.eyebrow, 'text-[0.75rem]', i === 3 ? 'text-[var(--cs-accent-deep)]' : 'text-[var(--cs-ink)]')}>
                {w}
              </li>
            ))}
          </motion.ul>

          <motion.div {...rise(0.3)} className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a href="#get-a-quote" className={buttonStyles.primary}>
              Get a quote <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#services" className={buttonStyles.secondary}>
              Explore services
            </a>
            <a href="#portfolio" className={cx(buttonStyles.ghost, 'justify-center sm:justify-start')}>
              View portfolio <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <div className="grid aspect-[12/11] grid-cols-12 grid-rows-[repeat(10,minmax(0,1fr))] gap-3 sm:gap-4">
            {TILES.map((t, i) => (
              <motion.figure
                key={t.variant}
                className={cx(t.className, 'relative m-0 overflow-hidden bg-[var(--cs-card)] shadow-[0_1px_0_rgba(23,21,15,0.06),0_18px_40px_-24px_rgba(23,21,15,0.45)]')}
                {...(reduce
                  ? {}
                  : {
                      initial: { opacity: 0, y: 30, scale: 0.98 },
                      animate: { opacity: 1, y: 0, scale: 1 },
                      transition: { duration: 0.9, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
                    })}
              >
                <ConceptArtwork variant={t.variant} label={altFor(t.variant)} className="block h-full w-full" />
              </motion.figure>
            ))}
          </div>
          <p className={cx(styles.eyebrow, 'mt-4 text-right text-[0.625rem] text-[var(--cs-muted)]')}>
            Demonstration concepts · fictional brands
          </p>
        </div>
      </Container>
    </section>
  );
}
