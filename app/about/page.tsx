import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Download } from 'lucide-react';
import {
  PROFILE,
  LEARNING_TIMELINE,
  FUTURE_GOALS,
} from '@/lib/portfolio-data';
import {
  HeroTextReveal,
  Reveal,
  GoldRule,
  PageFrame,
} from '@/components/editorial-motion';
import { AboutSkills } from '@/components/about-skills';

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'Learn about Atharva Nare — a 20-year-old B.Com student from Maharashtra, India exploring website development, AI video creation, digital marketing, and affiliate marketing.',
};

export default function AboutPage() {
  const details = [
    { label: 'Name', value: PROFILE.fullName },
    { label: 'Age', value: String(PROFILE.age) },
    { label: 'Education', value: 'Third Year B.Com (T.Y. B.Com)' },
    { label: 'Location', value: PROFILE.cityRegion },
    { label: 'Languages', value: PROFILE.languages.join(' · ') },
    { label: 'Strengths', value: PROFILE.strengths.join(' · ') },
    { label: 'Soft Skills', value: PROFILE.softSkills.join(' · ') },
    { label: 'Hobbies', value: PROFILE.hobbies.join(' · ') },
  ];

  return (
    <PageFrame>
      {/* Hero / Story Split */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 sm:pt-14 pb-20 border-b border-white/[0.06]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7 space-y-6">
            <HeroTextReveal>
              <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
                About Atharva
              </p>
            </HeroTextReveal>
            <HeroTextReveal delay={0.06}>
              <h1 className="font-serif text-[clamp(2.5rem,5vw,4.25rem)] font-medium leading-[1.05] text-[#F5F3EE]">
                Behind The{' '}
                <span className="italic font-normal text-[#E6CCA0]">
                  Creativity.
                </span>
              </h1>
            </HeroTextReveal>
            <HeroTextReveal delay={0.12}>
              <div className="space-y-5 max-w-[60ch] text-[15px] sm:text-base leading-[1.78] text-[#A19E97]">
                {PROFILE.aboutParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <p>
                  Alongside my commerce studies, I enjoy testing AI tools,
                  refining prompt engineering workflows, and building toward AI
                  agent development—keeping my focus on real output and steady
                  improvement.
                </p>
              </div>
            </HeroTextReveal>

            <HeroTextReveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={PROFILE.resumePdf}
                  download="Atharva-Nare-Resume.pdf"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#E6CCA0] px-6 py-2.5 text-sm font-medium text-[#060607] hover:bg-[#F1DFB6] transition-colors whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume (PDF)
                </a>
                <Link
                  href="/portfolio"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/[0.16] px-6 py-2.5 text-sm font-medium text-[#F5F3EE] hover:border-[#D4B27A]/60 hover:text-[#E6CCA0] transition-colors whitespace-nowrap shrink-0"
                >
                  View Portfolio
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </HeroTextReveal>

            {/* Personal Details Ledger */}
            <Reveal delay={0.1} className="pt-8">
              <dl className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {details.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-1 gap-1 py-3.5 sm:grid-cols-12 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs tracking-[0.06em] text-[#706D67]">
                      {item.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm text-[#F5F3EE]">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          {/* Authentic Outdoor Photograph */}
          <div className="lg:col-span-5">
            <HeroTextReveal delay={0.12}>
              <div className="space-y-4">
                <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#D4B27A]/22 bg-[#0D0D10]">
                  <Image
                    src={PROFILE.outdoorImage}
                    alt="Atharva Nare outdoors in Maharashtra"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    referrerPolicy="no-referrer"
                    className="object-cover object-[50%_18%]"
                  />
                </div>
                <p className="text-xs leading-relaxed text-[#706D67]">
                  Atharva Nare · {PROFILE.location}
                </p>
              </div>
            </HeroTextReveal>
          </div>
        </div>
      </section>

      {/* Interactive Skills Section */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-b border-white/[0.06]">
        <Reveal className="space-y-3 mb-10">
          <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
            Areas of Practice
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F5F3EE]">
            Skills &amp; active learning.
          </h2>
          <p className="max-w-[58ch] text-sm leading-relaxed text-[#A19E97]">
            Select any discipline below to see what I am currently practicing—described honestly without invented mastery claims.
          </p>
        </Reveal>

        <AboutSkills />
      </section>

      {/* Education & Learning Timeline */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24 border-b border-white/[0.06]">
        <Reveal className="space-y-3">
          <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
            Education &amp; Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F5F3EE]">
            Learning timeline.
          </h2>
        </Reveal>

        <GoldRule className="mt-8 mb-10" />

        <ol className="divide-y divide-white/[0.08]">
          {LEARNING_TIMELINE.map((entry, idx) => (
            <Reveal key={`${entry.period}-${entry.title}`} delay={idx * 0.05}>
              <li className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <p className="font-mono text-xs tabular-nums tracking-[0.06em] text-[#D4B27A]">
                    {entry.period}
                  </p>
                </div>
                <div className="md:col-span-9 space-y-2">
                  <h3 className="font-serif text-2xl text-[#F5F3EE]">
                    {entry.title}
                  </h3>
                  {entry.institution && (
                    <p className="text-xs text-[#A19E97]">{entry.institution}</p>
                  )}
                  <p className="max-w-[62ch] text-sm leading-relaxed text-[#A19E97]">
                    {entry.detail}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Future Goals */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <Reveal className="space-y-3 mb-12">
          <p className="text-xs tracking-[0.14em] text-[#D4B27A]">
            Looking Ahead
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl font-medium text-[#F5F3EE]">
            Future goals.
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {FUTURE_GOALS.map((goal, idx) => (
            <Reveal
              key={goal.index}
              delay={idx * 0.06}
              className="border-t border-[#D4B27A]/25 pt-6 space-y-3"
            >
              <p className="font-mono text-xs tabular-nums text-[#D4B27A]">
                {goal.index}.
              </p>
              <h3 className="font-serif text-2xl sm:text-3xl text-[#F5F3EE]">
                {goal.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#A19E97]">
                {goal.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </PageFrame>
  );
}
