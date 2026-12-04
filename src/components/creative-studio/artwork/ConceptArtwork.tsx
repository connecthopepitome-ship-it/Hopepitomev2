import type { CSSProperties, ReactNode } from 'react';
import type { ArtworkVariant } from '@/lib/creative-studio/data';

/**
 * DEMONSTRATION CONCEPT ARTWORK
 * Vector compositions drawn in code to illustrate the kinds of creatives the
 * studio produces. All brand names are fictional. They are rendered inline so
 * they use the page fonts, stay sharp at any size and cost no network requests.
 */

const serif: CSSProperties = { fontFamily: 'var(--cs-serif)' };
const sans: CSSProperties = { fontFamily: 'var(--font-sans), system-ui, sans-serif' };
const mono: CSSProperties = { fontFamily: 'var(--font-mono), ui-monospace, monospace', letterSpacing: '0.14em' };
const display: CSSProperties = { fontFamily: 'var(--font-display), system-ui, sans-serif', fontWeight: 800 };

export const ARTWORK_VIEWBOX: Record<ArtworkVariant, { w: number; h: number }> = {
  offer: { w: 400, h: 500 },
  'festival-lamp': { w: 400, h: 400 },
  'festival-crescent': { w: 400, h: 500 },
  'corporate-calendar': { w: 500, h: 400 },
  'corporate-profile': { w: 400, h: 540 },
  food: { w: 400, h: 500 },
  cafe: { w: 360, h: 640 },
  fashion: { w: 400, h: 500 },
  'retail-sale': { w: 400, h: 500 },
  realestate: { w: 400, h: 400 },
  tourism: { w: 400, h: 500 },
  'social-carousel': { w: 400, h: 400 },
  'social-story': { w: 360, h: 640 },
  clinic: { w: 360, h: 640 },
};

interface ConceptArtworkProps {
  variant: ArtworkVariant;
  label: string;
  className?: string;
  decorative?: boolean;
}

export function ConceptArtwork({ variant, label, className, decorative = false }: ConceptArtworkProps) {
  const { w, h } = ARTWORK_VIEWBOX[variant];
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative ? true : undefined}
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
    >
      {ARTWORKS[variant]()}
    </svg>
  );
}

