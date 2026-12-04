import { SERVICE_DISCIPLINES } from '@/lib/creative-studio/data';
import { Reveal } from './Reveal';
import styles from './creative-studio.module.css';
import { Container, cx, SectionHeading } from './ui';

export function ServiceGrid() {
  let counter = 0;
  return (
    <section id="services" aria-labelledby="cs-services-title" className="bg-[var(--cs-card)] py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-services-title"
          index="02"
          eyebrow="Services"
          title={
            <>
              Twelve services. <em className="italic">One consistent brand.</em>
            </>
          }
          intro="Pick a single design when you need one, or let us run your creative and social every month. Everything is produced to the same standard."
        />

        <div className="mt-16 grid gap-px overflow-hidden border border-[var(--cs-line)] bg-[var(--cs-line)] lg:grid-cols-3">
          {SERVICE_DISCIPLINES.map((d) => (
            <div key={d.id} className="flex flex-col bg-[var(--cs-card)]">
              <div className="border-b border-[var(--cs-line)] bg-[var(--cs-paper)] p-6 sm:p-8">
                <p className={cx(styles.eyebrow, 'text-[var(--cs-muted)]')}>{d.kicker}</p>
                <h3 className={cx(styles.serif, 'mt-3 text-[2.25rem] leading-none text-[var(--cs-ink)]')}>{d.label}</h3>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">{d.summary}</p>
              </div>
              <ul className="flex-1 divide-y divide-[var(--cs-line)] border-b border-[var(--cs-line)]">
                {d.services.map((s) => {
                  counter += 1;
                  return (
                    <li key={s.id}>
                      <Reveal className="group grid grid-cols-[2.25rem_1fr] gap-x-3 p-6 sm:p-8">
                        <span className={cx(styles.eyebrow, 'pt-1 text-[var(--cs-accent-deep)]')}>{String(counter).padStart(2, '0')}</span>
                        <div>
                          <h4 className="text-[1.0625rem] font-semibold text-[var(--cs-ink)]">{s.title}</h4>
                          <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">{s.description}</p>
                          <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${s.title} deliverables`}>
                            {s.deliverables.map((x) => (
                              <li key={x} className="rounded-full border border-[var(--cs-line-strong)] px-3 py-1 text-[0.75rem] text-[var(--cs-ink-soft)]">
                                {x}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ul>
              <div className="p-6 sm:px-8">
                <a
                  href="#get-a-quote"
                  className="inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-[var(--cs-ink)] underline decoration-[var(--cs-line-strong)] underline-offset-[6px] hover:decoration-[var(--cs-accent)]"
                >
                  Discuss {d.label.toLowerCase()} work <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
