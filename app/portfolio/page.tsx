import type { Metadata } from 'next';
import { HeroTextReveal, PageFrame } from '@/components/editorial-motion';
import { PortfolioClient } from '@/components/portfolio-client';

export const metadata: Metadata = {
  title: 'Portfolio & Certificates',
  description:
    'Explore Atharva Nare’s deployed websites, Product Hunt affiliate curation, Atharva AI Studio channels, and verified Youth Leadership for Climate Action certificates.',
};

export default function PortfolioPage() {
  return (
    <PageFrame>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 pb-24">
        <header className="max-w-3xl space-y-4 mb-10">
          <HeroTextReveal>
            <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
              Portfolio &amp; Credentials
            </p>
          </HeroTextReveal>
          <HeroTextReveal delay={0.06}>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.04] text-[#F5F3EE]">
              Selected Works &amp;{' '}
              <span className="italic font-normal text-[#E6CCA0]">
                Achievements.
              </span>
            </h1>
          </HeroTextReveal>
          <HeroTextReveal delay={0.12}>
            <p className="max-w-[60ch] text-[15px] sm:text-base leading-[1.75] text-[#A19E97]">
              A curated archive of live websites, digital marketing experiments,
              AI studio channels, and official certificates—using verified
              screenshots and downloadable source PDFs.
            </p>
          </HeroTextReveal>
        </header>

        <PortfolioClient />
      </section>
    </PageFrame>
  );
}
