'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PROCESS_STAGES } from '@/lib/data';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionBackground } from '@/components/backgrounds';
import {
  DeliveryConciergeAnimation,
  FoldingTowelSequence,
  HangingShirtsSway,
  IroningSteamAnimation,
  WashingDrumAnimation,
} from '@/components/laundry';

gsap.registerPlugin(ScrollTrigger);

export function ProcessTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const line = lineRef.current;
    if (!section || !line) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 55%',
            end: 'bottom 70%',
            scrub: 0.6,
          },
        }
      );

      const stepEls = gsap.utils.toArray<HTMLElement>('.washify-process-step', section);
      stepEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 58%',
          end: 'bottom 42%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-clip bg-[#FFFFFF] py-24 sm:py-32">
      <SectionBackground preset="water" tone="light" />
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-32 lg:self-start">
            <ScrollReveal>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2563EB]">
                04 / Five-Stage Ritual
              </p>
              <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#0A1633] sm:text-5xl">
                Choreographed from <span className="italic text-[#2563EB]">threshold to hanger.</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#4B5B76]">
                Every collection follows an unbroken chain of fiber diagnostics, mineral-soft
                botanical bathing, and climate-controlled delivery.
              </p>
            </ScrollReveal>

            <div className="mt-10 hidden lg:block rounded-2xl border border-[#2563EB]/15 bg-[#F4F8FF]/85 backdrop-blur-md p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2563EB]">
                    Active Stage Telemetry
                  </p>
                  <p className="mt-2 font-serif text-2xl text-[#0A1633]">
                    {PROCESS_STAGES[activeIndex]?.step} — {PROCESS_STAGES[activeIndex]?.title}
                  </p>
                </div>
                <div className="shrink-0 flex h-24 w-28 items-center justify-center rounded-xl border border-[#2563EB]/12 bg-[#FFFFFF]/80 p-2 overflow-hidden">
                  {activeIndex === 0 && <DeliveryConciergeAnimation tone="light" variant="emblem" className="scale-75" />}
                  {activeIndex === 1 && <HangingShirtsSway tone="light" variant="emblem" className="h-20 w-24" />}
                  {activeIndex === 2 && <WashingDrumAnimation tone="light" variant="emblem" className="h-20 w-20" />}
                  {activeIndex === 3 && <IroningSteamAnimation tone="light" variant="emblem" className="h-20 w-24" />}
                  {activeIndex === 4 && <FoldingTowelSequence tone="light" variant="emblem" className="scale-75" />}
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#4B5B76]">
                {PROCESS_STAGES[activeIndex]?.detail}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 relative pl-8 sm:pl-12">
            {/* Background hairline track */}
            <div className="absolute left-3 sm:left-4 top-3 bottom-3 w-px bg-[#0A1633]/12" />
            {/* Scrubbed GSAP electric-blue water-line fill */}
            <div
              ref={lineRef}
              style={{ transformOrigin: 'top center' }}
              className="absolute left-3 sm:left-4 top-3 bottom-3 w-px bg-gradient-to-b from-[#2563EB] via-[#60A5FA] to-[#0A1633]"
            />

            <div className="space-y-10">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={stage.step}
                    className={`washify-process-step relative rounded-2xl border p-6 sm:p-8 transition-all duration-500 ${
                      isActive
                        ? 'border-[#2563EB]/45 bg-[#FFFFFF] shadow-[0_18px_50px_rgba(37,99,235,0.09)]'
                        : 'border-[#0A1633]/10 bg-[#F4F8FF]/60 opacity-80'
                    }`}
                  >
                    <span
                      className={`absolute -left-[1.65rem] sm:-left-[2.45rem] top-8 flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-[#2563EB] bg-[#2563EB] scale-110 shadow-[0_0_14px_rgba(37,99,235,0.45)]'
                          : 'border-[#0A1633]/25 bg-[#FFFFFF]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-white' : 'bg-[#0A1633]/40'
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#2563EB]">
                        Stage {stage.step}
                      </span>
                      <span className="rounded-full bg-[#EFF6FF] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#1D4ED8]">
                        {stage.duration}
                      </span>
                    </div>

                    <h3 className="mt-3 font-serif text-2xl text-[#0A1633] sm:text-3xl">
                      {stage.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#4B5B76]">{stage.summary}</p>
                    <p className="mt-4 border-t border-[#0A1633]/8 pt-3 font-mono text-[11px] text-[#4B5B76]">
                      {stage.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
