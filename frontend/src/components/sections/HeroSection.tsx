'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/motion/MagneticButton';
import { SectionBackground } from '@/components/backgrounds';
import { SafeImage } from '@/components/ui/SafeImage';
import {
  HangingShirtsSway,
  FoldingTowelSequence,
} from '@/components/laundry';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface HeroMediaConfig {
  /** Optional className override for hero section */
  className?: string;
}

/**
 * Laundry-themed Hero backdrop:
 * - Soft breeze linen fabric flow & ice-blue ambient lighting (SectionBackground preset="hero")
 * - Realistic white shirts, towels, and linen photography floating/swaying gently in a breeze
 * - Tailored white shirts swaying on a sleek silver valet rail
 * - Smooth dark-navy left scrim ensuring crisp foreground typography
 */
function HeroLaundryBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#060E21]">
      {/* Flowing linen fabric, water particles, liquid waves, and ice-blue ambient lighting */}
      <SectionBackground preset="hero" />

      {/* Atmospheric flowing white silk/linen fabric sheen */}
      <div className="hero-zoom-motion absolute inset-0 opacity-22 mix-blend-screen">
        <SafeImage
          src="/images/hero-silk-poster.jpg"
          alt="Soft flowing white linen fabric in ice-blue ambient light"
          fill
          priority
          sizes="100vw"
          className="object-center"
        />
      </div>

      {/* Tailored hanging shirts swaying in a gentle breeze */}
      <HangingShirtsSway tone="dark" variant="showcase" className="opacity-60" />

      {/* Floating crisp white shirts & folded towels panels on the right composition */}
      <div className="hidden md:block">
        {/* Crisp pure-white Egyptian cotton shirts floating gently in breeze */}
        <div className="animate-breeze-a absolute right-[5%] top-[14%] h-[42vh] w-[26vw] max-w-[340px] overflow-hidden rounded-3xl border border-[#93C5FD]/25 bg-[#0A1633]/40 shadow-[0_32px_90px_rgba(37,99,235,0.22)] backdrop-blur-sm">
          <SafeImage
            src="/images/atelier-linen.jpg"
            alt="Crisp white tailored cotton shirts gently swaying"
            fill
            priority
            sizes="340px"
            className="object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060E21]/70 via-transparent to-[#93C5FD]/15" />
          <span className="animate-shimmer-sweep absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        </div>

        {/* Folded pure-white towels floating softly below */}
        <div className="animate-breeze-b absolute right-[16%] bottom-[11%] h-[28vh] w-[22vw] max-w-[280px] overflow-hidden rounded-3xl border border-white/20 bg-[#0A1633]/50 shadow-[0_28px_80px_rgba(6,14,33,0.55)] backdrop-blur-md">
          <SafeImage
            src="/images/cand-white-towels.jpg"
            alt="Freshly folded pure white towels with soft ice-blue lighting"
            fill
            sizes="280px"
            className="object-center opacity-88"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#060E21]/70 via-transparent to-[#60A5FA]/20" />
          <div className="absolute bottom-3 right-3">
            <FoldingTowelSequence tone="dark" variant="emblem" className="scale-75 opacity-85" />
          </div>
        </div>
      </div>

      {/* Ice-blue ambient glow & deep navy readability scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#060E21]/92 via-[#0A1633]/68 to-[#060E21]/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#060E21]/88 via-transparent to-[#060E21]/55" />
    </div>
  );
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
      <HeroLaundryBackdrop />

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
