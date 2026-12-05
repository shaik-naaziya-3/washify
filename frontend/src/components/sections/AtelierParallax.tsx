'use client';

import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SectionBackground } from '@/components/backgrounds';
import { IroningSteamAnimation, WashingDrumAnimation } from '@/components/laundry';

export function AtelierParallax() {
  return (
    <section className="relative overflow-hidden bg-[#060E21] py-24 sm:py-32 text-[#FFFFFF]">
      <SectionBackground preset="services" tone="dark" />
      <WashingDrumAnimation
        tone="dark"
        variant="background"
        className="absolute -right-24 -top-16 opacity-35"
      />
      <IroningSteamAnimation tone="dark" variant="background" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-7">
            <ScrollReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
                03 / The Atelier Craft
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] sm:text-5xl">
                Soft water, zero harshness,{' '}
                <span className="italic text-[#93C5FD]">restored silhouette.</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <p className="text-base leading-relaxed text-[#FFFFFF]/75">
                From double-faced cashmere coats to high-twist merino suiting, every garment enters
                a temperature-calibrated environment. No perc solvents. No abrasive agitation. Just
                patient restoration.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.18}>
              <div className="space-y-4 border-t border-white/15 pt-6 text-sm text-[#FFFFFF]/85">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-[#93C5FD]/75">Water Purification</span>
                  <span className="font-mono text-right">3-Stage Reverse Osmosis</span>
                </div>
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-3">
                  <span className="text-[#93C5FD]/75">Sanitization</span>
                  <span className="font-mono text-right">Cold Dissolved Ozone</span>
                </div>
                <div className="flex items-start justify-between gap-4 pb-1">
                  <span className="text-[#93C5FD]/75">Finishing</span>
                  <span className="font-mono text-right">Anatomical Tension Steam</span>
                </div>
              </div>

              <div className="pt-8">
                <MagneticButton href="/book" variant="electric">
                  Schedule Your Pickup
                </MagneticButton>
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            <div className="sm:col-span-7 relative">
              <ParallaxImage
                src="/images/steam-finish.jpg"
                alt="Delicate white steam finishing a tailored wool coat sleeve"
                aspectClassName="aspect-[3/4]"
                className="rounded-2xl border border-[#60A5FA]/20"
                intensity={14}
              />
              <div className="pointer-events-none absolute top-4 left-4 rounded-2xl border border-white/15 bg-[#060E21]/65 p-2 backdrop-blur-md">
                <IroningSteamAnimation tone="dark" variant="emblem" className="h-20 w-24" />
              </div>
            </div>
            <div className="sm:col-span-5 sm:mt-16 relative">
              <ParallaxImage
                src="/images/cand-drum.jpg"
                alt="Precision stainless steel honeycomb wash drum inside the Washify atelier"
                aspectClassName="aspect-[4/5]"
                className="rounded-2xl border border-[#60A5FA]/20"
                intensity={-10}
              />
              <div className="pointer-events-none absolute bottom-4 right-4 rounded-full border border-[#60A5FA]/25 bg-[#060E21]/70 p-2 backdrop-blur-md">
                <WashingDrumAnimation tone="dark" variant="emblem" className="h-20 w-20" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
