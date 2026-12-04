import {
  Briefcase,
  Building2,
  Coffee,
  GraduationCap,
  Map as MapIcon,
  Plane,
  Shirt,
  Sparkles,
  Stethoscope,
  Store,
  UtensilsCrossed,
  type LucideIcon,
} from 'lucide-react';
import { INDUSTRIES, type IndustryIcon } from '@/lib/creative-studio/data';
import { Reveal } from './Reveal';
import { Container, SectionHeading } from './ui';

const ICONS: Record<IndustryIcon, LucideIcon> = {
  utensils: UtensilsCrossed,
  coffee: Coffee,
  store: Store,
  shirt: Shirt,
  building: Building2,
  plane: Plane,
  map: MapIcon,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  graduation: GraduationCap,
  briefcase: Briefcase,
};

export function IndustryGrid() {
  return (
    <section id="industries" aria-labelledby="cs-industries-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading
          id="cs-industries-title"
          index="10"
          eyebrow="Industries we serve"
          title={
            <>
              Made for <em className="italic">local businesses</em> with big ambitions.
            </>
          }
          intro="We understand the rhythm of customer-facing businesses: weekend rushes, festive seasons, launches and admissions."
        />
        <ul className="mt-14 grid grid-cols-2 gap-px border border-[var(--cs-line)] bg-[var(--cs-line)] sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[ind.icon];
            return (
              <Reveal as="li" key={ind.name} delay={(i % 4) * 0.04} className="bg-[var(--cs-paper)] p-5 sm:p-7">
                <Icon className="h-6 w-6 text-[var(--cs-accent)]" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 text-[1rem] font-semibold text-[var(--cs-ink)] sm:text-[1.0625rem]">{ind.name}</h3>
                <p className="mt-1 text-[0.8125rem] leading-snug text-[var(--cs-muted)]">{ind.note}</p>
              </Reveal>
            );
          })}
          <li className="flex flex-col justify-between bg-[var(--cs-ink)] p-5 text-[var(--cs-paper)] sm:p-7">
            <p className="text-[0.9375rem] leading-snug">Don&apos;t see your industry?</p>
            <a href="#get-a-quote" className="mt-5 text-[0.9375rem] font-semibold underline decoration-[#f0b8a6] underline-offset-4">
              Tell us about it
            </a>
          </li>
        </ul>
      </Container>
    </section>
  );
}
