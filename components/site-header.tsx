'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PROFILE } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const menuOpen = openForPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenForPath(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-colors duration-300',
        scrolled
          ? 'bg-[#060607]/88 backdrop-blur-md border-b border-[#D4B27A]/16'
          : 'bg-[#060607]/70 backdrop-blur-sm border-b border-white/[0.06]'
      )}
    >
      <div className="mx-auto flex h-16 md:h-20 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          href="/"
          className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] text-[#F5F3EE] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#060607]"
        >
          {PROFILE.brandName.slice(0, -1)}
          <span className="text-[#D4B27A]">.</span>
        </Link>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === '/'
                ? pathname === '/'
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'relative py-1 text-sm font-medium transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]',
                  isActive
                    ? 'text-[#E6CCA0]'
                    : 'text-[#A19E97] hover:text-[#F5F3EE]'
                )}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="active-nav-underline"
                    className="absolute inset-x-0 -bottom-0.5 h-px bg-[#D4B27A]"
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action / mobile toggle */}
        <div className="flex items-center shrink-0">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-1.5 border border-[#D4B27A]/45 px-4 py-2 text-xs font-medium tracking-[0.06em] text-[#E6CCA0] hover:bg-[#D4B27A] hover:text-[#060607] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-11 w-11 items-center justify-center text-[#F5F3EE] hover:text-[#E6CCA0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B27A]"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-[#D4B27A]/16 bg-[#0A0A0D]/98 backdrop-blur-lg px-5 pb-6 pt-4"
          >
            <ul className="flex flex-col divide-y divide-white/[0.06]">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setOpenForPath(null)}
                      className={cn(
                        'flex min-h-[48px] items-center justify-between py-3 font-serif text-2xl transition-colors',
                        isActive ? 'text-[#E6CCA0]' : 'text-[#F5F3EE]/85'
                      )}
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#D4B27A]/70"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-col gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="text-sm text-[#A19E97] hover:text-[#E6CCA0] transition-colors"
              >
                {PROFILE.email}
              </a>
              <p className="text-xs text-[#706D67]">
                {PROFILE.location} · {PROFILE.studioName}
              </p>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
