'use client';

import {
  CALENDAR_KIND_LABELS,
  OCCASION_GROUPS,
  SAMPLE_MONTH,
  type CalendarEntryKind,
} from '@/lib/creative-studio/data';
import { CountrySelector } from './CountrySelector';
import { Reveal } from './Reveal';
import { useStudio } from './StudioContext';
import styles from './creative-studio.module.css';
import { buttonStyles, Container, cx, SectionHeading } from './ui';

const KIND_COLOURS: Record<CalendarEntryKind, string> = {
  festival: '#B6402A',
  national: '#1F4B3F',
  awareness: '#2E5A88',
  offer: '#B07A12',
  brand: '#17150F',
};

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const DAYS_IN_SAMPLE = 30;
const START_OFFSET = 2; // sample month layout only

const PLAN_LAYERS = [
  {
    title: 'Annual plan',
    text: 'At the start of your year we map the festivals, national days, awareness days, seasonal campaigns and business anniversaries that matter to your customers in India, the UAE or both.',
  },
  {
    title: 'Monthly calendar',
    text: 'Each month we confirm the exact dates, choose the occasions worth marking, and plan greetings, offers and reels alongside your regular content.',
  },
  {
    title: 'Ready before the day',
    text: 'Creatives are designed, reviewed and approved ahead of time, so nothing is rushed the night before a festival.',
  },
];

export function SpecialDaysSection() {
  const { country, requestQuote } = useStudio();
  const month = SAMPLE_MONTH[country];
  const byDay = new Map(month.entries.map((e) => [e.day, e]));

  return (
    <section
      id="special-days"
      aria-labelledby="cs-special-title"
      className={cx(styles.night, 'bg-[var(--cs-night)] py-20 text-[var(--cs-on-night)] sm:py-28')}
    >
      <Container>
        <SectionHeading
          tone="night"
          id="cs-special-title"
          index="03"
          eyebrow="Signature service · Special Days Creative Calendar"
          title={
            <>
              Every occasion, <em className="italic text-[#f0b8a6]">planned ahead.</em>
            </>
          }
          intro="Indian and UAE festivals, national days, awareness days, seasonal campaigns and your own milestones, organised into one calendar so your brand never misses a moment."
        />

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ol className="space-y-8">
              {PLAN_LAYERS.map((l, i) => (
                <Reveal as="li" key={l.title} delay={i * 0.05} className="border-t border-white/15 pt-5">
                  <p className={cx(styles.eyebrow, 'text-[#f0b8a6]')}>{`0${i + 1}`}</p>
                  <h3 className="mt-2 text-[1.125rem] font-semibold">{l.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--cs-on-night-muted)]">{l.text}</p>
                </Reveal>
              ))}
            </ol>

            <div className="mt-10">
              <h3 className={cx(styles.eyebrow, 'text-[var(--cs-on-night-muted)]')}>Occasions we plan for</h3>
              {OCCASION_GROUPS[country].map((g) => (
                <div key={g.label} className="mt-5">
                  <p className="text-[0.8125rem] font-semibold text-[var(--cs-on-night)]">{g.label}</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {g.items.map((o) => (
                      <li key={o} className="rounded-full border border-white/20 px-3 py-1 text-[0.8125rem] text-[var(--cs-on-night-muted)]">
                        {o}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <CountrySelector tone="night" label="Sample for" />
              <span className={cx(styles.eyebrow, 'inline-flex w-fit items-center rounded-full border border-[#f0b8a6]/50 px-3 py-1 text-[#f0b8a6]')}>
                Illustrative sample
              </span>
            </div>

            <figure className="mt-6 bg-[var(--cs-paper)] text-[var(--cs-ink)] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
              <div className="flex items-end justify-between border-b border-[var(--cs-line)] px-5 py-5 sm:px-7">
                <div>
                  <p className={cx(styles.eyebrow, 'text-[var(--cs-muted)]')}>Content calendar</p>
                  <p className={cx(styles.serif, 'mt-1 text-[1.75rem] leading-none sm:text-[2.25rem]')}>{month.title}</p>
                </div>
                <p className="hidden text-right text-[0.8125rem] text-[var(--cs-muted)] sm:block">
                  {month.entries.length} planned creatives
                </p>
              </div>

              {/* Month grid — visual on tablet and up */}
              <div className="hidden sm:block" aria-hidden="true">
                <div className="grid grid-cols-7 border-b border-[var(--cs-line)]">
                  {WEEKDAYS.map((d) => (
                    <div key={d} className={cx(styles.eyebrow, 'px-3 py-2 text-[0.625rem] text-[var(--cs-muted)]')}>
                      {d}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7">
                  {Array.from({ length: 35 }).map((_, cell) => {
                    const day = cell - START_OFFSET + 1;
                    const valid = day >= 1 && day <= DAYS_IN_SAMPLE;
                    const entry = valid ? byDay.get(day) : undefined;
                    return (
                      <div
                        key={cell}
                        className={cx(
                          'min-h-[88px] border-b border-r border-[var(--cs-line)] p-2 lg:min-h-[96px]',
                          (cell + 1) % 7 === 0 && 'border-r-0',
                          !valid && 'bg-[rgba(23,21,15,0.03)]'
                        )}
                      >
                        {valid && <span className="text-[0.75rem] font-semibold text-[var(--cs-ink-soft)]">{day}</span>}
                        {entry && (
                          <div className="mt-1.5 border-l-2 pl-1.5" style={{ borderColor: KIND_COLOURS[entry.kind] }}>
                            <p className="text-[0.6875rem] font-semibold leading-tight">{entry.title}</p>
                            <p className="mt-0.5 text-[0.625rem] text-[var(--cs-muted)]">{entry.format}</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Accessible list — the only view on mobile, screen-reader view everywhere */}
              <ul className="divide-y divide-[var(--cs-line)] sm:sr-only">
                {month.entries.map((e) => (
                  <li key={e.day} className="flex items-start gap-4 px-5 py-4">
                    <span className={cx(styles.serif, 'w-8 shrink-0 text-[1.5rem] leading-none')}>
                      <span className="sr-only">Sample day </span>
                      {e.day}
                    </span>
                    <span className="flex-1">
                      <span className="block text-[0.9375rem] font-semibold">{e.title}</span>
                      <span className="block text-[0.8125rem] text-[var(--cs-muted)]">
                        {CALENDAR_KIND_LABELS[e.kind]} · {e.format}
                      </span>
                    </span>
                    <span aria-hidden="true" className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: KIND_COLOURS[e.kind] }} />
                  </li>
                ))}
              </ul>

              <figcaption className="flex flex-col gap-4 border-t border-[var(--cs-line)] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <ul className="flex flex-wrap gap-x-4 gap-y-2" aria-label="Legend">
                  {(Object.keys(CALENDAR_KIND_LABELS) as CalendarEntryKind[]).map((k) => (
                    <li key={k} className="flex items-center gap-1.5 text-[0.75rem] text-[var(--cs-ink-soft)]">
                      <span aria-hidden="true" className="h-2 w-2 rounded-full" style={{ background: KIND_COLOURS[k] }} />
                      {CALENDAR_KIND_LABELS[k]}
                    </li>
                  ))}
                </ul>
                <p className="max-w-xs text-[0.75rem] leading-snug text-[var(--cs-muted)]">
                  Illustrative layout only. Day positions are examples, not real festival dates. Actual dates are confirmed with you during planning.
                </p>
              </figcaption>
            </figure>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => requestQuote({ service: 'Festival & Special-Day Creatives' })}
                className={buttonStyles.light}
              >
                Plan my special days calendar
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
