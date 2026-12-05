'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface ParallaxDepthLayerProps {
  children: ReactNode;
  scrollIntensity?: number;
  pointerStrength?: number;
  className?: string;
}

/**
 * Adds smooth scroll-linked and pointer-reactive depth parallax to background layers.
 * Automatically disables motion when prefers-reduced-motion is enabled and limits pointer
 * tracking to fine-pointer devices while preserving smooth scroll depth on mobile.
 */
export function ParallaxDepthLayer({
  children,
  scrollIntensity = 26,
  pointerStrength = 16,
  className = '',
}: ParallaxDepthLayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { shouldAnimate, hasCoarsePointer } = useReducedMotionConfig();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 70, damping: 20, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 70, damping: 20, mass: 0.6 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scrollY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldAnimate ? [-scrollIntensity, scrollIntensity] : [0, 0]
  );

  useEffect(() => {
    if (!shouldAnimate || hasCoarsePointer || pointerStrength === 0) {
      pointerX.set(0);
      pointerY.set(0);
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointerX.set(nx * pointerStrength);
      pointerY.set(ny * (pointerStrength * 0.7));
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [shouldAnimate, hasCoarsePointer, pointerStrength, pointerX, pointerY]);

  return (
    <div ref={containerRef} aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      <motion.div
        style={
          shouldAnimate
            ? { x: smoothX, y: scrollY, translateY: smoothY }
            : undefined
        }
        className="absolute -inset-6 will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
