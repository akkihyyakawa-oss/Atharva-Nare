import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';
import { HeroTextReveal, Reveal, PageFrame } from '@/components/editorial-motion';
import { ContactForm } from '@/components/contact-form';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Atharva Nare for website ideas, digital collaborations, or opportunities. Personal social links and Atharva AI Studio channels listed separately.',
};

export default function ContactPage() {
  return (
    <PageFrame>
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 pb-24">
        <header className="max-w-3xl space-y-4 mb-10">
          <HeroTextReveal>
            <p className="text-xs tracking-[0.14em] text-[#D4B27A]">Contact</p>
          </HeroTextReveal>
          <HeroTextReveal delay={0.06}>
            <h1 className="font-serif text-[clamp(2.5rem,5vw,4.35rem)] font-medium leading-[1.04] text-[#F5F3EE]">
              Let&apos;s Create Something{' '}
              <span className="italic font-normal text-[#E6CCA0]">
                Meaningful.
              </span>
            </h1>
          </HeroTextReveal>
          <HeroTextReveal delay={0.12}>
            <p className="max-w-[58ch] text-[15px] sm:text-base leading-[1.75] text-[#A19E97]">
              Have an idea, project or opportunity? I&apos;d love to connect and
              explore how we can turn ideas into something valuable.
            </p>
          </HeroTextReveal>
        </header>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Direct Contact & Separate Social Sections */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div className="space-y-4 border-b border-white/[0.08] pb-8">
              <p className="text-xs tracking-[0.12em] text-[#D4B27A]">
                Direct Contact
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center gap-3 font-serif text-2xl sm:text-3xl text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors break-all"
              >
                <Mail className="h-5 w-5 shrink-0 text-[#D4B27A]" aria-hidden="true" />
                <span>{PROFILE.email}</span>
              </a>
              <p className="flex items-center gap-2.5 text-sm text-[#A19E97]">
                <MapPin className="h-4 w-4 shrink-0 text-[#9C7E4A]" aria-hidden="true" />
                <span>{PROFILE.cityRegion}</span>
              </p>
            </div>

            {/* Personal Social Accounts */}
            <div className="space-y-4">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#D4B27A]">
                  Personal Social Accounts
                </p>
                <p className="mt-1 text-xs text-[#706D67]">
                  Connect directly with Atharva personally.
                </p>
              </div>
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <a
                  href={PROFILE.personalSocials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 py-3 text-sm text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors"
                >
                  <span>
                    Instagram{' '}
                    <span className="text-[#706D67]">
                      ({PROFILE.personalSocials.instagram.handle})
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4B27A]" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.personalSocials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 py-3 text-sm text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors"
                >
                  <span>Facebook (Personal Profile)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4B27A]" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Professional Brand Channels */}
            <div className="space-y-4">
              <div>
                <p className="text-xs tracking-[0.12em] text-[#D4B27A]">
                  {PROFILE.studioName} Channels
                </p>
                <p className="mt-1 text-xs text-[#706D67]">
                  Dedicated creative brand accounts for AI content &amp; video.
                </p>
              </div>
              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <a
                  href={PROFILE.studioSocials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 py-3 text-sm text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors"
                >
                  <span>
                    YouTube{' '}
                    <span className="text-[#706D67]">
                      ({PROFILE.studioSocials.youtube.handle})
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4B27A]" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.studioSocials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 py-3 text-sm text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors"
                >
                  <span>
                    Instagram{' '}
                    <span className="text-[#706D67]">
                      ({PROFILE.studioSocials.instagram.handle})
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4B27A]" aria-hidden="true" />
                </a>
                <a
                  href={PROFILE.studioSocials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-[54px] items-center justify-between gap-4 py-3 text-sm text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors"
                >
                  <span>Facebook (Studio Page)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#D4B27A]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right: Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </PageFrame>
  );
}
