import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SectionBackground } from '@/components/backgrounds';
import { HangingShirtsSway } from '@/components/laundry';

export function LuxuryFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#060E21] text-[#FFFFFF] border-t border-white/10">
      <SectionBackground preset="footer" tone="dark" />
      <HangingShirtsSway tone="dark" variant="background" className="opacity-20" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#60A5FA]/45 bg-[#2563EB]/20 text-xs tracking-widest">
                W
              </span>
              <span className="font-serif text-2xl tracking-[0.22em] uppercase">Washify</span>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#FFFFFF]/70">
              Architectural garment preservation, mineral-soft botanical cleansing, and silent
              doorstep logistics for wardrobes that deserve enduring care.
            </p>
            <div className="pt-2">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#60A5FA] hover:text-white transition-colors"
              >
                Schedule Concierge Pickup
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-10 text-sm">
            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF]/45">Atelier</p>
              <ul className="space-y-3 text-[#FFFFFF]/75">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Overview
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Care Menu
                  </Link>
                </li>
                <li>
                  <Link href="/process" className="hover:text-white transition-colors">
                    The Standard
                  </Link>
                </li>
                <li>
                  <Link href="/track" className="hover:text-white transition-colors">
                    Track Order
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF]/45">Specialties</p>
              <ul className="space-y-3 text-[#FFFFFF]/75">
                <li>
                  <Link href="/services?category=Wash+and+Fold" className="hover:text-white transition-colors">
                    Wash and Fold
                  </Link>
                </li>
                <li>
                  <Link href="/services?category=Wash+and+Iron" className="hover:text-white transition-colors">
                    Wash and Iron
                  </Link>
                </li>
                <li>
                  <Link href="/services?category=Iron+Only" className="hover:text-white transition-colors">
                    Iron Only
                  </Link>
                </li>
                <li>
                  <Link href="/services?category=Dry+Cleaning" className="hover:text-white transition-colors">
                    Dry Cleaning
                  </Link>
                </li>
                <li>
                  <Link href="/services?category=Shoe+Cleaning" className="hover:text-white transition-colors">
                    Shoe Cleaning
                  </Link>
                </li>
                <li>
                  <Link href="/services?category=Special+Fabric+Care" className="hover:text-white transition-colors">
                    Special Fabric Care
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-4 col-span-2 sm:col-span-1">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF]/45">Concierge</p>
              <ul className="space-y-3 text-[#FFFFFF]/75 font-mono text-xs">
                <li>07:00 — 22:00 Daily</li>
                <li>New York · SF · London</li>
                <li>concierge@washify.atelier</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#FFFFFF]/45">
          <p>&copy; 2026 WASHIFY Atelier Inc. Crafted for effortless living.</p>
          <p className="font-mono tracking-wider text-[#60A5FA]/80">100% ZERO-PLASTIC GARMENT RETURN</p>
        </div>
      </div>
    </footer>
  );
}
