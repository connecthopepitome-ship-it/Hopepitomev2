import { Reveal } from './Reveal';
import styles from './creative-studio.module.css';
import { Container, cx, Eyebrow } from './ui';

const PILLARS = [
  {
    title: 'Creative design',
    text: 'Considered layouts, typography and colour, so each poster, post or brochure is clear at a glance.',
  },
  {
    title: 'Brand consistency',
    text: 'One visual language across print, social and ads, so customers recognise you before they read your name.',
  },
  {
    title: 'Digital presence',
    text: 'A planned, regular rhythm of content that keeps your pages active and your business front of mind.',
  },
  {
    title: 'Marketing',
    text: 'When you are ready to grow reach, campaigns on Meta and Google that put budget behind your best offers.',
  },
];

export function IntroSection() {
  return (
    <section aria-labelledby="cs-intro-title" className="border-t border-[var(--cs-line)] py-20 sm:py-28">
      <Container className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow index="01">Our approach</Eyebrow>
          <p className="mt-6 max-w-xs text-[0.9375rem] leading-relaxed text-[var(--cs-muted)]">
            A division of Hopepitome, built for growing businesses that want to look as good as the work they do.
          </p>
        </div>
        <div className="lg:col-span-8">
          <Reveal>
            <h2 id="cs-intro-title" className={cx(styles.serif, 'text-[2rem] leading-[1.12] text-[var(--cs-ink)] sm:text-[2.75rem] lg:text-[3.25rem]')}>
              We design for the feed, the shop window and the printed page, and make sure they all look like{' '}
              <em className="italic text-[var(--cs-accent)]">the same brand.</em>
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.05} className="border-t border-[var(--cs-ink)] pt-5">
                <p className={cx(styles.eyebrow, 'text-[var(--cs-accent-deep)]')}>{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-3 text-[1.125rem] font-semibold text-[var(--cs-ink)]">{p.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[var(--cs-ink-soft)]">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
