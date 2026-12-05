import type { Metadata } from 'next';
import '@fontsource/cormorant-garamond/300.css';
import '@fontsource/cormorant-garamond/400.css';
import '@fontsource/cormorant-garamond/400-italic.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource/cormorant-garamond/600.css';
import '@fontsource/plus-jakarta-sans/300.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import './globals.css';
import { GlassNavbar } from '@/components/layout/GlassNavbar';
import { LuxuryFooter } from '@/components/layout/LuxuryFooter';
import { MotionProvider } from '@/components/motion/MotionProvider';

export const metadata: Metadata = {
  title: 'WASHIFY — Luxury Garment & Laundry Atelier',
  description:
    'Professional laundry care, effortless pickup, and doorstep delivery. Botanical pH-neutral cleansing, bespoke dry cleaning, and cashmere restoration.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="antialiased">
      <body className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#0A1633]">
        <MotionProvider>
          <GlassNavbar />
          <main className="flex-1">{children}</main>
          <LuxuryFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
