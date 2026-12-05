'use client';

import { useEffect, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { WashifyTestimonial } from '@/lib/data';
import { fetchTestimonials } from '@/lib/api';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { SectionBackground } from '@/components/backgrounds';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

interface TestimonialCarouselProps {
  testimonials: WashifyTestimonial[];
}

export function TestimonialCarousel({ testimonials }: TestimonialCarouselProps) {
  const [items, setItems] = useState<WashifyTestimonial[]>(testimonials);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const { prefersReducedMotion } = useReducedMotionConfig();

  useEffect(() => {
    fetchTestimonials().then(setItems);
  }, []);

  const total = items.length;

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      if (!total) return;
      setDirection(dir);
      setIndex((nextIndex + total) % total);
    },
    [total]
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    if (paused || prefersReducedMotion || total <= 1) return;
    const timer = setInterval(next, 6500);
    return () => clearInterval(timer);
  }, [paused, prefersReducedMotion, total, next]);

  if (!total) return null;
  const active = items[index] || items[0];

  const variants = {
    enter: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? 36 : -36 },
    center: { opacity: 1, x: 0 },
    exit: (dir: number) =>
      prefersReducedMotion
        ? { opacity: 0 }
        : { opacity: 0, x: dir > 0 ? -36 : 36 },
  };

  return (
    <section
      tabIndex={0}
      aria-label="Client testimonials"
      className="relative overflow-hidden bg-[#FFFFFF] py-24 sm:py-32 focus:outline-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next();
        if (e.key === 'ArrowLeft') prev();
      }}
    >
      <SectionBackground preset="testimonials" tone="light" />
      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#2563EB]">
                05 / Client Perspectives
              </p>
              <h2 className="mt-3 font-serif text-4xl font-light text-[#0A1633] sm:text-5xl">
                Trusted by discerning <span className="italic text-[#2563EB]">wardrobes.</span>
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A1633]/15 bg-[#FFFFFF] text-[#0A1633] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#0A1633]/15 bg-[#FFFFFF] text-[#0A1633] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </ScrollReveal>

        <div
          aria-live="polite"
          className="relative mt-12 min-h-[260px] rounded-3xl border border-[#0A1633]/10 bg-[#FFFFFF]/82 backdrop-blur-md p-8 sm:p-12 shadow-[0_20px_60px_rgba(6,14,33,0.06)] overflow-hidden"
        >
          <Quote className="h-8 w-8 text-[#2563EB]/60 mb-6" />

          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={active.id}
              custom={direction}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="font-serif text-2xl font-light leading-relaxed text-[#0A1633] sm:text-3xl">
                “{active.quote}”
              </blockquote>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A1633]/10 pt-6">
                <div>
                  <p className="text-sm font-medium text-[#0A1633]">{active.author_name}</p>
                  <p className="text-xs text-[#4B5B76]">
                    {active.author_role} · {active.city}
                  </p>
                </div>
                <span className="rounded-full bg-[#EFF6FF] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D4ED8]">
                  {active.service_used}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2.5">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              aria-label={`View testimonial ${i + 1}`}
              onClick={() => goTo(i, i > index ? 1 : -1)}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === index ? 'w-8 bg-[#2563EB]' : 'w-2 bg-[#0A1633]/20 hover:bg-[#2563EB]/50'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
