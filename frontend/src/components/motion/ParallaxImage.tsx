'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SafeImage } from '@/components/ui/SafeImage';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  aspectClassName?: string;
  intensity?: number;
  priority?: boolean;
  sizes?: string;
}

export function ParallaxImage({
  src,
  alt,
  className = '',
  aspectClassName = 'aspect-[4/5]',
  intensity = 12,
  priority = false,
  sizes = '(max-width: 768px) 100vw, 50vw',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const frame = frameRef.current;
    if (!container || !frame) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        frame,
        { yPercent: -intensity },
        {
          yPercent: intensity,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    });

    return () => mm.revert();
  }, [intensity]);

  return (
    <div
      ref={containerRef}
      className={`group relative overflow-hidden bg-[#E6EEFA] ${aspectClassName} ${className}`}
    >
      <div
        ref={frameRef}
        className="relative -top-[9%] h-[118%] w-full will-change-transform transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      >
        <SafeImage
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-center"
        />
      </div>
    </div>
  );
}
