/**
 * HOPEPITOME CREATIVE STUDIO — EDITABLE PAGE CONTENT
 *
 * All copy, prices and sample data for /creative-studio live here so the
 * studio team can update them without touching component code.
 *
 * Prices are indicative starting prices. Portfolio items and the special-days
 * calendar are demonstration samples, not client work or real dates.
 */

export type CountryCode = 'IN' | 'AE';

export interface CountryInfo {
  code: CountryCode;
  label: string;
  shortLabel: string;
  currency: string;
}

export const COUNTRIES: Record<CountryCode, CountryInfo> = {
  IN: { code: 'IN', label: 'India', shortLabel: 'IN', currency: 'INR' },
  AE: { code: 'AE', label: 'United Arab Emirates', shortLabel: 'UAE', currency: 'AED' },
};

const inrFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 });
const aedFormatter = new Intl.NumberFormat('en-AE', { maximumFractionDigits: 0 });

export function formatPrice(country: CountryCode, amount: number): string {
  return country === 'IN' ? `₹${inrFormatter.format(amount)}` : `AED ${aedFormatter.format(amount)}`;
}

export type Prices = Record<CountryCode, number>;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Special Days', href: '#special-days' },
  { label: 'Work', href: '#portfolio' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Process', href: '#workflow' },
  { label: 'FAQ', href: '#faq' },
];

/* -------------------------------------------------------------------------- */
/* Services                                                                   */
/* -------------------------------------------------------------------------- */

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface ServiceDiscipline {
  id: string;
  label: string;
  kicker: string;
  summary: string;
  services: ServiceItem[];
}

export const SERVICE_DISCIPLINES: ServiceDiscipline[] = [
  {
    id: 'design',
    label: 'Design',
    kicker: 'Print & digital craft',
    summary: 'Designs that look like one brand, whether they end up on a shop window, a WhatsApp status or a printed desk calendar.',
    services: [
      {
        id: 'graphic-design',
        title: 'Graphic Design',
        description: 'Everyday business creatives built on your colours, fonts and tone, ready for print or screen.',
        deliverables: ['Print-ready files', 'Social formats', 'Brand-aligned layouts'],
      },
      {
        id: 'promotional-posters',
        title: 'Promotional Posters',
        description: 'Offer, launch and event posters with a clear message and a single, obvious call to action.',
        deliverables: ['Offer posters', 'Event posters', 'Menu boards'],
      },
      {
        id: 'flyers-brochures',
        title: 'Flyers & Brochures',
        description: 'Structured print collateral that explains what you sell and why it matters, at a glance.',
        deliverables: ['Single-page flyers', 'Bi-fold & tri-fold', 'Business profiles'],
      },
      {
        id: 'festival-creatives',
        title: 'Festival & Special-Day Creatives',
        description: 'Greetings and campaign posts for Indian and UAE occasions, planned ahead and on brand.',
        deliverables: ['Greeting posts', 'Offer creatives', 'Story variants'],
      },
      {
        id: 'corporate-calendars',
        title: 'Corporate Calendars',
        description: 'Wall, desk and digital calendars that keep your brand in sight for twelve months.',
        deliverables: ['Desk calendars', 'Wall calendars', 'Digital planners'],
      },
      {
        id: 'branding-identity',
        title: 'Branding & Identity',
        description: 'Logos, colour systems and simple brand guides for new and refreshing businesses.',
        deliverables: ['Logo design', 'Colour & type system', 'Mini brand guide'],
      },
    ],
  },
  {
    id: 'social',
    label: 'Social',
    kicker: 'Content that shows up',
    summary: 'Planned, consistent social content so your pages look active and cared for, every week of the month.',
    services: [
      {
        id: 'social-media-management',
        title: 'Social Media Management',
        description: 'Monthly planning, design, captions and publishing, handled with you in the review loop.',
        deliverables: ['Content calendar', 'Scheduling', 'Monthly report'],
      },
      {
        id: 'instagram-facebook',
        title: 'Instagram & Facebook Content',
        description: 'Feed posts, carousels and stories sized and written for how each platform is used.',
        deliverables: ['Feed posts', 'Carousels', 'Stories'],
      },
      {
        id: 'reels-video',
        title: 'Reels & Video Editing',
        description: 'Short-form edits from your footage, with captions, music and on-brand text overlays.',
        deliverables: ['Reel edits', 'Subtitles', 'Cover frames'],
      },
    ],
  },
  {
    id: 'performance',
    label: 'Performance',
    kicker: 'Paid reach, measured',
    summary: 'Ad creatives and campaign set-up for businesses ready to put budget behind their best offers.',
    services: [
      {
        id: 'meta-ads',
        title: 'Meta Ads',
        description: 'Facebook and Instagram campaigns with audience set-up, ad creatives and clear reporting.',
        deliverables: ['Campaign set-up', 'Ad creatives', 'Performance summary'],
      },
      {
        id: 'google-ads',
        title: 'Google Ads',
        description: 'Search and local campaigns that put your business in front of people already looking.',
        deliverables: ['Keyword planning', 'Search ads', 'Conversion tracking help'],
      },
      {
        id: 'lead-generation',
        title: 'Lead Generation & Campaign Management',
        description: 'Lead forms, landing creatives and ongoing campaign optimisation with honest reporting.',
        deliverables: ['Lead forms', 'Campaign optimisation', 'Lead tracking sheet'],
      },
    ],
  },
];

