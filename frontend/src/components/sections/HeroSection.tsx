'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SectionBackground } from '@/components/backgrounds';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface HeroMediaConfig {
  /** Optional className override for hero section */
  className?: string;
}

export function HeroSection({ className = '' }: HeroMediaConfig) {
  const { prefersReducedMotion } = useReducedMotionConfig();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.12,
        delayChildren: prefersReducedMotion ? 0 : 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      className={`relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#060E21] pb-16 pt-32 sm:pb-24 lg:items-center lg:py-32 ${className}`}
    >
      {/* Full cinematic continuously moving procedural backdrop (flowing silk, water particles, liquid waves, ambient lights, parallax) */}
      <SectionBackground preset="hero" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          <motion.div
            variants={itemVariants}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#60A5FA]/35 bg-[#2563EB]/15 px-4 py-1.5 text-[11px] uppercase tracking-[0.22em] text-[#DBEAFE] backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#60A5FA]" />
            <span>Private Garment Atelier · Same-Day Collection</span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-serif text-5xl font-light leading-[1.03] tracking-[-0.02em] text-[#FFFFFF] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
          >
            Laundry Day?{' '}
            <span className="block italic font-normal text-[#93C5FD]">Leave It to Us.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-xl text-base font-light leading-relaxed text-[#FFFFFF]/88 sm:text-lg"
          >
            Professional laundry care, effortless pickup, and doorstep delivery. Spend your time on
            what matters.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="/book" variant="electric">
              <span>Book Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>
            <MagneticButton href="/services" variant="glass">
              <span>Explore Services</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-white/15 pt-6 text-xs text-[#FFFFFF]/80"
          >
            <div>
              <p className="font-mono text-sm text-white">24 Hours</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#93C5FD]/75">
                Atelier Turnaround
              </p>
            </div>
            <div>
              <p className="font-mono text-sm text-white">pH 7.0</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#93C5FD]/75">
                Mineral-Soft Water
              </p>
            </div>
            <div>
              <p className="font-mono text-sm text-white">0% Plastic</p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#93C5FD]/75">
                Archival Packaging
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.8 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 right-8 z-20 hidden flex-col items-center gap-3 lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#93C5FD]/80 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-[#60A5FA] to-transparent" />
      </motion.div>
    </section>
  );
}
