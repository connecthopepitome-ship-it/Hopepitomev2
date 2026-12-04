import Link from 'next/link';
import { ArrowRight, CalendarDays, Megaphone, Palette, Clapperboard } from 'lucide-react';

/**
 * Homepage teaser for the HOPEPITOME Creative Studio division.
 * Self-contained, additive section that follows the homepage's existing
 * dark card style and links to /creative-studio.
 */
const HIGHLIGHTS = [
  { label: 'Posters, flyers & brochures', icon: Palette, color: '#9B6BFF' },
  { label: 'Festival & special-day calendars', icon: CalendarDays, color: '#48C7E8' },
  { label: 'Social media & reels', icon: Clapperboard, color: '#65DDB5' },
  { label: 'Meta & Google Ads', icon: Megaphone, color: '#F2A65A' },
];

export function CreativeStudioTeaserSection() {
  return (
    <section id="creative-studio" className="py-16 sm:py-24 bg-[#0A0C14]/90 border-t border-white/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-[#121520]/80 border border-white/10 rounded-2xl p-6 sm:p-10 lg:p-12 backdrop-blur-md shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono tracking-wider uppercase text-[#E8E2FF]">
              <span>New · India &amp; UAE</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              HOPEPITOME Creative Studio
            </h2>
            <p className="text-xs sm:text-sm font-mono tracking-wider uppercase text-[#9D85FF]">
              Design. Create. Promote. Grow.
            </p>
            <p className="text-sm sm:text-base text-slate-300 font-sans leading-relaxed max-w-xl">
              Creative designs and digital marketing for restaurants, retail, real estate, clinics, education and growing
              businesses. Planned, on-brand content every month, at competitive rates.
            </p>
            <div className="pt-2">
              <Link
                href="/creative-studio"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#7357F5] via-[#9B6BFF] to-[#7357F5] hover:opacity-95 shadow-md shadow-[#7357F5]/30 transition transform active:scale-95"
              >
                <span>Explore Creative Studio</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <ul className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {HIGHLIGHTS.map(({ label, icon: Icon, color }) => (
              <li key={label} className="flex items-center gap-3 rounded-xl bg-white/5 border border-white/10 p-4">
                <span
                  className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${color}15`, color }}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold text-white leading-snug">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default CreativeStudioTeaserSection;
