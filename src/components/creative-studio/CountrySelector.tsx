'use client';

import { useId, useRef, type KeyboardEvent } from 'react';
import { type CountryCode } from '@/lib/creative-studio/data';
import { useStudio } from './StudioContext';
import { cx } from './ui';

const ORDER: CountryCode[] = ['IN', 'AE'];

/**
 * Accessible two-option market switch (radio group semantics with arrow-key
 * support). Every instance controls the same page-wide country state.
 */
export function CountrySelector({ label = 'Show prices for', tone = 'ink' }: { label?: string; tone?: 'ink' | 'night' }) {
  const { country, setCountry } = useStudio();
  const labelId = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    e.preventDefault();
    const next = (i + (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 1) + ORDER.length) % ORDER.length;
    setCountry(ORDER[next]);
    refs.current[next]?.focus();
  };

  const night = tone === 'night';

  return (
    <div className="flex flex-wrap items-center gap-3">
      <span
        id={labelId}
        className={cx('text-sm', night ? 'text-[var(--cs-on-night-muted)]' : 'text-[var(--cs-muted)]')}
      >
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        className={cx(
          'inline-flex rounded-full border p-1',
          night ? 'border-white/20 bg-white/5' : 'border-[var(--cs-line-strong)] bg-[var(--cs-card)]'
        )}
      >
        {ORDER.map((code, i) => {
          const active = country === code;
          return (
            <button
              key={code}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              onClick={() => setCountry(code)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cx(
                'min-h-[40px] rounded-full px-4 text-sm font-semibold transition-colors',
                active
                  ? night
                    ? 'bg-[var(--cs-paper)] text-[var(--cs-ink)]'
                    : 'bg-[var(--cs-ink)] text-[var(--cs-paper)]'
                  : night
                    ? 'text-[var(--cs-on-night)] hover:bg-white/10'
                    : 'text-[var(--cs-ink-soft)] hover:bg-[var(--cs-paper-deep)]'
              )}
            >
              {code === 'IN' ? 'India · INR' : 'UAE · AED'}
            </button>
          );
        })}
      </div>
    </div>
  );
}
