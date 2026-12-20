import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PROFILE } from '@/lib/portfolio-data';

export function SiteFooter() {
  return (
    <footer className="border-t border-[#D4B27A]/16 bg-[#060607] text-[#A19E97]">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14 md:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5 space-y-4">
            <Link
              href="/"
              className="inline-block font-serif text-2xl font-semibold tracking-[0.14em] text-[#F5F3EE]"
            >
              {PROFILE.brandName.slice(0, -1)}
              <span className="text-[#D4B27A]">.</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#A19E97]">
              B.Com student and creative digital enthusiast from{' '}
              {PROFILE.location}, exploring website development, AI video
              creation, and digital marketing through practical projects.
            </p>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 text-sm text-[#E6CCA0] hover:text-[#F5F3EE] transition-colors"
            >
              {PROFILE.email}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-medium tracking-[0.12em] text-[#F5F3EE]">
              Pages
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#E6CCA0] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#E6CCA0] transition-colors"
                >
                  About Me
                </Link>
              </li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-[#E6CCA0] transition-colors"
                >
                  Portfolio &amp; Certificates
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#E6CCA0] transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h2 className="text-xs font-medium tracking-[0.12em] text-[#F5F3EE]">
              Personal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.personalSocials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E6CCA0] transition-colors"
                >
                  Instagram ({PROFILE.personalSocials.instagram.handle})
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.personalSocials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#E6CCA0] transition-colors"
                >
                  Facebook
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.resumePdf}
                  download="Atharva-Nare-Resume.pdf"
                  className="inline-flex items-center gap-1 hover:text-[#E6CCA0] transition-colors"
                >
                  Resume PDF
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="text-xs font-medium tracking-[0.12em] text-[#F5F3EE]">
              {PROFILE.studioName}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={PROFILE.studioSocials.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6CCA0] transition-colors"
                >
                  YouTube ({PROFILE.studioSocials.youtube.handle})
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.studioSocials.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6CCA0] transition-colors"
                >
                  Instagram ({PROFILE.studioSocials.instagram.handle})
                </a>
              </li>
              <li>
                <a
                  href={PROFILE.studioSocials.facebook.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E6CCA0] transition-colors"
                >
                  Facebook Page
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.07] flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-[#706D67]">
          <p>© {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <p>Maharashtra, India · Personal portfolio &amp; {PROFILE.studioName}</p>
        </div>
      </div>
    </footer>
  );
}