export const ALL_SERVICE_TITLES = SERVICE_DISCIPLINES.flatMap((d) => d.services.map((s) => s.title));

/* -------------------------------------------------------------------------- */
/* Special Days Creative Calendar — ILLUSTRATIVE SAMPLE DATA                  */
/* Day numbers below are layout positions in a generic sample month, not real */
/* festival dates. Actual dates are confirmed during planning each year.       */
/* -------------------------------------------------------------------------- */

export type CalendarEntryKind = 'festival' | 'national' | 'awareness' | 'offer' | 'brand';

export const CALENDAR_KIND_LABELS: Record<CalendarEntryKind, string> = {
  festival: 'Festival',
  national: 'National day',
  awareness: 'Awareness day',
  offer: 'Seasonal offer',
  brand: 'Brand moment',
};

export interface CalendarEntry {
  day: number;
  kind: CalendarEntryKind;
  title: string;
  format: string;
}

export const SAMPLE_MONTH: Record<CountryCode, { title: string; entries: CalendarEntry[] }> = {
  IN: {
    title: 'Sample month · India',
    entries: [
      { day: 2, kind: 'brand', title: 'Monthly offer reveal', format: 'Post + story' },
      { day: 6, kind: 'awareness', title: 'Health awareness day', format: 'Carousel' },
      { day: 10, kind: 'festival', title: 'Regional festival greeting', format: 'Post + story' },
      { day: 14, kind: 'offer', title: 'Festive sale teaser', format: 'Reel' },
      { day: 17, kind: 'national', title: 'National day tribute', format: 'Post' },
      { day: 21, kind: 'festival', title: 'Major festival greeting', format: 'Post + reel' },
      { day: 24, kind: 'brand', title: 'Business anniversary', format: 'Carousel' },
      { day: 28, kind: 'offer', title: 'Month-end offer', format: 'Story set' },
    ],
  },
  AE: {
    title: 'Sample month · UAE',
    entries: [
      { day: 1, kind: 'brand', title: 'New menu spotlight', format: 'Carousel' },
      { day: 5, kind: 'awareness', title: 'Wellness awareness day', format: 'Post' },
      { day: 9, kind: 'offer', title: 'Weekend family offer', format: 'Story set' },
      { day: 13, kind: 'festival', title: 'Holy month greeting', format: 'Post + story' },
      { day: 18, kind: 'national', title: 'National occasion tribute', format: 'Post + reel' },
      { day: 22, kind: 'offer', title: 'Shopping season promo', format: 'Reel' },
      { day: 25, kind: 'festival', title: 'Eid greeting', format: 'Post + story' },
      { day: 29, kind: 'brand', title: 'Customer thank-you', format: 'Post' },
    ],
  },
};

