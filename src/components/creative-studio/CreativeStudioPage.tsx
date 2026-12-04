import { CS_CONTACT_EMAIL } from '@/lib/creative-studio/config';
import { SERVICE_DISCIPLINES } from '@/lib/creative-studio/data';
import { CampaignKits } from './CampaignKits';
import { CreativeFooter } from './CreativeFooter';
import { CreativeHeader } from './CreativeHeader';
import { CreativeHero } from './CreativeHero';
import { FAQSection } from './FAQSection';
import { FinalCtaSection } from './FinalCtaSection';
import { IndustryGrid } from './IndustryGrid';
import { IntroSection } from './IntroSection';
import { OneTimeServices } from './OneTimeServices';
import { PortfolioGallery } from './PortfolioGallery';
import { PricingSection } from './PricingSection';
import { ServiceGrid } from './ServiceGrid';
import { SpecialDaysSection } from './SpecialDaysSection';
import { StudioProvider } from './StudioContext';
import { WhyChooseUs } from './WhyChooseUs';
import { WorkflowSection } from './WorkflowSection';

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'HOPEPITOME Creative Studio',
  slogan: 'Design. Create. Promote. Grow.',
  description:
    'Creative design and digital marketing studio for SMEs, restaurants, cafés, retail, real estate, travel, salons, clinics, education and startups in India and the UAE.',
  email: CS_CONTACT_EMAIL,
  areaServed: [
    { '@type': 'Country', name: 'India' },
    { '@type': 'Country', name: 'United Arab Emirates' },
  ],
  parentOrganization: { '@type': 'Organization', name: 'Hopepitome' },
  knowsAbout: SERVICE_DISCIPLINES.flatMap((d) => d.services.map((s) => s.title)),
};

export function CreativeStudioPage() {
  return (
    <StudioProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <CreativeHeader />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        <CreativeHero />
        <IntroSection />
        <ServiceGrid />
        <SpecialDaysSection />
        <PortfolioGallery />
        <PricingSection />
        <OneTimeServices />
        <CampaignKits />
        <WorkflowSection />
        <WhyChooseUs />
        <IndustryGrid />
        <FAQSection />
        <FinalCtaSection />
      </main>
      <CreativeFooter />
    </StudioProvider>
  );
}
