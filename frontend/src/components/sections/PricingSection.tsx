'use client';

import Link from 'next/link';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { SectionBackground } from '@/components/backgrounds';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { MagneticButton } from '@/components/motion/MagneticButton';

interface PricingTier {
  id: string;
  code: string;
  name: string;
  priceLabel: string;
  unit: string;
  turnaround: string;
  summary: string;
  features: string[];
  featured?: boolean;
  ctaHref: string;
  ctaLabel: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'signature',
    code: 'Tier 01 · Standard',
    name: 'Signature Atelier',
    priceLabel: '$34',
    unit: 'starting per 12 lb bag',
    turnaround: '24–48h Turnaround',
    summary:
      'Everyday botanical wash, fold, and precision shirt pressing calibrated to neutral pH 7.0 soft water.',
    features: [
      'Reverse-osmosis purified cold wash',
      'Museum-grade symmetry folding or cedar hangers',
      'Zero-plastic breathable cotton presentation',
      'Real-time RFID garment telemetry',
    ],
    ctaHref: '/book',
    ctaLabel: 'Book Signature',
  },
  {
    id: 'express',
    code: 'Tier 02 · Priority',
    name: 'Express 12h Concierge',
    priceLabel: '+$18',
    unit: 'priority upgrade per order',
    turnaround: '12h Overnight Return',
    summary:
      'Dedicated same-evening valet collection and first-light hand steam finishing for time-critical wardrobes.',
    features: [
      'Guaranteed 12-hour doorstep turnaround',
      'Priority morning & late-evening arrival windows',
      'Daylight seam, collar & button inspection',
      'Complimentary botanical collar & cuff spot care',
    ],
    featured: true,
    ctaHref: '/book',
    ctaLabel: 'Reserve Express',
  },
  {
    id: 'weekly',
    code: 'Tier 03 · Residence',
    name: 'Weekly Residence',
    priceLabel: '-$5',
    unit: 'ritual credit per collection',
    turnaround: 'Standing Weekly Slot',
    summary:
      'Effortless recurring wardrobe stewardship with a reserved weekly pickup window and private valet pairing.',
    features: [
      'Automatic $5 credit on every collection',
      'Dedicated Washify canvas garment totes',
      'Seasonal cashmere & silk storage rotation',
      'Flexible pause or reschedule anytime',
    ],
    ctaHref: '/services',
    ctaLabel: 'Build Custom Estimate',
  },
];

export function PricingSection() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden border-t border-[#0A1633]/10 bg-[#F4F8FF] py-24 sm:py-32"
    >
      {/* Soft blue gradient movement background */}
      <SectionBackground preset="pricing" tone="light" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <ScrollReveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2563EB]">
              05 / Transparent Pricing
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-tight text-[#0A1633] sm:text-5xl">
              Effortless plans, <span className="italic text-[#2563EB]">calibrated to your week.</span>
            </h2>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-[#0A1633]/18 bg-[#FFFFFF]/90 px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#0A1633] backdrop-blur-md transition-all hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-[#FFFFFF]"
            >
              <span>Open Interactive Estimator</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3">
          {PRICING_TIERS.map((tier, idx) => (
            <ScrollReveal key={tier.id} delay={idx * 0.08}>
              <div
                className={`relative flex h-full flex-col justify-between rounded-3xl p-8 transition-all duration-500 ${
                  tier.featured
                    ? 'border border-[#60A5FA]/45 bg-[#060E21] text-[#FFFFFF] shadow-[0_28px_70px_rgba(6,14,33,0.22)]'
                    : 'border border-[#0A1633]/10 bg-[#FFFFFF]/92 text-[#0A1633] backdrop-blur-md shadow-[0_18px_50px_rgba(37,99,235,0.07)] hover:border-[#2563EB]/35'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] ${
                        tier.featured ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                      }`}
                    >
                      {tier.code}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        tier.featured
                          ? 'bg-[#2563EB]/25 text-[#93C5FD] border border-[#60A5FA]/30'
                          : 'bg-[#EFF6FF] text-[#1D4ED8]'
                      }`}
                    >
                      {tier.featured && <Sparkles className="h-3 w-3" />}
                      {tier.turnaround}
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif text-3xl font-normal">{tier.name}</h3>

                  <div className="mt-4 flex items-baseline gap-2.5">
                    <span className="font-serif text-5xl font-light tracking-tight">
                      {tier.priceLabel}
                    </span>
                    <span
                      className={`font-mono text-xs ${
                        tier.featured ? 'text-[#93C5FD]/80' : 'text-[#4B5B76]'
                      }`}
                    >
                      {tier.unit}
                    </span>
                  </div>

                  <p
                    className={`mt-4 text-sm leading-relaxed ${
                      tier.featured ? 'text-[#FFFFFF]/78' : 'text-[#4B5B76]'
                    }`}
                  >
                    {tier.summary}
                  </p>

                  <ul
                    className={`mt-6 space-y-3 border-t pt-6 text-sm ${
                      tier.featured ? 'border-white/12' : 'border-[#0A1633]/10'
                    }`}
                  >
                    {tier.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            tier.featured ? 'text-[#60A5FA]' : 'text-[#2563EB]'
                          }`}
                        />
                        <span className={tier.featured ? 'text-[#FFFFFF]/88' : 'text-[#0A1633]/85'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <MagneticButton
                    href={tier.ctaHref}
                    variant={tier.featured ? 'electric' : 'dark'}
                    fullWidth
                  >
                    <span>{tier.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