/** Occasion types covered (names only; no dates are stated on the page). */
export const OCCASION_GROUPS: Record<CountryCode, { label: string; items: string[] }[]> = {
  IN: [
    { label: 'Festivals', items: ['Diwali', 'Holi', 'Eid', 'Navratri', 'Ganesh Chaturthi', 'Onam', 'Pongal', 'Christmas'] },
    { label: 'National days', items: ['Republic Day', 'Independence Day', 'Gandhi Jayanti'] },
    { label: 'Seasonal & business', items: ['New Year', 'Back to school', 'Monsoon offers', 'Year-end sale', 'Anniversaries'] },
  ],
  AE: [
    { label: 'Festivals & holy months', items: ['Ramadan', 'Eid al-Fitr', 'Eid al-Adha', 'Diwali', 'Christmas'] },
    { label: 'National days', items: ['UAE National Day', 'Commemoration Day', 'Flag Day'] },
    { label: 'Seasonal & business', items: ['New Year', 'Shopping festival season', 'Summer offers', 'Back to school', 'Anniversaries'] },
  ],
};

/* -------------------------------------------------------------------------- */
/* Portfolio — DEMONSTRATION CONCEPTS ONLY                                    */
/* All brand names are fictional. Replace `image` with real project files     */
/* (placed in /public/creative-studio/) once client-approved work exists.     */
/* -------------------------------------------------------------------------- */

export const PORTFOLIO_CATEGORIES = [
  'Business Promotions',
  'Festival Designs',
  'Corporate',
  'Food and Restaurant',
  'Retail and Fashion',
  'Real Estate',
  'Tourism',
  'Social Media Campaigns',
] as const;

export type PortfolioCategory = (typeof PORTFOLIO_CATEGORIES)[number];

export type ArtworkVariant =
  | 'offer'
  | 'festival-lamp'
  | 'festival-crescent'
  | 'corporate-calendar'
  | 'corporate-profile'
  | 'food'
  | 'cafe'
  | 'fashion'
  | 'retail-sale'
  | 'realestate'
  | 'tourism'
  | 'social-carousel'
  | 'social-story'
  | 'clinic';

