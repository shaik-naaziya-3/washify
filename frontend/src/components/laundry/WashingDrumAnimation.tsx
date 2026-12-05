'use client';

import { useId } from 'react';

export interface WashingDrumAnimationProps {
  tone?: 'dark' | 'light';
  variant?: 'background' | 'emblem';
  className?: string;
}

/**
 * Luxury front-load stainless steel & sapphire-glass washing machine drum
 * rotating continuously with perforated honeycomb reflections, tumbling linen,
 * and subtle rising water bubbles.
 */
export function WashingDrumAnimation({
  tone = 'dark',
  variant = 'emblem',
  className = '',
}: WashingDrumAnimationProps) {
  const uid = useId().replace(/:/g, '');
  const isDark = tone === 'dark';

  const sizeClass =
    variant === 'background'
      ? 'h-[26rem] w-[26rem] sm:h-[34rem] sm:w-[34rem] opacity-40'
      : 'h-32 w-32 sm:h-36 sm:w-36';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex items-center justify-center ${sizeClass} ${className}`}
    >
      <svg viewBox="0 0 200 200" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id={`${uid}-porthole`} cx="50%" cy="46%" r="50%">
            <stop
              offset="0%"
              stopColor={isDark ? '#1D4ED8' : '#DBEAFE'}
              stopOpacity={isDark ? '0.45' : '0.75'}
            />
            <stop
              offset="65%"
              stopColor={isDark ? '#0A1633' : '#93C5FD'}
              stopOpacity={isDark ? '0.7' : '0.35'}
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#060E21' : '#EFF6FF'}
              stopOpacity="0.9"
            />
          </radialGradient>
          <linearGradient id={`${uid}-steel`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={isDark ? '#93C5FD' : '#CBD5E1'} stopOpacity="0.85" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor={isDark ? '#2563EB' : '#94A3B8'} stopOpacity="0.7" />
          </linearGradient>
        </defs>

        {/* Outer Brushed Steel Porthole Bezel */}
        <circle
          cx="100"
          cy="100"
          r="92"
          fill="none"
          stroke={`url(#${uid}-steel)`}
          strokeWidth="3.5"
          opacity={isDark ? '0.55' : '0.75'}
        />
        <circle
          cx="100"
          cy="100"
          r="82"
          fill={`url(#${uid}-porthole)`}
          stroke={isDark ? 'rgba(96, 165, 250, 0.35)' : 'rgba(59, 130, 246, 0.3)'}
          strokeWidth="1.5"
        />

        {/* Rotating Inner Honeycomb Perforation & Lifter Paddles */}
        <g className="animate-drum-spin">
          {/* 3 Curved Drum Lifters */}
          {[0, 120, 240].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 100 100)`}>
              <path
                d="M100,24 C112,40 112,52 100,62 C92,50 92,38 100,24 Z"
                fill={isDark ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.8)'}
                stroke={isDark ? 'rgba(147,197,253,0.45)' : 'rgba(37,99,235,0.3)'}
                strokeWidth="1"
              />
            </g>
          ))}

          {/* Perforated Honeycomb Rings */}
          <circle
            cx="100"
            cy="100"
            r="64"
            fill="none"
            stroke={isDark ? 'rgba(147,197,253,0.32)' : 'rgba(37,99,235,0.24)'}
            strokeWidth="1.2"
            strokeDasharray="3 8"
          />
          <circle
            cx="100"
            cy="100"
            r="46"
            fill="none"
            stroke={isDark ? 'rgba(255,255,255,0.25)' : 'rgba(59,130,246,0.22)'}
            strokeWidth="1.1"
            strokeDasharray="2 7"
          />

          {/* Soft Tumbling White Linen Swirl Inside Drum */}
          <path
            d="M52,106 C64,74 102,70 126,90 C142,104 134,138 104,142 C78,146 44,132 52,106 Z"
            fill={isDark ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.65)'}
            stroke={isDark ? 'rgba(255, 255, 255, 0.32)' : 'rgba(147, 197, 253, 0.65)'}
            strokeWidth="1.2"
          />
          <path
            d="M68,94 C88,82 114,96 116,118 C118,134 90,136 74,122 C62,112 58,100 68,94 Z"
            fill={isDark ? 'rgba(96, 165, 250, 0.22)' : 'rgba(191, 219, 254, 0.6)'}
          />
        </g>

        {/* Counter-rotating Glass Water Reflection Arc */}
        <g className="animate-drum-spin-reverse">
          <path
            d="M38,76 A68,68 0 0,1 124,36"
            fill="none"
            stroke="rgba(255, 255, 255, 0.52)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M154,134 A68,68 0 0,1 82,166"
            fill="none"
            stroke={isDark ? 'rgba(96, 165, 250, 0.45)' : 'rgba(59, 130, 246, 0.35)'}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>

        {/* Rising Water Bubbles Inside Porthole */}
        <g>
          <circle
            cx="78"
            cy="128"
            r="4.5"
            fill="rgba(255,255,255,0.55)"
            className="animate-bubble-up"
          />
          <circle
            cx="116"
            cy="134"
            r="3.2"
            fill={isDark ? 'rgba(147,197,253,0.65)' : 'rgba(59,130,246,0.4)'}
            className="animate-bubble-up"
            style={{ animationDelay: '-1.8s' }}
          />
          <circle
            cx="98"
            cy="140"
            r="2.6"
            fill="rgba(255,255,255,0.7)"
            className="animate-bubble-up"
            style={{ animationDelay: '-3.2s' }}
          />
        </g>
      </svg>
    </div>
  );
}
