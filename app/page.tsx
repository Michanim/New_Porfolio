import type { Metadata } from 'next';
import { HeroSection } from '@/components/sections/HeroSection';
import { HighlightsSection } from '@/components/sections/HighlightsSection';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { ServicesPreview } from '@/components/sections/ServicesPreview';
import { CTASection } from '@/components/sections/CTASection';
import { siteConfig } from '@/lib/config';

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.title}`,
  description: siteConfig.tagline,
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsSection />
      <FeaturedProjects />
      <ServicesPreview />
      <CTASection />
    </>
  );
}
