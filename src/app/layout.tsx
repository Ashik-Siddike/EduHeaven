import type { Metadata } from 'next';
import '@/styles/globals.css';
import { CartProvider } from '@/context/CartContext';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieConsent } from '@/components/layout/CookieConsent';
import { MainContentWrapper } from '@/components/layout/MainContentWrapper';

export const metadata: Metadata = {
  title: 'EduHeaven London Academy | UK Regulated Executive LMS & Tech Diplomas',
  description:
    'London premier accredited digital academy. Master cloud architecture, cyber threat defense, and FinTech with Level 7 postgraduate diplomas and verifiable cryptographic credentials.',
  keywords: [
    'EduHeaven',
    'London Academy',
    'LMS',
    'Ofqual',
    'AWS',
    'Azure',
    'Cloud Architect',
    'Cyber Security',
    'FinTech',
    'Level 7 Diploma',
  ],
  icons: {
    icon: '/assets/logo_crest.png',
    apple: '/assets/logo_crest.png',
  },
  openGraph: {
    title: 'EduHeaven London Academy | UK Regulated LMS Platform',
    description:
      'Executive digital education and accredited postgraduate diplomas delivered directly from Canary Wharf, London.',
    url: 'https://eduheaven.ac.uk',
    siteName: 'EduHeaven London Academy',
    locale: 'en_GB',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=Instrument+Serif:ital@1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body className="bg-white text-[#090d16] font-body selection:bg-[#0072bc]/15 selection:text-[#0072bc] antialiased">
        {/* Skip to Content for WCAG 2.2 AA Accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:px-4 focus:py-2 focus:rounded-full focus:bg-[#0072bc] focus:text-white focus:font-bold focus:shadow-xl"
        >
          Skip to main content
        </a>

        <CartProvider>
          <div className="flex flex-col min-h-screen bg-white text-[#090d16]">
            <Header />
            <MainContentWrapper>{children}</MainContentWrapper>
            <Footer />
            <CookieConsent />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
