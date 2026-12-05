import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { ParallaxImage } from '@/components/motion/ParallaxImage';
import { ProcessTimeline } from '@/components/sections/ProcessTimeline';
import { MetricsStrip } from '@/components/sections/MetricsStrip';
import { ConciergeCTA } from '@/components/sections/ConciergeCTA';
import { SectionBackground } from '@/components/backgrounds';

const PILLARS = [
  {
    code: '01 / Water Alchemy',
    title: 'Reverse-Osmosis Soft Water',
    body: 'Hard minerals dull white cotton and stiffen cashmere scales. Every Washify bath begins with 3-stage purified soft water calibrated to neutral pH 7.0.',
  },
  {
    code: '02 / Sanitization',
    title: 'Cold Dissolved Ozone',
    body: 'Instead of scorching fibers at 60°C, dissolved ozone purifies textiles thoroughly in cool water—preserving elasticity, pigment depth, and delicate lace.',
  },
  {
    code: '03 / Presentation',
    title: 'Zero-Plastic Archival Finish',
    body: 'Static-trapping polybags suffocate natural fibers. Your garments return in breathable organic cotton covers and matte alabaster boxes.',
  },
];

export default function ProcessPage() {
  return (
    <div className="bg-[#FFFFFF]">
      <section className="relative overflow-hidden bg-[#060E21] pt-36 pb-24 text-[#FFFFFF]">
        <SectionBackground preset="water" tone="dark" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#60A5FA]">
                The Washify Standard
              </p>
              <h1 className="font-serif text-5xl font-light leading-[1.06] sm:text-6xl">
                Science in the bath. <span className="italic text-[#93C5FD]">Art at the press.</span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#FFFFFF]/75">
                Every garment has an architecture. Our five-stage atelier workflow combines textile
                chemistry with hand-finishing craftsmanship to double the lifespan of what you wear.
              </p>
            </div>
            <div className="lg:col-span-6">
              <ParallaxImage
                src="/images/steam-finish.jpg"
                alt="Artisanal steam finishing of tailored wool coat"
                aspectClassName="aspect-[16/11]"
                className="rounded-3xl border border-[#60A5FA]/20"
                priority
                intensity={10}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#FFFFFF]">
        <SectionBackground preset="manifesto" tone="light" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 py-20 lg:px-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <ScrollReveal key={pillar.code} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-[#0A1633]/10 bg-[#F4F8FF]/78 backdrop-blur-md p-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#2563EB]">
                    {pillar.code}
                  </p>
                  <h2 className="mt-4 font-serif text-3xl text-[#0A1633]">{pillar.title}</h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#4B5B76]">{pillar.body}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ProcessTimeline />
      <MetricsStrip />
      <ConciergeCTA />
    </div>
  );
}
