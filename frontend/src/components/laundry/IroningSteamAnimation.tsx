'use client';

import { useId } from 'react';

export interface IroningSteamAnimationProps {
  tone?: 'dark' | 'light';
  variant?: 'background' | 'emblem';
  className?: string;
}

/**
 * Crisp freshly ironed dress shirt paired with continuous rising wisps of
 * translucent pearl-white and ice-blue steam mist.
 */
export function IroningSteamAnimation({
  tone = 'light',
  variant = 'emblem',
  className = '',
}: IroningSteamAnimationProps) {
  const uid = useId().replace(/:/g, '');
  const isDark = tone === 'dark';

  const steamStroke = isDark ? 'rgba(255, 255, 255, 0.55)' : 'rgba(96, 165, 250, 0.45)';
  const steamAltStroke = isDark ? 'rgba(147, 197, 253, 0.48)' : 'rgba(148, 163, 184, 0.45)';

  if (variant === 'background') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <svg
          viewBox="0 0 320 260"
          className="absolute left-[4%] bottom-[8%] h-64 w-80 opacity-45"
        >
          <path
            d="M84,210 C70,175 104,148 88,112 C74,80 102,52 92,26"
            fill="none"
            stroke={steamStroke}
            strokeWidth="2.4"
            strokeLinecap="round"
            className="animate-steam-a"
          />
          <path
            d="M156,220 C172,182 138,150 154,114 C168,82 142,50 156,24"
            fill="none"
            stroke={steamAltStroke}
            strokeWidth="2.2"
            strokeLinecap="round"
            className="animate-steam-b"
            style={{ animationDelay: '-2.4s' }}
          />
          <path
            d="M228,214 C214,178 242,146 226,110 C212,78 238,52 228,28"
            fill="none"
            stroke={steamStroke}
            strokeWidth="2"
            strokeLinecap="round"
            className="animate-steam-a"
            style={{ animationDelay: '-4.1s' }}
          />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative flex items-center justify-center h-32 w-36 ${className}`}
    >
      <svg viewBox="0 0 180 160" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`${uid}-pressed`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.96' : '1'} />
            <stop offset="100%" stopColor={isDark ? '#DBEAFE' : '#EFF6FF'} stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* Rising Steam Wisps */}
        <path
          d="M58,82 C48,66 68,52 58,34 C50,20 64,10 60,2"
          fill="none"
          stroke={steamStroke}
          strokeWidth="2.2"
          strokeLinecap="round"
          className="animate-steam-a"
        />
        <path
          d="M92,76 C104,58 82,44 94,26 C102,14 90,6 94,0"
          fill="none"
          stroke={steamAltStroke}
          strokeWidth="2.4"
          strokeLinecap="round"
          className="animate-steam-b"
          style={{ animationDelay: '-2.1s' }}
        />
        <path
          d="M124,84 C114,66 132,52 122,34 C114,22 126,12 122,4"
          fill="none"
          stroke={steamStroke}
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-steam-a"
          style={{ animationDelay: '-3.5s' }}
        />

        {/* Freshly Pressed Tailored Shirt */}
        <g>
          <path
            d="M66,46 L36,64 L46,94 L62,88 L64,144 L116,144 L118,88 L134,94 L144,64 L114,46 L100,40 L90,52 L80,40 Z"
            fill={`url(#${uid}-pressed)`}
            stroke={isDark ? 'rgba(147, 197, 253, 0.5)' : 'rgba(37, 99, 235, 0.28)'}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          {/* Crisp Collar & Placket Crease */}
          <path
            d="M78,41 L90,55 L102,41"
            fill="none"
            stroke={isDark ? 'rgba(37,99,235,0.45)' : 'rgba(37,99,235,0.35)'}
            strokeWidth="1.2"
          />
          <line
            x1="90"
            y1="55"
            x2="90"
            y2="142"
            stroke={isDark ? 'rgba(37,99,235,0.35)' : 'rgba(37,99,235,0.28)'}
            strokeWidth="1.1"
          />
        </g>

        {/* Subtle Sleek Steam Iron Silhouette Gliding Across Chest */}
        <g className="animate-delivery-glide">
          <path
            d="M68,94 L112,94 C114,84 102,78 86,78 L72,82 C68,84 66,89 68,94 Z"
            fill={isDark ? '#2563EB' : '#0A1633'}
            opacity="0.88"
          />
          <path
            d="M74,82 C78,74 96,74 102,80"
            fill="none"
            stroke="#93C5FD"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
