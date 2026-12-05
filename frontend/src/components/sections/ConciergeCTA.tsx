'use client';

import { ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionBackground } from '@/components/backgrounds';

export function ConciergeCTA() {
  return (
    <section className="relative overflow-hidden bg-[#F4F8FF] py-24 sm:py-32 border-t border-[#0A1633]/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden grid grid-cols-1 items-center gap-12 rounded-3xl bg-[#060E21] p-8 text-[#FFFFFF] sm:p-12 lg:grid-cols-12 lg:p-16 shadow-[0_28px_80px_rgba(6,14,33,0.22)]">
          <SectionBackground preset="pricing" tone="dark" />
          <div className="relative z-10 lg:col-span-6 space-y-6">
            <ScrollReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
                06 / Effortless First Pickup
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light leading-[1.08] sm:text-5xl">
                Reclaim your Sunday. <span className="italic text-[#93C5FD]">We’ll take it from here.</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#FFFFFF]/75 sm:text-base">
                Reserve a 15-minute doorstep pickup window in under a minute. Receive your bespoke
                canvas Washify tote on arrival.
              </p>
            </ScrollReveal>

            <div className="pt-2 flex flex-wrap gap-4">
              <MagneticButton href="/book" variant="electric">
                <span>Book Pickup Now</span>
                <ArrowRight className="h-4 w-4" />
              </MagneticButton>
              <MagneticButton href="/track" variant="glass">
                <span>Track Existing Order</span>
              </MagneticButton>
            </div>
          </div>

          <div className="relative z-10 lg:col-span-6">
            <ParallaxImage
              src="/images/delivery-box.jpg"
              alt="Matte pure white Washify garment delivery box tied with deep navy ribbon"
              aspectClassName="aspect-[16/11]"
              className="rounded-2xl border border-[#60A5FA]/20"
              intensity={8}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
