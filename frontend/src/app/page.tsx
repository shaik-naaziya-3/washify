import { HeroSection } from '@/components/sections/HeroSection';
import { ManifestoSection } from '@/components/sections/ManifestoSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { AtelierParallax } from '@/components/sections/AtelierParallax';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { MetricsStrip } from '@/components/sections/MetricsStrip';
import { PricingSection } from '@/components/sections/PricingSection';
import { TestimonialCarousel } from '@/components/sections/TestimonialCarousel';
import { ConciergeCTA } from '@/components/sections/ConciergeCTA';
import { DEFAULT_SERVICES, DEFAULT_TESTIMONIALS } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ManifestoSection />
      <ServicesSection services={DEFAULT_SERVICES} />
      <AtelierParallax />
      <ProcessTimeline />
      <MetricsStrip />
      <PricingSection />
      <TestimonialCarousel testimonials={DEFAULT_TESTIMONIALS} />
      <ConciergeCTA />
    </>
  );
}
