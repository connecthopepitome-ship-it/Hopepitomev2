import type { ReactNode } from 'react';
import styles from './creative-studio.module.css';

export function cx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx('mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-12', className)}>{children}</div>;
}

export function Eyebrow({ index, children, tone = 'ink' }: { index?: string; children: ReactNode; tone?: 'ink' | 'night' }) {
  return (
    <p
      className={cx(
        styles.eyebrow,
        'flex items-center gap-3',
        tone === 'night' ? 'text-[var(--cs-on-night-muted)]' : 'text-[var(--cs-muted)]'
      )}
    >
      {index && <span className={tone === 'night' ? 'text-[#f0b8a6]' : 'text-[var(--cs-accent-deep)]'}>{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-8 bg-current opacity-40" />}
      <span>{children}</span>
    </p>
  );
}

interface SectionHeadingProps {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  tone?: 'ink' | 'night';
  aside?: ReactNode;
}

export function SectionHeading({ index, eyebrow, title, intro, id, tone = 'ink', aside }: SectionHeadingProps) {
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <Eyebrow index={index} tone={tone}>
          {eyebrow}
        </Eyebrow>
        <h2
          id={id}
          className={cx(
            styles.serif,
            'mt-5 text-[2.5rem] leading-[1.02] sm:text-[3.25rem] lg:text-[4rem]',
            tone === 'night' ? 'text-[var(--cs-on-night)]' : 'text-[var(--cs-ink)]'
          )}
        >
          {title}
        </h2>
      </div>
      {(intro || aside) && (
        <div className="lg:col-span-5 lg:pb-2">
          {intro && (
            <p
              className={cx(
                'max-w-md text-[1rem] leading-relaxed sm:text-[1.0625rem]',
                tone === 'night' ? 'text-[var(--cs-on-night-muted)]' : 'text-[var(--cs-ink-soft)]'
              )}
            >
              {intro}
            </p>
          )}
          {aside}
        </div>
      )}
    </div>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'light';

const buttonBase =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 text-[0.9375rem] font-semibold transition-colors duration-200';

export const buttonStyles: Record<ButtonVariant, string> = {
  primary: `${buttonBase} bg-[var(--cs-ink)] text-[var(--cs-paper)] hover:bg-[var(--cs-accent-deep)]`,
  secondary: `${buttonBase} border border-[var(--cs-ink)] text-[var(--cs-ink)] hover:bg-[var(--cs-ink)] hover:text-[var(--cs-paper)]`,
  ghost: `${buttonBase} px-2 text-[var(--cs-ink)] underline decoration-[var(--cs-line-strong)] underline-offset-[6px] hover:decoration-[var(--cs-accent)]`,
  light: `${buttonBase} bg-[var(--cs-paper)] text-[var(--cs-ink)] hover:bg-white`,
};
