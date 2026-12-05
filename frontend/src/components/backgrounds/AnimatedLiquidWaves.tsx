'use client';

import { useId } from 'react';

export interface AnimatedLiquidWavesProps {
  tone?: 'dark' | 'light';
  variant?: 'hero' | 'water' | 'ambient' | 'silk-mist';
  className?: string;
}

/**
 * Continuous GPU-composited layered SVG liquid wave animations.
 * Uses seamless 200%-wide C1-continuous bezier waves translating via translate3d.
 * Respects prefers-reduced-motion via globals.css.
 */
export function AnimatedLiquidWaves({
  tone = 'dark',
  variant = 'hero',
  className = '',
}: AnimatedLiquidWavesProps) {
  const uid = useId().replace(/:/g, '');

  const isDark = tone === 'dark';
  const heightClass =
    variant === 'hero'
      ? 'h-[48%] sm:h-[52%]'
      : variant === 'water'
      ? 'h-[65%] sm:h-[72%]'
      : variant === 'silk-mist'
      ? 'h-[58%] sm:h-[64%]'
      : 'h-[55%]';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* Optional soft opposing upper wave for silk-mist / white editorial framing */}
      {variant === 'silk-mist' && (
        <div className="absolute inset-x-0 top-0 h-[42%] rotate-180 opacity-80">
          <svg
            viewBox="0 0 2880 320"
            preserveAspectRatio="none"
            className="animate-liquid-wave-mid h-full w-[200%] max-w-none"
          >
            <defs>
              <linearGradient id={`${uid}-wave-top`} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={isDark ? '#60A5FA' : '#CBD5E1'}
                  stopOpacity={isDark ? '0.16' : '0.24'}
                />
                <stop
                  offset="55%"
                  stopColor={isDark ? '#2563EB' : '#DBEAFE'}
                  stopOpacity={isDark ? '0.08' : '0.14'}
                />
                <stop
                  offset="100%"
                  stopColor={isDark ? '#060E21' : '#FFFFFF'}
                  stopOpacity="0"
                />
              </linearGradient>
            </defs>
            <path
              d="M0,175 C360,85 1080,265 1440,175 C1800,85 2520,265 2880,175 L2880,320 L0,320 Z"
              fill={`url(#${uid}-wave-top)`}
            />
            <path
              d="M0,175 C360,85 1080,265 1440,175 C1800,85 2520,265 2880,175"
              fill="none"
              stroke={isDark ? 'rgba(147, 197, 253, 0.22)' : 'rgba(148, 163, 184, 0.26)'}
              strokeWidth="1.25"
            />
          </svg>
        </div>
      )}

      {/* Layer 1: Deep slow primary liquid swell */}
      <div
        className={`animate-liquid-bob absolute inset-x-0 bottom-0 ${heightClass}`}
      >
        <svg
          viewBox="0 0 2880 320"
          preserveAspectRatio="none"
          className="animate-liquid-wave-slow h-full w-[200%] max-w-none"
        >
          <defs>
            <linearGradient id={`${uid}-wave-1`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isDark ? '#2563EB' : '#93C5FD'}
                stopOpacity={isDark ? '0.24' : '0.22'}
              />
              <stop
                offset="65%"
                stopColor={isDark ? '#1D4ED8' : '#E2E8F0'}
                stopOpacity={isDark ? '0.12' : '0.14'}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#060E21' : '#FFFFFF'}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M0,175 C360,85 1080,265 1440,175 C1800,85 2520,265 2880,175 L2880,320 L0,320 Z"
            fill={`url(#${uid}-wave-1)`}
          />
          <path
            d="M0,175 C360,85 1080,265 1440,175 C1800,85 2520,265 2880,175"
            fill="none"
            stroke={isDark ? 'rgba(147, 197, 253, 0.28)' : 'rgba(59, 130, 246, 0.22)'}
            strokeWidth="1.5"
          />
        </svg>
      </div>

      {/* Layer 2: Counter-flowing mid liquid wave */}
      <div
        className={`absolute inset-x-0 bottom-0 ${
          variant === 'water' ? 'h-[54%] sm:h-[60%]' : 'h-[40%] sm:h-[44%]'
        }`}
      >
        <svg
          viewBox="0 0 2880 320"
          preserveAspectRatio="none"
          className="animate-liquid-wave-mid h-full w-[200%] max-w-none"
        >
          <defs>
            <linearGradient id={`${uid}-wave-2`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isDark ? '#60A5FA' : '#CBD5E1'}
                stopOpacity={isDark ? '0.22' : '0.24'}
              />
              <stop
                offset="70%"
                stopColor={isDark ? '#2563EB' : '#DBEAFE'}
                stopOpacity={isDark ? '0.1' : '0.14'}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#060E21' : '#F4F8FF'}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M0,160 C180,95 540,225 720,160 C900,95 1260,225 1440,160 C1620,95 1980,225 2160,160 C2340,95 2700,225 2880,160 L2880,320 L0,320 Z"
            fill={`url(#${uid}-wave-2)`}
          />
          <path
            d="M0,160 C180,95 540,225 720,160 C900,95 1260,225 1440,160 C1620,95 1980,225 2160,160 C2340,95 2700,225 2880,160"
            fill="none"
            stroke={isDark ? 'rgba(255, 255, 255, 0.24)' : 'rgba(148, 163, 184, 0.26)'}
            strokeWidth="1.25"
          />
        </svg>
      </div>

      {/* Layer 3: Upper luminous water crest */}
      <div
        className={`absolute inset-x-0 ${
          variant === 'water' ? 'top-[18%] h-[42%]' : 'bottom-0 h-[30%] sm:h-[34%]'
        }`}
      >
        <svg
          viewBox="0 0 2880 320"
          preserveAspectRatio="none"
          className="animate-liquid-wave-fast h-full w-[200%] max-w-none"
        >
          <defs>
            <linearGradient id={`${uid}-wave-3`} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor={isDark ? '#FFFFFF' : '#60A5FA'}
                stopOpacity={isDark ? '0.14' : '0.13'}
              />
              <stop
                offset="100%"
                stopColor={isDark ? '#2563EB' : '#FFFFFF'}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          <path
            d="M0,190 C240,120 480,245 720,175 C960,105 1200,260 1440,190 C1680,120 1920,245 2160,175 C2400,105 2640,260 2880,190 L2880,320 L0,320 Z"
            fill={`url(#${uid}-wave-3)`}
          />
          <path
            d="M0,190 C240,120 480,245 720,175 C960,105 1200,260 1440,190 C1680,120 1920,245 2160,175 C2400,105 2640,260 2880,190"
            fill="none"
            stroke={isDark ? 'rgba(96, 165, 250, 0.3)' : 'rgba(37, 99, 235, 0.2)'}
            strokeWidth="1.2"
          />
        </svg>
      </div>
    </div>
  );
}
