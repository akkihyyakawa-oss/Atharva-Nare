import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/lib/portfolio-data';
import {
  HeroTextReveal,
  Reveal,
  GoldRule,
  PageFrame,
} from '@/components/editorial-motion';

export default function HomePage() {
  const featuredWebsites = PROJECTS.filter(
    (project) => project.category === 'Website Development'
  );
  const productHunt = PROJECTS.find(
    (project) => project.id === 'product-hunt-affiliate'
  );

  return (
    <PageFrame>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06]">
        {/* Very subtle radial warmth behind portrait only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(212,178,122,0.08)_0%,rgba(6,6,7,0)_70%)]"
        />

        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Typographic Hierarchy */}
            <div className="lg:col-span-7 space-y-7 order-2 lg:order-1">
              <HeroTextReveal delay={0.02}>
                <p className="text-xs sm:text-[13px] tracking-[0.14em] text-[#D4B27A]">
                  {PROFILE.fullName} · {PROFILE.location}
                </p>
              </HeroTextReveal>

              <HeroTextReveal delay={0.08}>
                <h1 className="font-serif text-[clamp(2.6rem,5.4vw,4.75rem)] font-medium leading-[1.03] tracking-[-0.02em] text-[#F5F3EE]">
                  Turning Ideas Into{' '}
                  <span className="italic font-normal gold-text-shimmer">
                    Digital Experiences.
                  </span>
                </h1>
              </HeroTextReveal>

              <HeroTextReveal delay={0.14}>
                <p className="text-sm sm:text-base font-medium tracking-[0.02em] text-[#E6CCA0]/90">
                  {PROFILE.subheadline}
                </p>
              </HeroTextReveal>

              <HeroTextReveal delay={0.2}>
                <p className="max-w-[60ch] text-[15px] sm:text-base leading-[1.75] text-[#A19E97]">
                  {PROFILE.heroIntro}
                </p>
              </HeroTextReveal>

              <HeroTextReveal delay={0.26}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/portfolio"
                    className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#E6CCA0] px-7 py-3 text-sm font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060607]"
                  >
                    Explore My Work
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex min-h-[48px] items-center gap-2 border border-[#D4B27A]/35 px-7 py-3 text-sm font-medium text-[#F5F3EE] hover:border-[#D4B27A] hover:text-[#E6CCA0] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
                  >
                    Contact Me
                  </Link>
                </div>
              </HeroTextReveal>
            </div>

            {/* Right Authentic Portrait */}
            <div className="lg:col-span-5 flex flex-col items-center lg:items-end order-1 lg:order-2">
              <HeroTextReveal delay={0.12} className="w-full max-w-[340px] sm:max-w-[370px]">
                <div className="relative mx-auto">
                  <div className="relative aspect-square w-full rounded-full border border-[#D4B27A]/28 p-3 bg-[#0B0B0E]">
                    <div className="relative h-full w-full overflow-hidden rounded-full border border-[#D4B27A]/45 bg-[#121216] shadow-[inset_0_0_28px_rgba(6,6,7,0.22)]">
                      <Image
                        src={PROFILE.portraitImage}
                        alt="Portrait of Atharva Nare in a white collared shirt"
                        fill
                        priority
                        sizes="(max-width: 640px) 320px, 370px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-top scale-[1.06] brightness-[0.94] contrast-[1.04]"
                      />
                    </div>
                  </div>

                  <div className="mt-6 text-center">
                    <p className="font-serif text-xl text-[#F5F3EE]">
                      {PROFILE.fullName}
                    </p>
                    <p className="mt-1 text-xs tracking-[0.08em] text-[#A19E97]">
                      {PROFILE.educationShort} · {PROFILE.studioName}
                    </p>
                  </div>
                </div>
              </HeroTextReveal>
            </div>
          </div>

          {/* Quiet Editorial Details Strip */}
          <div className="mt-14 pt-8 border-t border-white/[0.08] grid grid-cols-2 gap-6 md:grid-cols-4">
            <div>
              <p className="text-xs text-[#706D67]">Education</p>
              <p className="mt-1 text-sm font-medium text-[#F5F3EE]">
                Third Year B.Com
              </p>
            </div>
            <div>
              <p className="text-xs text-[#706D67]">Location</p>
              <p className="mt-1 text-sm font-medium text-[#F5F3EE]">
                {PROFILE.location}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#706D67]">Focus</p>
              <p className="mt-1 text-sm font-medium text-[#F5F3EE]">
                Web · AI Content · Marketing
              </p>
            </div>
            <div>
              <p className="text-xs text-[#706D67]">Creative Brand</p>
              <p className="mt-1 text-sm font-medium text-[#E6CCA0]">
                {PROFILE.studioName}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Projects Preview */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <Reveal>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-3">
              <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
                Selected Works
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium tracking-[-0.015em] text-[#F5F3EE]">
                Websites built &amp; deployed live.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E6CCA0] hover:text-[#F5F3EE] transition-colors whitespace-nowrap shrink-0"
            >
              View All Projects &amp; Certificates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <GoldRule className="mt-8 mb-12" />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Primary Featured Website */}
          {featuredWebsites[2] && (
            <Reveal className="lg:col-span-7 flex flex-col">
              <a
                href={featuredWebsites[2].url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D4B27A]/18 bg-[#0D0D10]">
                  <Image
                    src={featuredWebsites[2].image!}
                    alt={featuredWebsites[2].imageAlt!}
                    fill
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="mt-5 space-y-2.5">
                  <p className="text-xs text-[#A19E97]">
                    {featuredWebsites[2].category} · {featuredWebsites[2].year}
                  </p>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE] group-hover:text-[#E6CCA0] transition-colors">
                      {featuredWebsites[2].title}
                    </h3>
                    <ArrowUpRight
                      className="h-5 w-5 shrink-0 text-[#D4B27A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="max-w-[60ch] text-sm leading-relaxed text-[#A19E97]">
                    {featuredWebsites[2].shortDescription}
                  </p>
                </div>
              </a>
            </Reveal>
          )}

          {/* Stacked Secondary Live Websites */}
          <div className="lg:col-span-5 flex flex-col gap-10">
            {featuredWebsites.slice(0, 2).map((project, index) => (
              <Reveal key={project.id} delay={0.08 * (index + 1)}>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden border border-white/[0.1] bg-[#0D0D10]">
                    <Image
                      src={project.image!}
                      alt={project.imageAlt!}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-4 space-y-1.5">
                    <p className="text-xs text-[#A19E97]">
                      {project.category} · {project.year}
                    </p>
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-serif text-2xl text-[#F5F3EE] group-hover:text-[#E6CCA0] transition-colors">
                        {project.title}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[#D4B27A]"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-sm leading-relaxed text-[#A19E97]">
                      {project.shortDescription}
                    </p>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Product Hunt Highlight Strip */}
        {productHunt && (
          <Reveal delay={0.12} className="mt-14 pt-10 border-t border-white/[0.08]">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7 space-y-3">
                <p className="text-xs tracking-[0.12em] text-[#D4B27A]">
                  Product Discovery · Verified Screenshot
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE]">
                  {productHunt.title}
                </h3>
                <p className="max-w-[58ch] text-sm leading-relaxed text-[#A19E97]">
                  {productHunt.shortDescription}
                </p>
                <div className="pt-2">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E6CCA0] hover:text-[#F5F3EE] transition-colors"
                  >
                    Inspect in Portfolio
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-white/[0.1] bg-[#0D0D10]">
                  <Image
                    src={productHunt.image!}
                    alt={productHunt.imageAlt!}
                    fill
                    sizes="(max-width: 768px) 100vw, 38vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        )}
      </section>

      {/* Atharva AI Studio Band */}
      <section className="border-y border-[#D4B27A]/16 bg-[#0B0B0E]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
                Creative Brand Identity
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08] text-[#F5F3EE]">
                {PROFILE.studioName}
              </h2>
              <p className="max-w-[56ch] text-[15px] leading-[1.75] text-[#A19E97]">
                Separate from personal social accounts, {PROFILE.studioName} is
                Atharva&apos;s dedicated creative outlet for AI video creation,
                visual storytelling experiments, and digital content posts
                published consistently across YouTube, Instagram, and Facebook.
              </p>
              <p className="text-xs text-[#706D67]">
                Personal accounts are listed separately on the Contact page.
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="divide-y divide-[#D4B27A]/16 border-y border-[#D4B27A]/16">
                <a
                  href={PROFILE.studioSocials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 hover:pl-2 transition-all duration-200"
                >
                  <div>
                    <p className="text-xs text-[#A19E97]">YouTube · AI Video</p>
                    <p className="mt-1 font-serif text-2xl text-[#F5F3EE] group-hover:text-[#E6CCA0] transition-colors">
                      {PROFILE.studioSocials.youtube.handle}
                    </p>
                  </div>
                  <Play
                    className="h-5 w-5 shrink-0 text-[#D4B27A]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.studioSocials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 hover:pl-2 transition-all duration-200"
                >
                  <div>
                    <p className="text-xs text-[#A19E97]">
                      Instagram · AI Visual Posts
                    </p>
                    <p className="mt-1 font-serif text-2xl text-[#F5F3EE] group-hover:text-[#E6CCA0] transition-colors">
                      {PROFILE.studioSocials.instagram.handle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#D4B27A]"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PROFILE.studioSocials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 py-6 hover:pl-2 transition-all duration-200"
                >
                  <div>
                    <p className="text-xs text-[#A19E97]">
                      Facebook · Content Publishing
                    </p>
                    <p className="mt-1 font-serif text-2xl text-[#F5F3EE] group-hover:text-[#E6CCA0] transition-colors">
                      {PROFILE.studioSocials.facebook.handle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="h-5 w-5 shrink-0 text-[#D4B27A]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28 text-center">
        <Reveal className="mx-auto max-w-2xl space-y-6">
          <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
            Start a Conversation
          </p>
          <h2 className="font-serif text-4xl sm:text-6xl font-medium leading-[1.06] text-[#F5F3EE]">
            Let&apos;s Create Something{' '}
            <span className="italic font-normal text-[#E6CCA0]">
              Meaningful.
            </span>
          </h2>
          <p className="text-[15px] leading-relaxed text-[#A19E97]">
            Have a website idea, creative collaboration, or learning opportunity
            to discuss? Reach out directly by email or explore Atharva&apos;s
            background first.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#E6CCA0] px-8 py-3 text-sm font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors whitespace-nowrap shrink-0"
            >
              Contact Me
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/about"
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/[0.16] px-8 py-3 text-sm font-medium text-[#F5F3EE] hover:border-[#D4B27A]/60 hover:text-[#E6CCA0] transition-colors whitespace-nowrap shrink-0"
            >
              About Me
            </Link>
          </div>
        </Reveal>
      </section>
    </PageFrame>
  );
}
