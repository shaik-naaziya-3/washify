'use client';

import { motion } from 'framer-motion';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface ServiceVisualAnimationProps {
  slug: string;
  className?: string;
}

/**
 * Individual continuous laundry-related visual animation overlaid subtly on each service card:
 * - wash-and-fold: Folding towel lines + spinning water wash micro-bubbles
 * - wash-and-iron: Rising steam wisps + mist shimmer
 * - iron-only: Architectural vertical press sheen sweep + gentle steam
 * - dry-cleaning: Gently swaying cedar hanger silhouette + fine mist
 * - shoe-cleaning: Micro-foam cleansing bubbles rising + mineral shield sweep
 * - special-fabric-care: Slow silk/cashmere wave contours + concentric water ripples
 */
export function ServiceVisualAnimation({ slug, className = '' }: ServiceVisualAnimationProps) {
  const { shouldAnimate } = useReducedMotionConfig();

  if (slug === 'wash-and-fold') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Rotating soft-water drum reflection ring */}
        <div className="animate-drum-spin absolute -right-8 -top-8 h-32 w-32 rounded-full border border-dashed border-white/35" />
        <div className="animate-drum-spin-reverse absolute -right-5 -top-5 h-24 w-24 rounded-full border border-[#93C5FD]/40" />

        {/* Rising soft-water wash bubbles */}
        <span className="animate-bubble-up absolute bottom-3 left-[18%] h-2.5 w-2.5 rounded-full border border-white/60 bg-white/25" />
        <span
          className="animate-bubble-up absolute bottom-4 left-[32%] h-1.5 w-1.5 rounded-full bg-[#93C5FD]/65"
          style={{ animationDelay: '-1.6s' }}
        />
        <span
          className="animate-bubble-up absolute bottom-2 left-[46%] h-2 w-2 rounded-full border border-white/55 bg-[#DBEAFE]/30"
          style={{ animationDelay: '-3.1s' }}
        />

        {/* Folded towel symmetry layers */}
        <div className="absolute bottom-3 left-4 flex flex-col gap-1 opacity-75">
          {[18, 14, 11].map((w, idx) => (
            <motion.span
              key={idx}
              animate={
                shouldAnimate
                  ? { scaleX: [0.88, 1, 0.92, 0.88], opacity: [0.55, 0.95, 0.7, 0.55] }
                  : undefined
              }
              transition={{ duration: 4.5, delay: idx * 0.8, repeat: Infinity, ease: 'easeInOut' }}
              style={{ width: `${w * 3}px` }}
              className="block h-1.5 rounded-full border border-white/50 bg-white/30 backdrop-blur-sm"
            />
          ))}
        </div>
      </div>
    );
  }

  if (slug === 'wash-and-iron' || slug === 'iron-only') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Architectural press sheen sweep */}
        <span className="animate-shimmer-sweep absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent" />

        {/* Rising delicate steam curls */}
        <svg viewBox="0 0 240 140" className="h-full w-full opacity-80">
          <path
            d="M52,126 C44,104 62,88 52,66 C44,48 58,34 52,18"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-steam-a"
          />
          <path
            d="M96,130 C106,108 88,90 98,68 C106,50 94,34 100,18"
            fill="none"
            stroke="rgba(147,197,253,0.65)"
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-steam-b"
            style={{ animationDelay: '-2.2s' }}
          />
          <path
            d="M148,124 C140,104 158,88 148,66 C140,48 152,36 146,20"
            fill="none"
            stroke="rgba(255,255,255,0.48)"
            strokeWidth="1.8"
            strokeLinecap="round"
            className="animate-steam-a"
            style={{ animationDelay: '-3.7s' }}
          />
        </svg>
      </div>
    );
  }

  if (slug === 'dry-cleaning') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Subtle swaying hanger & garment contour in top-right */}
        <svg viewBox="0 0 220 140" className="h-full w-full opacity-75">
          <g className="animate-shirt-sway-slow" style={{ transformOrigin: '165px 14px' }}>
            <path
              d="M163,14 C163,8 169,8 169,14 L169,20 M144,34 L166,22 L188,34"
              fill="none"
              stroke="rgba(255,255,255,0.75)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M144,34 L132,46 L138,76 L146,74 L147,114 L185,114 L186,74 L194,76 L200,46 L188,34 Z"
              fill="rgba(255,255,255,0.14)"
              stroke="rgba(147,197,253,0.65)"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
          </g>
        </svg>
        <span className="animate-shimmer-sweep absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-transparent via-[#93C5FD]/20 to-transparent" />
      </div>
    );
  }

  if (slug === 'shoe-cleaning') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Mineral shield brightening sweep */}
        <span className="animate-shimmer-sweep absolute inset-y-0 left-0 w-28 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
        {/* Micro-foam effervescent cleansing bubbles */}
        {[
          { left: '16%', size: 'h-3 w-3', delay: '0s' },
          { left: '28%', size: 'h-2 w-2', delay: '-1.3s' },
          { left: '42%', size: 'h-2.5 w-2.5', delay: '-2.6s' },
          { left: '64%', size: 'h-2 w-2', delay: '-0.8s' },
          { left: '78%', size: 'h-3 w-3', delay: '-3.4s' },
        ].map((b, i) => (
          <span
            key={i}
            style={{ left: b.left, animationDelay: b.delay }}
            className={`animate-bubble-up absolute bottom-2 rounded-full border border-white/65 bg-[#DBEAFE]/35 ${b.size}`}
          />
        ))}
      </div>
    );
  }

  // special-fabric-care: slow silk wave contours + cold-bath concentric water ripples
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg viewBox="0 0 288 140" preserveAspectRatio="none" className="h-full w-[200%] max-w-none animate-liquid-wave-slow opacity-70">
        <path
          d="M0,96 C36,78 108,114 144,96 C180,78 252,114 288,96 L288,140 L0,140 Z"
          fill="rgba(147, 197, 253, 0.18)"
        />
        <path
          d="M0,96 C36,78 108,114 144,96 C180,78 252,114 288,96"
          fill="none"
          stroke="rgba(255, 255, 255, 0.55)"
          strokeWidth="1.4"
        />
      </svg>
      <motion.span
        animate={shouldAnimate ? { scale: [0.85, 1.35], opacity: [0.55, 0] } : undefined}
        transition={{ duration: 4.2, repeat: Infinity, ease: 'easeOut' }}
        className="absolute right-8 top-8 h-12 w-12 rounded-full border border-white/55"
      />
    </div>
  );
}
