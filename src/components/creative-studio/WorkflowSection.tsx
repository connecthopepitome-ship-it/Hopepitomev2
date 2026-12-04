import { WORKFLOW_STEPS } from '@/lib/creative-studio/data';
import { Reveal } from './Reveal';
import styles from './creative-studio.module.css';
import { Container, cx, SectionHeading } from './ui';

export function WorkflowSection() {
  return (
    <section id="workflow" aria-labelledby="cs-workflow-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-workflow-title"
          index="08"
          eyebrow="Our workflow"
          title={
            <>
              Nine clear steps. <em className="italic">No surprises.</em>
            </>
          }
          intro="The same process every time, from first message to monthly report, so you always know where your work is and what happens next."
        />

        <ol className="mt-16 grid border-l border-t border-[var(--cs-line)] sm:grid-cols-2 lg:grid-cols-3">
          {WORKFLOW_STEPS.map((s, i) => (
            <Reveal
              as="li"
              key={s.title}
              delay={(i % 3) * 0.05}
              className="relative border-b border-r border-[var(--cs-line)] p-6 sm:p-8"
            >
              <div className="flex items-baseline justify-between">
                <span className={cx(styles.serif, 'text-[3rem] leading-none text-[var(--cs-accent)]')}>{i + 1}</span>
                <span className={cx(styles.eyebrow, 'text-[0.625rem] text-[var(--cs-muted)]')}>Step {String(i + 1).padStart(2, '0')} / 09</span>
              </div>
              <h3 className="mt-6 text-[1.125rem] font-semibold text-[var(--cs-ink)]">{s.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