export interface PortfolioItem {
  id: string;
  title: string;
  brand: string;
  category: PortfolioCategory;
  format: string;
  variant: ArtworkVariant;
  alt: string;
  /** Optional real image path. When set and loadable it replaces the concept artwork. */
  image?: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Weekend offer poster',
    brand: 'Hearth Hardware (fictional)',
    category: 'Business Promotions',
    format: 'Poster · 4:5',
    variant: 'offer',
    alt: 'Sample promotional poster with a large “Flat 20% off” headline, weekend dates placeholder and a store address strip on a red and cream layout.',
  },
  {
    id: 'p2',
    title: 'Festival of lights greeting',
    brand: 'Saffron Row Sweets (fictional)',
    category: 'Festival Designs',
    format: 'Post · 1:1',
    variant: 'festival-lamp',
    alt: 'Sample Diwali greeting post with a geometric oil-lamp illustration, warm saffron tones and a short wishes message.',
  },
  {
    id: 'p3',
    title: 'Eid greeting set',
    brand: 'Marina Majlis Café (fictional)',
    category: 'Festival Designs',
    format: 'Post · 4:5',
    variant: 'festival-crescent',
    alt: 'Sample Eid greeting with a crescent moon, arched window motif and deep green and gold colours.',
  },
  {
    id: 'p4',
    title: 'Desk calendar system',
    brand: 'Northgate Logistics (fictional)',
    category: 'Corporate',
    format: 'Desk calendar',
    variant: 'corporate-calendar',
    alt: 'Sample corporate desk calendar page showing a month grid, brand bar and highlighted dates in navy and sand.',
  },
  {
    id: 'p5',
    title: 'Company profile cover',
    brand: 'Atlas Facility Services (fictional)',
    category: 'Corporate',
    format: 'Brochure · A4',
    variant: 'corporate-profile',
    alt: 'Sample company profile brochure cover with bold typography, a structured grid and a section index.',
  },
  {
    id: 'p6',
    title: 'Tasting menu launch',
    brand: 'Coal & Clove Kitchen (fictional)',
    category: 'Food and Restaurant',
    format: 'Post · 4:5',
    variant: 'food',
    alt: 'Sample restaurant post announcing a new tasting menu with a plated dish illustration and a price tag.',
  },
  {
    id: 'p7',
    title: 'Morning brew story',
    brand: 'Little Kettle Café (fictional)',
    category: 'Food and Restaurant',
    format: 'Story · 9:16',
    variant: 'cafe',
    alt: 'Sample café Instagram story promoting a breakfast combo with a coffee cup graphic and opening hours.',
  },
  {
    id: 'p8',
    title: 'Festive edit lookbook',
    brand: 'Maison Ivory (fictional)',
    category: 'Retail and Fashion',
    format: 'Post · 4:5',
    variant: 'fashion',
    alt: 'Sample boutique lookbook post with an arch-framed silhouette, serif headline and “New collection” label.',
  },
  {
    id: 'p9',
    title: 'End-of-season sale',
    brand: 'Thread & Tag (fictional)',
    category: 'Retail and Fashion',
    format: 'Poster · 4:5',
    variant: 'retail-sale',
    alt: 'Sample retail sale poster with stacked “Up to 50% off” typography and a shopping tag graphic.',
  },
  {
    id: 'p10',
    title: 'Residences launch ad',
    brand: 'Palmcourt Residences (fictional)',
    category: 'Real Estate',
    format: 'Ad · 1:1',
    variant: 'realestate',
    alt: 'Sample real estate launch ad with a line drawing of a modern tower, apartment types and a “Book a site visit” button.',
  },
  {
    id: 'p11',
    title: 'Desert evening package',
    brand: 'Dune Trail Tours (fictional)',
    category: 'Tourism',
    format: 'Post · 4:5',
    variant: 'tourism',
    alt: 'Sample tourism post for a desert evening tour with layered dune shapes, a setting sun and package highlights.',
  },
  {
    id: 'p12',
    title: 'Five-slide tips carousel',
    brand: 'Brightpath Academy (fictional)',
    category: 'Social Media Campaigns',
    format: 'Carousel · 5 slides',
    variant: 'social-carousel',
    alt: 'Sample educational Instagram carousel shown as three overlapping slides with numbered study tips.',
  },
  {
    id: 'p13',
    title: 'Clinic awareness story',
    brand: 'Willow Dental Studio (fictional)',
    category: 'Social Media Campaigns',
    format: 'Story · 9:16',
    variant: 'clinic',
    alt: 'Sample clinic awareness story with a calm teal layout, a tooth-care tip and a “Book a check-up” sticker.',
  },
  {
    id: 'p14',
    title: 'Grand opening countdown',
    brand: 'Corner Bloom Florist (fictional)',
    category: 'Business Promotions',
    format: 'Story · 9:16',
    variant: 'social-story',
    alt: 'Sample grand opening countdown story with a large “3 days to go” number and opening date placeholder.',
  },
];

/* -------------------------------------------------------------------------- */
/* Monthly subscription packages                                              */
/* -------------------------------------------------------------------------- */

export interface Plan {
  id: string;
  name: string;
  tagline: string;
  prices: Prices;
  highlighted?: boolean;
  features: string[];
}

