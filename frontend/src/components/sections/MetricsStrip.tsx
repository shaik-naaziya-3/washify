'use client';

import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionBackground } from '@/components/backgrounds';

const METRICS = [
  { value: 'pH 7.0', label: 'Reverse-Osmosis Water', note: 'Zero harsh mineral residue' },
  { value: '24 hrs', label: 'Standard Doorstep Return', note: '12h Express Concierge available' },
  { value: '99.9%', label: 'Cold Ozone Sanitization', note: 'Preserves delicate protein fibers' },
  { value: '0 g', label: 'Single-Use Plastic', note: 'Breathable cotton & archival boxes' },
];

export function MetricsStrip() {
  return (
    <section className="relative overflow-hidden border-y border-[#0A1633]/10 bg-[#F4F8FF] py-16">
      <SectionBackground preset="metrics" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <ScrollReveal>
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
            {METRICS.map((item) => (
              <div key={item.label} className="space-y-1.5 border-l-2 border-[#2563EB]/30 pl-5">
                <p className="font-serif text-3xl font-light text-[#0A1633] sm:text-4xl">
                  {item.value}
                </p>
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#2563EB]">
                  {item.label}
                </p>
                <p className="font-mono text-[11px] text-[#4B5B76]">{item.note}</p>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
