import type { Metadata, Viewport } from 'next';
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { MotionProvider } from '@/components/motion-provider';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#060607',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: 'ATHARVA. — Creative Digital Enthusiast & AI Studio',
    template: '%s | ATHARVA.',
  },
  description:
    'Personal portfolio of Atharva Nare, a B.Com student and Creative Digital Enthusiast from Maharashtra, India exploring website development, AI video creation, digital marketing, and Atharva AI Studio.',
  keywords: [
    'Atharva Nare',
    'Atharva AI Studio',
    'Creative Digital Enthusiast',
    'Website Developer Maharashtra',
    'AI Content Creator',
    'Digital Marketing',
    'Affiliate Marketing',
  ],
  authors: [{ name: 'Atharva Nare' }],
  openGraph: {
    title: 'ATHARVA. — Turning Ideas Into Digital Experiences',
    description:
      'Creative Digital Enthusiast | AI Content Creator | Website Developer from Maharashtra, India.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'ATHARVA.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ATHARVA. — Creative Digital Enthusiast & AI Studio',
    description:
      'Turning ideas into digital experiences through websites, AI content, and digital marketing.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#060607] text-[#F5F3EE] min-h-screen flex flex-col selection:bg-[#D4B27A]/30 selection:text-[#F5F3EE]"
      >
        <MotionProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#E6CCA0] focus:text-[#060607] focus:text-sm focus:font-medium focus:rounded-md"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1 w-full">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
