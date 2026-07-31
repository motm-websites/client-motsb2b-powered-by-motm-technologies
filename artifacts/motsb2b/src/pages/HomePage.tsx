import { Helmet } from 'react-helmet-async';
import { HeroSection } from '@/sections/home/HeroSection';
import { TrustSignalsSection } from '@/sections/home/TrustSignalsSection';
import { ProblemFramingSection } from '@/sections/home/ProblemFramingSection';
import { ServicesSection } from '@/sections/home/ServicesSection';
import { ApproachSection } from '@/sections/home/ApproachSection';
import { WhyChooseUsSection } from '@/sections/home/WhyChooseUsSection';
import { IndustriesSection } from '@/sections/home/IndustriesSection';
import { ProofSection } from '@/sections/home/ProofSection';
import { InsightsPreviewSection } from '@/sections/home/InsightsPreviewSection';
import { ClosingCTASection } from '@/sections/home/ClosingCTASection';
import { company } from '@/data/company';

export function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    name: company.contact.legal_name,
    alternateName: company.brand.name,
    description: company.mission.what_we_do,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${company.contact.address.line1}, ${company.contact.address.line2}, ${company.contact.address.line3}`,
      addressLocality: company.contact.address.city,
      addressRegion: company.contact.address.state,
      postalCode: company.contact.address.pin,
      addressCountry: 'IN',
    },
    areaServed: 'IN',
    serviceType: [
      'B2B Lead Generation',
      'Account-Based Marketing',
      'Appointment Setting',
      'SDR Outsourcing',
      'Sales Outsourcing',
      'Demand Generation',
    ],
  };

  return (
    <>
      <Helmet>
        <title>MOTSB2B | India's Search-First B2B Pipeline Generation Property</title>
        <meta
          name="description"
          content="MOTSB2B converts high-intent B2B commercial searches into qualified pipeline — booked meetings, sales-ready prospects, and structured outreach for engineering and manufacturing companies."
        />
        <meta property="og:title" content="MOTSB2B | India's Search-First B2B Pipeline Generation" />
        <meta property="og:description" content={company.mission.what_we_do} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <meta property="og:image" content="/images/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MOTSB2B | B2B Pipeline Generation" />
        <meta name="twitter:description" content={company.mission.what_we_do} />
        <link rel="canonical" href="/" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <HeroSection />
      <TrustSignalsSection />
      <ProblemFramingSection />
      <ServicesSection />
      <ApproachSection />
      <WhyChooseUsSection />
      <IndustriesSection />
      <ProofSection />
      <InsightsPreviewSection />
      <ClosingCTASection />
    </>
  );
}