const ARTWORKS: Record<ArtworkVariant, () => ReactNode> = {
  offer: () => (
    <>
      <rect width="400" height="500" fill="#C4432A" />
      <rect x="24" y="24" width="352" height="372" fill="#F6EEDF" />
      <text x="48" y="70" style={mono} fontSize="11" fill="#7C2A1A">THIS WEEKEND ONLY</text>
      <text x="44" y="230" style={serif} fontSize="190" fill="#17150F" letterSpacing="-6">20</text>
      <text x="250" y="150" style={serif} fontSize="76" fill="#C4432A">%</text>
      <text x="252" y="222" style={display} fontSize="30" fill="#17150F">OFF</text>
      <line x1="48" y1="262" x2="352" y2="262" stroke="#17150F" strokeOpacity="0.2" />
      <text x="48" y="296" style={sans} fontSize="19" fontWeight="600" fill="#17150F">On all power tools &amp; paints</text>
      <text x="48" y="322" style={sans} fontSize="13" fill="#5F5A4F">Sat &amp; Sun · while stocks last</text>
      <rect x="48" y="344" width="132" height="34" rx="17" fill="#17150F" />
      <text x="114" y="366" textAnchor="middle" style={sans} fontSize="12" fontWeight="700" fill="#F6EEDF">VISIT IN STORE</text>
      <text x="48" y="444" style={display} fontSize="15" fill="#F6EEDF">HEARTH HARDWARE</text>
      <text x="48" y="468" style={mono} fontSize="9.5" fill="#F6EEDF" fillOpacity="0.8">SHOP 12 · YOUR STREET · YOUR CITY</text>
    </>
  ),

  'festival-lamp': () => (
    <>
      <rect width="400" height="400" fill="#2B1320" />
      {[150, 118, 88].map((r, i) => (
        <circle key={r} cx="200" cy="168" r={r} fill="none" stroke="#E7B35A" strokeOpacity={0.18 + i * 0.12} />
      ))}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={(200 + Math.cos(a) * 118).toFixed(2)} cy={(168 + Math.sin(a) * 118).toFixed(2)} r="3" fill="#E7B35A" fillOpacity="0.7" />;
      })}
      <path d="M200 92 C214 116 220 132 200 152 C180 132 186 116 200 92 Z" fill="#F4C25B" />
      <path d="M200 112 C206 124 208 134 200 144 C192 134 194 124 200 112 Z" fill="#FFF1C9" />
      <path d="M136 168 Q200 172 264 168 Q256 226 200 230 Q144 226 136 168 Z" fill="#D9762B" />
      <path d="M150 176 Q200 180 250 176" stroke="#2B1320" strokeOpacity="0.35" strokeWidth="2" fill="none" />
      <text x="200" y="300" textAnchor="middle" style={serif} fontSize="46" fontStyle="italic" fill="#F6E3B4">Happy Diwali</text>
      <text x="200" y="328" textAnchor="middle" style={sans} fontSize="12.5" fill="#E9D5C2">Wishing you light, warmth &amp; sweetness</text>
      <text x="200" y="372" textAnchor="middle" style={mono} fontSize="9.5" fill="#E7B35A">SAFFRON ROW SWEETS</text>
    </>
  ),

  'festival-crescent': () => (
    <>
      <rect width="400" height="500" fill="#0F3A2E" />
      <path d="M90 420 V200 A110 110 0 0 1 310 200 V420 Z" fill="#164A3B" />
      <path d="M90 420 V200 A110 110 0 0 1 310 200 V420" fill="none" stroke="#D8B565" strokeWidth="1.5" />
      <path d="M106 420 V204 A94 94 0 0 1 294 204 V420" fill="none" stroke="#D8B565" strokeOpacity="0.4" />
      <circle cx="214" cy="190" r="52" fill="#E6C77A" />
      <circle cx="236" cy="174" r="48" fill="#164A3B" />
      <path d="M262 236 l5 12 13 1 -10 8 3 13 -11 -7 -11 7 3 -13 -10 -8 13 -1 z" fill="#E6C77A" />
      <text x="200" y="326" textAnchor="middle" style={serif} fontSize="52" fill="#F5EBD3">Eid Mubarak</text>
      <text x="200" y="356" textAnchor="middle" style={sans} fontSize="12.5" fill="#CFE0D6">Peace, joy and togetherness to you and yours</text>
      <text x="200" y="462" textAnchor="middle" style={mono} fontSize="9.5" fill="#D8B565">MARINA MAJLIS CAFÉ</text>
    </>
  ),

  'corporate-calendar': () => (
    <>
      <rect width="500" height="400" fill="#EFE8DA" />
      <rect x="0" y="0" width="500" height="64" fill="#1C2A44" />
      <text x="28" y="40" style={display} fontSize="17" fill="#F3EEE3">NORTHGATE</text>
      <text x="472" y="40" textAnchor="end" style={mono} fontSize="10" fill="#C9B98F">LOGISTICS · DESK CALENDAR</text>
      <rect x="28" y="88" width="150" height="284" fill="#D6C7A6" />
      <circle cx="103" cy="190" r="48" fill="#1C2A44" />
      <rect x="28" y="262" width="150" height="110" fill="#B9A57C" />
      <text x="44" y="300" style={serif} fontSize="34" fill="#1C2A44">June</text>
      <text x="44" y="322" style={mono} fontSize="9" fill="#1C2A44">MONTH 06</text>
      {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
        <text key={i} x={214 + i * 38} y="104" textAnchor="middle" style={mono} fontSize="10" fill="#6E6450">{d}</text>
      ))}
      {Array.from({ length: 30 }).map((_, i) => {
        const col = (i + 2) % 7;
        const row = Math.floor((i + 2) / 7);
        const x = 214 + col * 38;
        const y = 138 + row * 46;
        const hl = i === 4 || i === 16 || i === 25;
        return (
          <g key={i}>
            {hl && <circle cx={x} cy={y - 5} r="15" fill={i === 16 ? '#C4432A' : '#1C2A44'} />}
            <text x={x} y={y} textAnchor="middle" style={sans} fontSize="13" fontWeight="600" fill={hl ? '#F3EEE3' : '#1C2A44'}>{i + 1}</text>
          </g>
        );
      })}
    </>
  ),

  'corporate-profile': () => (
    <>
      <rect width="400" height="540" fill="#F3F0E9" />
      <rect x="0" y="0" width="150" height="540" fill="#1E2B3A" />
      <text x="28" y="52" style={mono} fontSize="9.5" fill="#B7C3CF">EDITION 01</text>
      <g transform="translate(116 500) rotate(-90)">
        <text style={display} fontSize="15" fill="#F3F0E9">ATLAS FACILITY SERVICES</text>
      </g>
      <text x="176" y="150" style={serif} fontSize="54" fill="#1E2B3A">Company</text>
      <text x="176" y="204" style={serif} fontSize="54" fontStyle="italic" fill="#B6402A">Profile</text>
      <line x1="176" y1="236" x2="372" y2="236" stroke="#1E2B3A" strokeOpacity="0.25" />
      {['About us', 'Services', 'Projects', 'Our people', 'Contact'].map((t, i) => (
        <g key={t}>
          <text x="176" y={278 + i * 34} style={mono} fontSize="10" fill="#B6402A">{`0${i + 1}`}</text>
          <text x="206" y={278 + i * 34} style={sans} fontSize="14" fontWeight="600" fill="#1E2B3A">{t}</text>
        </g>
      ))}
      <rect x="176" y="458" width="196" height="46" fill="#D9D2C3" />
      <rect x="176" y="458" width="64" height="46" fill="#B6402A" />
    </>
  ),

  food: () => (
    <>
      <rect width="400" height="500" fill="#1F1B16" />
      <circle cx="200" cy="196" r="128" fill="#2C2620" />
      <circle cx="200" cy="196" r="104" fill="#EFE6D6" />
      <circle cx="200" cy="196" r="84" fill="none" stroke="#D9CBB2" />
      <ellipse cx="184" cy="190" rx="44" ry="30" fill="#B9542F" />
      <ellipse cx="226" cy="214" rx="26" ry="18" fill="#E0A23A" />
      <path d="M150 230 q20 -26 44 -10 q-14 22 -44 10 z" fill="#5E7A3A" />
      <path d="M228 160 q24 -10 36 12 q-24 8 -36 -12 z" fill="#7C9A4A" />
      <circle cx="170" cy="168" r="4" fill="#F4E3BF" />
      <circle cx="248" cy="196" r="3" fill="#F4E3BF" />
      <text x="40" y="384" style={mono} fontSize="10.5" fill="#E0A23A">NOW SERVING</text>
      <text x="40" y="428" style={serif} fontSize="44" fill="#F4EDE1">The tasting menu</text>
      <text x="40" y="458" style={sans} fontSize="13" fill="#BDB3A3">Seven courses · Thursdays to Sundays</text>
      <circle cx="334" cy="80" r="40" fill="#E0A23A" />
      <text x="334" y="80" textAnchor="middle" style={display} fontSize="13" fill="#1F1B16">NEW</text>
      <text x="334" y="95" textAnchor="middle" style={mono} fontSize="8" fill="#1F1B16">MENU</text>
      <text x="40" y="60" style={display} fontSize="13" fill="#F4EDE1">COAL &amp; CLOVE</text>
    </>
  ),

  cafe: () => (
    <>
      <rect width="360" height="640" fill="#EFD9A6" />
      <text x="32" y="64" style={display} fontSize="16" fill="#3A2A1C">LITTLE KETTLE</text>
      <text x="328" y="64" textAnchor="end" style={mono} fontSize="9" fill="#3A2A1C">CAFÉ</text>
      <circle cx="180" cy="250" r="118" fill="#E4C584" />
      <path d="M110 200 h140 l-14 120 q-4 26 -30 26 h-52 q-26 0 -30 -26 z" fill="#F8F1E2" />
      <path d="M250 222 q38 0 36 34 q-2 30 -42 30" fill="none" stroke="#F8F1E2" strokeWidth="12" />
      <ellipse cx="180" cy="200" rx="70" ry="12" fill="#6B4226" />
      <path d="M160 170 q-10 -20 6 -36 M196 170 q-10 -20 6 -36" stroke="#6B4226" strokeWidth="3" fill="none" strokeLinecap="round" />
      <rect x="92" y="352" width="176" height="10" rx="5" fill="#C9A35E" />
      <text x="32" y="438" style={mono} fontSize="10.5" fill="#8A4B22">MORNING COMBO</text>
      <text x="32" y="486" style={serif} fontSize="46" fill="#2B1E14">Brew +</text>
      <text x="32" y="534" style={serif} fontSize="46" fontStyle="italic" fill="#8A4B22">croissant</text>
      <rect x="32" y="566" width="296" height="40" rx="20" fill="#2B1E14" />
      <text x="180" y="591" textAnchor="middle" style={sans} fontSize="12.5" fontWeight="700" fill="#EFD9A6">Every day · 7 to 11 am</text>
    </>
  ),

  fashion: () => (
    <>
      <rect width="400" height="500" fill="#EADBCF" />
      <path d="M60 440 V170 A90 90 0 0 1 240 170 V440 Z" fill="#B9583C" />
      <circle cx="150" cy="168" r="22" fill="#EADBCF" />
      <path d="M150 192 L104 420 H196 Z" fill="#F3E9DF" />
      <path d="M128 230 q22 14 44 0" stroke="#B9583C" strokeWidth="2" fill="none" />
      <text x="262" y="96" style={mono} fontSize="9.5" fill="#6E3B2A">NEW COLLECTION</text>
      <text x="262" y="150" style={serif} fontSize="40" fill="#2A1A14">The</text>
      <text x="262" y="194" style={serif} fontSize="40" fontStyle="italic" fill="#2A1A14">Festive</text>
      <text x="262" y="238" style={serif} fontSize="40" fill="#2A1A14">Edit</text>
      <line x1="262" y1="264" x2="360" y2="264" stroke="#2A1A14" strokeOpacity="0.3" />
      <text x="262" y="290" style={sans} fontSize="12" fill="#5C4339">Hand-finished</text>
      <text x="262" y="308" style={sans} fontSize="12" fill="#5C4339">occasion wear</text>
      <text x="262" y="420" style={display} fontSize="14" fill="#2A1A14">MAISON</text>
      <text x="262" y="438" style={display} fontSize="14" fill="#2A1A14">IVORY</text>
    </>
  ),

  'retail-sale': () => (
    <>
      <rect width="400" height="500" fill="#151412" />
      <text x="36" y="70" style={mono} fontSize="11" fill="#D8CFBF">END OF SEASON SALE</text>
      <text x="36" y="132" style={display} fontSize="34" fill="#F1EBDF">UP TO</text>
      <text x="28" y="290" style={serif} fontSize="200" fill="none" stroke="#F1EBDF" strokeWidth="1.6" letterSpacing="-8">50%</text>
      <text x="36" y="356" style={display} fontSize="62" fill="#D4482E">OFF</text>
      <g transform="translate(286 330) rotate(-14)">
        <path d="M0 0 h70 l22 26 l-22 26 h-70 z" fill="#F1EBDF" />
        <circle cx="74" cy="26" r="5" fill="#151412" />
        <text x="34" y="31" textAnchor="middle" style={mono} fontSize="10" fill="#151412">SALE</text>
      </g>
      <line x1="36" y1="410" x2="364" y2="410" stroke="#F1EBDF" strokeOpacity="0.2" />
      <text x="36" y="446" style={display} fontSize="14" fill="#F1EBDF">THREAD &amp; TAG</text>
      <text x="364" y="446" textAnchor="end" style={sans} fontSize="12" fill="#B3AA9A">In store &amp; online</text>
    </>
  ),

  realestate: () => (
    <>
      <rect width="400" height="400" fill="#E9E6DF" />
      <rect x="236" y="0" width="164" height="400" fill="#D7D2C6" />
      <g stroke="#23303B" strokeWidth="1.4" fill="none">
        <path d="M262 380 V92 L318 66 L374 92 V380" />
        <path d="M318 66 V380" />
        {Array.from({ length: 11 }).map((_, i) => (
          <path key={i} d={`M262 ${112 + i * 24} H374`} strokeOpacity="0.55" />
        ))}
        <path d="M236 380 H400" />
      </g>
      <rect x="276" y="184" width="28" height="16" fill="#B6402A" />
      <text x="32" y="64" style={mono} fontSize="9.5" fill="#23303B">NOW LAUNCHING</text>
      <text x="32" y="122" style={serif} fontSize="40" fill="#23303B">Palmcourt</text>
      <text x="32" y="164" style={serif} fontSize="40" fontStyle="italic" fill="#23303B">Residences</text>
      <text x="32" y="210" style={sans} fontSize="13.5" fontWeight="600" fill="#23303B">2 &amp; 3 bedroom homes</text>
      <text x="32" y="232" style={sans} fontSize="12.5" fill="#56606A">Pool · Gym · Kids&apos; play area</text>
      <rect x="32" y="300" width="164" height="42" rx="21" fill="#23303B" />
      <text x="114" y="326" textAnchor="middle" style={sans} fontSize="12.5" fontWeight="700" fill="#E9E6DF">Book a site visit</text>
    </>
  ),

  tourism: () => (
    <>
      <rect width="400" height="500" fill="#F2C9A0" />
      <rect width="400" height="150" fill="#F6DDBF" />
      <circle cx="270" cy="210" r="62" fill="#E9793F" />
      <path d="M0 270 Q110 220 220 262 T400 250 V500 H0 Z" fill="#D79A62" />
      <path d="M0 320 Q140 280 260 318 T400 300 V500 H0 Z" fill="#BE7442" />
      <path d="M0 380 Q120 350 230 376 T400 366 V500 H0 Z" fill="#8F4E2C" />
      <text x="32" y="56" style={mono} fontSize="10" fill="#7A3A1E">EVENING PACKAGE</text>
      <text x="32" y="102" style={serif} fontSize="42" fill="#3B1D10">Desert evenings</text>
      <text x="32" y="430" style={sans} fontSize="13" fontWeight="600" fill="#FBEBDD">Dune drive · Camp dinner · Live shows</text>
      <text x="32" y="466" style={display} fontSize="12" fill="#FBEBDD">DUNE TRAIL TOURS</text>
    </>
  ),

  'social-carousel': () => (
    <>
      <rect width="400" height="400" fill="#DDE2D2" />
      {[
        { x: 186, y: 86, r: 8, c: '#B8C3A6', n: '03', t: 'Review weekly' },
        { x: 128, y: 70, r: 4, c: '#F5F1E8', n: '02', t: 'Short sessions' },
        { x: 62, y: 56, r: 0, c: '#24402F', n: '01', t: 'Plan your week' },
      ].map((s) => (
        <g key={s.n} transform={`translate(${s.x} ${s.y}) rotate(${s.r})`}>
          <rect width="170" height="212" rx="6" fill={s.c} stroke="#24402F" strokeOpacity="0.15" />
          <text x="18" y="44" style={serif} fontSize="40" fill={s.c === '#24402F' ? '#E6C77A' : '#24402F'}>{s.n}</text>
          <text x="18" y="160" style={sans} fontSize="15" fontWeight="700" fill={s.c === '#24402F' ? '#F5F1E8' : '#24402F'}>{s.t}</text>
          <rect x="18" y="176" width="90" height="4" rx="2" fill={s.c === '#24402F' ? '#E6C77A' : '#24402F'} fillOpacity="0.5" />
        </g>
      ))}
      <text x="62" y="330" style={mono} fontSize="10" fill="#24402F">STUDY TIPS · SWIPE →</text>
      <text x="62" y="356" style={display} fontSize="12" fill="#24402F">BRIGHTPATH ACADEMY</text>
    </>
  ),

  'social-story': () => (
    <>
      <rect width="360" height="640" fill="#F5EEE4" />
      <circle cx="300" cy="96" r="58" fill="#E7A9A0" />
      <circle cx="252" cy="70" r="30" fill="#C4432A" />
      <circle cx="56" cy="560" r="70" fill="#C9D3B4" />
      <text x="32" y="64" style={mono} fontSize="10" fill="#6E3B2A">GRAND OPENING</text>
      <text x="24" y="380" style={serif} fontSize="300" fill="#C4432A">3</text>
      <text x="178" y="300" style={serif} fontSize="44" fontStyle="italic" fill="#2A1A14">days</text>
      <text x="178" y="346" style={serif} fontSize="44" fill="#2A1A14">to go</text>
      <line x1="32" y1="430" x2="328" y2="430" stroke="#2A1A14" strokeOpacity="0.2" />
      <text x="32" y="470" style={sans} fontSize="15" fontWeight="700" fill="#2A1A14">Fresh flowers, every morning</text>
      <text x="32" y="494" style={sans} fontSize="12.5" fill="#5C4339">Opening date · Your shop address</text>
      <text x="328" y="604" textAnchor="end" style={display} fontSize="14" fill="#2A1A14">CORNER BLOOM</text>
    </>
  ),

  clinic: () => (
    <>
      <rect width="360" height="640" fill="#DCEAE6" />
      <rect x="0" y="0" width="360" height="300" fill="#1F5A57" />
      <text x="32" y="60" style={mono} fontSize="10" fill="#BFE0DA">ORAL HEALTH TIP</text>
      <path d="M140 110 q40 -22 80 0 q22 14 12 54 l-14 60 q-6 18 -16 0 l-12 -34 q-6 -12 -12 0 l-12 34 q-10 18 -16 0 l-14 -60 q-10 -40 12 -54 z" fill="#F4FAF8" />
      <text x="32" y="372" style={serif} fontSize="44" fill="#173F3D">Brush twice,</text>
      <text x="32" y="418" style={serif} fontSize="44" fontStyle="italic" fill="#1F5A57">floss once.</text>
      <text x="32" y="458" style={sans} fontSize="13" fill="#38504D">Small habits, healthier smiles.</text>
      <g transform="translate(196 504) rotate(-6)">
        <rect width="136" height="48" rx="24" fill="#F2C14E" />
        <text x="68" y="30" textAnchor="middle" style={sans} fontSize="12.5" fontWeight="700" fill="#173F3D">Book a check-up</text>
      </g>
      <text x="32" y="604" style={display} fontSize="11" fill="#173F3D">WILLOW DENTAL STUDIO</text>
    </>
  ),
};
