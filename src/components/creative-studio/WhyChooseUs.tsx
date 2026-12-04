import { WHY_CHOOSE_US } from '@/lib/creative-studio/data';
import { Reveal } from './Reveal';
import styles from './creative-studio.module.css';
import { Container, cx, Eyebrow } from './ui';

export function WhyChooseUs() {
  return (
    <section aria-labelledby="cs-why-title" className={cx(styles.night, 'bg-[var(--cs-night)] py-20 text-[var(--cs-on-night)] sm:py-28')}>
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Eyebrow index="09" tone="night">
              Why choose us
            </Eyebrow>
            <h2 id="cs-why-title" className={cx(styles.serif, 'mt-5 text-[2.5rem] leading-[1.02] sm:text-[3.25rem] lg:text-[4rem]')}>
              A studio you can <em className="italic text-[#f0b8a6]">actually talk to.</em>
            </h2>
            <p className="mt-6 max-w-md text-[1rem] leading-relaxed text-[var(--cs-on-night-muted)]">
              Small enough to care about every post, structured enough to deliver every month.
            </p>
          </div>
        </div>
        <ul className="lg:col-span-7">
          {WHY_CHOOSE_US.map((w, i) => (
            <Reveal as="li" key={w.title} delay={i * 0.03} className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-white/15 py-7 last:border-b">
              <span className={cx(styles.eyebrow, 'pt-1.5 text-[#f0b8a6]')}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={cx(styles.serif, 'text-[1.75rem] leading-tight')}>{w.title}</h3>
                <p className="mt-2 max-w-lg text-[0.9375rem] leading-relaxed text-[var(--cs-on-night-muted)]">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