export const PLANS: Plan[] = [
  {
    id: 'creative-starter',
    name: 'Creative Starter',
    tagline: 'A steady, professional presence on one platform.',
    prices: { IN: 2999, AE: 299 },
    features: ['8 static posts', '4 stories', 'Monthly content calendar', 'Basic captions', '1 platform'],
  },
  {
    id: 'social-growth',
    name: 'Social Growth',
    tagline: 'More formats, two platforms and publishing handled for you.',
    prices: { IN: 5999, AE: 599 },
    highlighted: true,
    features: [
      '12 static posts',
      '8 stories',
      '2 reels',
      'Captions & hashtags',
      'Monthly content calendar',
      'Instagram & Facebook publishing',
      'Basic monthly report',
    ],
  },
  {
    id: 'brand-presence-pro',
    name: 'Brand Presence Pro',
    tagline: 'A planned, managed brand presence with strategy behind it.',
    prices: { IN: 9999, AE: 999 },
    features: [
      '16 static posts',
      '12 stories',
      '4 reels',
      'Content strategy',
      'Captions',
      'Instagram & Facebook management',
      'Basic engagement monitoring',
      'Monthly reporting',
    ],
  },
];

export const PLAN_EXCLUSIONS = ['Ad spend', 'Photography', 'Video shoots', 'Translations', 'Additional services'];

/* -------------------------------------------------------------------------- */
/* One-time creative services (indicative starting prices)                    */
/* -------------------------------------------------------------------------- */

export interface OneTimeService {
  id: string;
  name: string;
  note: string;
  /** null = priced on quotation only */
  prices: Prices | null;
  onwards?: boolean;
  /** Service pre-selected in the enquiry form */
  service: string;
}

export const ONE_TIME_SERVICES: OneTimeService[] = [
  { id: 'poster', name: 'Poster', note: 'Single design, standard layout', prices: { IN: 399, AE: 35 }, service: 'Promotional Posters' },
  { id: 'premium-poster', name: 'Premium poster', note: 'Detailed composition & finishing', prices: { IN: 699, AE: 65 }, service: 'Promotional Posters' },
  { id: 'flyer', name: 'Flyer', note: 'Single page, print-ready', prices: { IN: 699, AE: 75 }, service: 'Flyers & Brochures' },
  { id: 'carousel', name: 'Carousel', note: 'Multi-slide social carousel', prices: { IN: 999, AE: 120 }, service: 'Instagram & Facebook Content' },
  { id: 'calendar', name: 'Calendar', note: 'Corporate or digital calendar', prices: { IN: 1499, AE: 180 }, service: 'Corporate Calendars' },
  { id: 'brochure', name: 'Brochure', note: 'Bi-fold, tri-fold or multi-page', prices: { IN: 1999, AE: 250 }, onwards: true, service: 'Flyers & Brochures' },
  { id: 'reel', name: 'Reel editing', note: 'From your supplied footage', prices: { IN: 799, AE: 90 }, onwards: true, service: 'Reels & Video Editing' },
  { id: 'logo', name: 'Logo', note: 'Concepts, refinement & files', prices: { IN: 1999, AE: 250 }, onwards: true, service: 'Branding & Identity' },
  { id: 'business-profile', name: 'Business profile', note: 'Company profile document', prices: null, service: 'Flyers & Brochures' },
];

/* -------------------------------------------------------------------------- */
/* Productised campaign kits                                                  */
/* -------------------------------------------------------------------------- */

export interface CampaignKit {
  id: string;
  name: string;
  forWhom: string;
  typically: string[];
  prices: Prices;
}

export const CAMPAIGN_KITS: CampaignKit[] = [
  {
    id: 'business-launch',
    name: 'Business Launch Kit',
    forWhom: 'For new shops, clinics, cafés and service businesses opening their doors.',
    typically: ['Opening announcement', 'Countdown stories', 'Launch offer creative'],
    prices: { IN: 1999, AE: 199 },
  },
  {
    id: 'seasonal-promotion',
    name: 'Seasonal Promotion Kit',
    forWhom: 'For sales, summer offers, back-to-school and year-end campaigns.',
    typically: ['Offer poster', 'Social post set', 'Story variants'],
    prices: { IN: 1499, AE: 149 },
  },
  {
    id: 'festival-branding',
    name: 'Festival Branding Kit',
    forWhom: 'For a single festival or national day, greeting and offer together.',
    typically: ['Greeting post', 'Offer creative', 'Story adaptation'],
    prices: { IN: 999, AE: 99 },
  },
  {
    id: 'monthly-content',
    name: 'Monthly Content Kit',
    forWhom: 'For teams who publish themselves and need a ready month of designs.',
    typically: ['Planned post designs', 'Story designs', 'Caption suggestions'],
    prices: { IN: 1999, AE: 199 },
  },
];

