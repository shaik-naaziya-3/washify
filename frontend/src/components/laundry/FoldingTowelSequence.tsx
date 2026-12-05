'use client';

import { motion } from 'framer-motion';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface FoldingTowelSequenceProps {
  tone?: 'dark' | 'light';
  variant?: 'background' | 'emblem';
  className?: string;
}

/**
 * Smooth continuous sequence of crisp pure-white and ice-blue towels
 * folding and settling into museum-grade symmetry stacks.
 */
export function FoldingTowelSequence({
  tone = 'light',
  variant = 'emblem',
  className = '',
}: FoldingTowelSequenceProps) {
  const { shouldAnimate } = useReducedMotionConfig();
  const isDark = tone === 'dark';

  const layers = [
    {
      width: 'w-28',
      fill: isDark ? 'bg-white/25 border-white/35' : 'bg-[#FFFFFF]/95 border-[#CBD5E1]',
      foldAccent: isDark ? 'bg-[#60A5FA]/40' : 'bg-[#DBEAFE]',
      delay: 0,
      yRest: 0,
    },
    {
      width: 'w-24',
      fill: isDark ? 'bg-[#DBEAFE]/25 border-[#93C5FD]/40' : 'bg-[#EFF6FF]/95 border-[#BFDBFE]',
      foldAccent: isDark ? 'bg-white/35' : 'bg-[#93C5FD]/45',
      delay: 1.1,
      yRest: -2,
    },
    {
      width: 'w-20',
      fill: isDark ? 'bg-white/30 border-white/45' : 'bg-[#FFFFFF] border-[#93C5FD]/70',
      foldAccent: isDark ? 'bg-[#3B82F6]/45' : 'bg-[#60A5FA]/30',
      delay: 2.2,
      yRest: -4,
    },
  ];

  if (variant === 'background') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        {/* Subtle floating folded towel stack motif on right & left margins */}
        <motion.div
          animate={
            shouldAnimate
              ? { y: [0, -10, 0], rotate: [-1, 1, -1] }
              : undefined
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[7%] bottom-[14%] flex flex-col items-center gap-1.5 opacity-55"
        >
          {layers.map((layer, idx) => (
            <motion.div
              key={idx}
              animate={
                shouldAnimate
                  ? {
                      scaleX: [0.88, 1, 1, 0.94, 0.88],
                      y: [-8, 0, 0, -2, -8],
                      opacity: [0.45, 0.95, 0.95, 0.65, 0.45],
                    }
                  : undefined
              }
              transition={{
                duration: 7.5,
                delay: layer.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className={`relative h-4 ${layer.width} rounded-full border shadow-sm ${layer.fill}`}
            >
              <span
                className={`absolute inset-y-0.5 right-3 w-8 rounded-full ${layer.foldAccent}`}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex flex-col items-center justify-center gap-1.5 ${className}`}
    >
      {layers.map((layer, idx) => (
        <motion.div
          key={idx}
          animate={
            shouldAnimate
              ? {
                  scaleX: [0.86, 1.02, 1, 0.95, 0.86],
                  y: [-10, 0, 0, -3, -10],
                  opacity: [0.65, 1, 1, 0.8, 0.65],
                }
              : undefined
          }
          transition={{
            duration: 6.4,
            delay: layer.delay,
            repeat: Infinity,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`relative h-5 ${layer.width} rounded-full border shadow-sm backdrop-blur-sm ${layer.fill}`}
        >
          <span className={`absolute inset-y-1 right-3 w-10 rounded-full ${layer.foldAccent}`} />
          <span className="animate-shimmer-sweep pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        </motion.div>
      ))}
    </div>
  );
}
