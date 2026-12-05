'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { SectionBackground } from '@/components/backgrounds';

export function ManifestoSection() {
  return (
    <section className="relative overflow-hidden bg-[#FFFFFF] py-24 sm:py-32">
      <SectionBackground preset="manifesto" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6 space-y-8">
            <ScrollReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2563EB]">
                01 / Philosophy
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] tracking-tight text-[#0A1633] sm:text-5xl">
                Garment care elevated to{' '}
                <span className="italic font-normal text-[#2563EB]">quiet ritual.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-base leading-relaxed text-[#4B5B76] sm:text-lg">
                Conventional laundromats and rush dry cleaners age fine fibers prematurely through
                harsh solvents, hard municipal water, and high-heat tumbling.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#4B5B76]">
                Washify replaces noise with precision: reverse-osmosis mineral-balanced baths,
                alpine botanical formulations, and hand-tensioned steam finishing—collected and
                returned on your schedule.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.18}>
              <div className="grid grid-cols-2 gap-6 border-t border-[#0A1633]/10 pt-8">
                <div>
                  <p className="font-serif text-2xl text-[#0A1633]">100% Botanical</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5B76]">
                    Biodegradable cleansers free of optical brighteners and synthetic musk.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-[#0A1633]">Fiber-Indexed</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4B5B76]">
                    Dedicated protocols for combed cotton, merino, raw silk, and cashmere.
                  </p>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href="/process"
                  className="group inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#0A1633] hover:text-[#2563EB] transition-colors"
                >
                  <span>Discover The Washify Standard</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <ParallaxImage
                src="/images/atelier-linen.jpg"
                alt="Freshly steamed pure white Egyptian cotton shirts inside the Washify atelier"
                aspectClassName="aspect-[4/5]"
                className="rounded-2xl shadow-[0_24px_70px_rgba(6,14,33,0.1)]"
                intensity={10}
              />
              {/* Gentle daylight steam shimmer across freshly pressed cotton shirts */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl"
              >
                <span className="animate-shimmer-sweep absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
              </div>
              <div className="glass-panel absolute -bottom-6 left-4 right-4 sm:left-8 sm:right-auto sm:max-w-xs rounded-2xl p-5 shadow-lg">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2563EB]">
                  Atelier Standard
                </p>
                <p className="mt-1.5 font-serif text-xl text-[#0A1633]">
                  “Every stitch is inspected under daylight before it ever leaves our care.”
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