/* -------------------------------------------------------------------------- */
/* Workflow                                                                   */
/* -------------------------------------------------------------------------- */

export const WORKFLOW_STEPS = [
  { title: 'Enquiry', text: 'Tell us about your business and what you need, by form, email or WhatsApp.' },
  { title: 'Onboarding', text: 'We confirm scope, package and timelines, and share a written quotation.' },
  { title: 'Brief collection', text: 'Logo, colours, offers, photos and the tone you want to sound like.' },
  { title: 'Content planning', text: 'A calendar of posts, occasions and campaigns for the month ahead.' },
  { title: 'Creative production', text: 'Designs, captions and edits produced and checked against your brand.' },
  { title: 'Review', text: 'You review drafts in one place and leave clear, consolidated feedback.' },
  { title: 'Approval', text: 'Nothing is published or delivered until you have approved it.' },
  { title: 'Delivery & publishing', text: 'Final files delivered, or posts scheduled on your own accounts.' },
  { title: 'Monthly reporting', text: 'A plain-language summary of what went out and what we learned.' },
];

/* -------------------------------------------------------------------------- */
/* Why choose us                                                              */
/* -------------------------------------------------------------------------- */

export const WHY_CHOOSE_US = [
  { title: 'Brand consistency', text: 'Every piece follows the same colours, type and tone, so customers recognise you instantly.' },
  { title: 'Human-reviewed, AI-assisted', text: 'We use modern tools for speed, and a designer reviews every creative before you see it.' },
  { title: 'India & UAE coverage', text: 'One studio that understands both markets, their occasions and their audiences.' },
  { title: 'Predictable packages', text: 'Fixed monthly deliverables, so you know exactly what you are getting each month.' },
  { title: 'Creative quality', text: 'Considered layouts and typography, not template swaps with your logo dropped in.' },
  { title: 'Transparent pricing', text: 'Starting prices are published here, and the final scope is confirmed in writing.' },
  { title: 'Direct communication', text: 'You talk to the people doing the work, not a chain of account managers.' },
];

/* -------------------------------------------------------------------------- */
/* Industries                                                                 */
/* -------------------------------------------------------------------------- */

export type IndustryIcon =
  | 'utensils'
  | 'coffee'
  | 'store'
  | 'shirt'
  | 'building'
  | 'plane'
  | 'map'
  | 'sparkles'
  | 'stethoscope'
  | 'graduation'
  | 'briefcase';

export const INDUSTRIES: { name: string; icon: IndustryIcon; note: string }[] = [
  { name: 'Restaurants', icon: 'utensils', note: 'Menus, offers, festive specials' },
  { name: 'Cafés', icon: 'coffee', note: 'Daily specials, stories, reels' },
  { name: 'Retail', icon: 'store', note: 'Sales, arrivals, in-store posters' },
  { name: 'Fashion & boutiques', icon: 'shirt', note: 'Lookbooks, collection drops' },
  { name: 'Real estate', icon: 'building', note: 'Launch ads, brochures, site visits' },
  { name: 'Travel agencies', icon: 'plane', note: 'Packages, visa & holiday offers' },
  { name: 'Tourism', icon: 'map', note: 'Experiences, tours, seasonal trips' },
  { name: 'Beauty & salons', icon: 'sparkles', note: 'Service menus, bridal & festive' },
  { name: 'Healthcare & clinics', icon: 'stethoscope', note: 'Awareness days, patient tips' },
  { name: 'Education', icon: 'graduation', note: 'Admissions, results, events' },
  { name: 'SMEs & startups', icon: 'briefcase', note: 'Launches, profiles, branding' },
];

