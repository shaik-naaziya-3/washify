'use client';

import { motion } from 'framer-motion';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface DeliveryConciergeAnimationProps {
  tone?: 'dark' | 'light';
  variant?: 'background' | 'emblem';
  className?: string;
}

/**
 * Premium Washify canvas garment tote & laundry collection basket animation
 * showing fresh folded clothes and effortless collection-to-delivery glide.
 */
export function DeliveryConciergeAnimation({
  tone = 'dark',
  variant = 'emblem',
  className = '',
}: DeliveryConciergeAnimationProps) {
  const { shouldAnimate } = useReducedMotionConfig();
  const isDark = tone === 'dark';

  if (variant === 'background') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg viewBox="0 0 1200 260" className="h-full w-full opacity-55">
          {/* Subtle dotted concierge route path */}
          <path
            d="M120,175 Q420,90 640,165 T1080,140"
            fill="none"
            stroke={isDark ? 'rgba(96, 165, 250, 0.25)' : 'rgba(59, 130, 246, 0.18)'}
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
          {/* Gliding Garment Tote Marker */}
          <g className="animate-delivery-glide">
            <rect
              x="570"
              y="128"
              width="48"
              height="42"
              rx="8"
              fill={isDark ? 'rgba(255,255,255,0.14)' : 'rgba(219,234,254,0.65)'}
              stroke={isDark ? 'rgba(147,197,253,0.45)' : 'rgba(37,99,235,0.28)'}
              strokeWidth="1.4"
            />
            <path
              d="M584,128 C584,116 604,116 604,128"
              fill="none"
              stroke={isDark ? 'rgba(147,197,253,0.6)' : 'rgba(37,99,235,0.4)'}
              strokeWidth="1.6"
            />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex items-center justify-center h-32 w-40 ${className}`}
    >
      <motion.div
        animate={shouldAnimate ? { x: [-10, 10, -10], y: [0, -4, 0] } : undefined}
        transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex flex-col items-center"
      >
        {/* Neatly Folded Clothes Peeking Out of Bag */}
        <motion.div
          animate={shouldAnimate ? { y: [0, -3, 0] } : undefined}
          transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
          className="relative -mb-2 flex flex-col items-center gap-0.5"
        >
          <div
            className={`h-3 w-16 rounded-t-md border ${
              isDark ? 'border-white/50 bg-white/90' : 'border-[#BFDBFE] bg-[#FFFFFF]'
            }`}
          />
          <div
            className={`h-3 w-20 rounded-t-md border ${
              isDark ? 'border-[#93C5FD]/60 bg-[#DBEAFE]/95' : 'border-[#93C5FD] bg-[#EFF6FF]'
            }`}
          />
        </motion.div>

        {/* Luxury Canvas Garment Tote / Basket */}
        <div
          className={`relative flex h-16 w-24 flex-col items-center justify-center rounded-b-2xl rounded-t-md border shadow-lg ${
            isDark
              ? 'border-[#60A5FA]/45 bg-[#0A1633] text-white'
              : 'border-[#0A1633]/20 bg-[#0A1633] text-white'
          }`}
        >
          {/* Tote Handles */}
          <span className="absolute -top-5 left-5 h-5 w-3 rounded-t-full border-2 border-b-0 border-[#60A5FA]/75" />
          <span className="absolute -top-5 right-5 h-5 w-3 rounded-t-full border-2 border-b-0 border-[#60A5FA]/75" />
          <span className="font-serif text-[11px] tracking-[0.26em] uppercase text-white/95">
            Washify
          </span>
          <span className="mt-0.5 h-[1.5px] w-8 rounded-full bg-[#60A5FA]/70" />
        </div>
      </motion.div>
    </div>
  );
}