/* -------------------------------------------------------------------------- */
/* FAQ                                                                        */
/* -------------------------------------------------------------------------- */

export const FAQS: { q: string; a: string }[] = [
  {
    q: 'How is pricing decided?',
    a: 'The prices on this page are indicative starting prices. Your final price depends on scope, number of designs, complexity and turnaround, and is always confirmed in a written quotation before any work starts.',
  },
  {
    q: 'How many revisions are included?',
    a: 'Each design includes a reasonable round of revisions to bring it in line with your brief. The exact number of revision rounds is stated in your quotation. Major changes to an approved brief may be quoted separately.',
  },
  {
    q: 'What is the usual turnaround time?',
    a: 'Simple single designs are usually delivered within a few working days of receiving a complete brief. Brochures, logos, calendars and campaigns take longer. We confirm a timeline with you before starting.',
  },
  {
    q: 'How do monthly subscriptions work?',
    a: 'You choose a plan, we agree a content calendar at the start of each month, and we produce and deliver (or publish) the agreed posts, stories and reels through the month. Unused deliverables are not normally carried over unless agreed in writing.',
  },
  {
    q: 'Is ad spend included in the packages?',
    a: 'No. Advertising budgets for Meta, Google or any other platform are paid by you directly to the platform. Our fees cover planning, creatives and campaign management only.',
  },
  {
    q: 'Who owns our social media accounts?',
    a: 'You do, always. We work through access you grant us (for example, business manager roles), and you can remove that access at any time. We never ask you to transfer ownership of an account or page.',
  },
  {
    q: 'Do you serve both India and the UAE?',
    a: 'Yes. We work with businesses in India and the UAE remotely, with pricing in INR or AED. Use the country selector on this page to see the prices that apply to you.',
  },
  {
    q: 'Do we receive the source files?',
    a: 'Final files in the formats you need are always delivered. Whether editable source files (for example, layered design files) are included depends on the service and is stated in your quotation.',
  },
  {
    q: 'Can you provide Arabic content?',
    a: 'Arabic layouts can be designed on request. Translation is not included in the packages; you can supply approved Arabic text, or we can quote for translation separately.',
  },
  {
    q: 'Can we cancel a monthly plan?',
    a: 'Monthly plans can be cancelled with notice before the next billing month. The notice period and any terms for work already in progress are set out in your quotation.',
  },
  {
    q: 'Do you guarantee sales, leads or followers?',
    a: 'No. We do not promise specific sales, lead numbers or follower growth, because these depend on your offer, market, budget and many factors outside our control. We do promise consistent, well-crafted work and honest reporting.',
  },
];

/* -------------------------------------------------------------------------- */
/* Enquiry form options                                                       */
/* -------------------------------------------------------------------------- */

export const BUSINESS_CATEGORIES = [
  'Restaurant',
  'Café',
  'Retail store',
  'Boutique / fashion',
  'Real estate',
  'Travel agency / tourism',
  'Salon / beauty',
  'Clinic / healthcare',
  'Educational institution',
  'Startup',
  'Other SME',
];

export const FORM_SERVICES = [
  ...ALL_SERVICE_TITLES,
  ...PLANS.map((p) => `${p.name} plan`),
  ...CAMPAIGN_KITS.map((k) => k.name),
  'Not sure yet',
];

export const PLATFORM_OPTIONS = ['Instagram', 'Facebook', 'Instagram & Facebook', 'Google', 'Print', 'Other / not sure'];

export const BUDGET_OPTIONS: Record<CountryCode, string[]> = {
  IN: ['Under ₹3,000', '₹3,000 – ₹6,000', '₹6,000 – ₹10,000', '₹10,000 – ₹25,000', 'Above ₹25,000', 'Not sure yet'],
  AE: ['Under AED 300', 'AED 300 – 600', 'AED 600 – 1,000', 'AED 1,000 – 2,500', 'Above AED 2,500', 'Not sure yet'],
};
