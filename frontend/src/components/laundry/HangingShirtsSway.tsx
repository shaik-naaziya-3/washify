'use client';

import { useId } from 'react';

export interface HangingShirtsSwayProps {
  tone?: 'dark' | 'light';
  variant?: 'background' | 'showcase' | 'emblem';
  className?: string;
}

/**
 * Tailored white and ice-blue shirts suspended on minimalist hangers from a silver valet rail,
 * gently swaying continuously in a soft atelier breeze.
 */
export function HangingShirtsSway({
  tone = 'light',
  variant = 'background',
  className = '',
}: HangingShirtsSwayProps) {
  const uid = useId().replace(/:/g, '');
  const isDark = tone === 'dark';

  if (variant === 'emblem') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative flex items-center justify-center ${className}`}
      >
        <svg viewBox="0 0 220 140" className="h-full w-full overflow-visible">
          <defs>
            <linearGradient id={`${uid}-rail`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={isDark ? '#60A5FA' : '#CBD5E1'} stopOpacity="0.2" />
              <stop offset="50%" stopColor={isDark ? '#FFFFFF' : '#2563EB'} stopOpacity="0.7" />
              <stop offset="100%" stopColor={isDark ? '#60A5FA' : '#CBD5E1'} stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id={`${uid}-shirt-a`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity={isDark ? '0.95' : '0.98'} />
              <stop offset="100%" stopColor={isDark ? '#DBEAFE' : '#EFF6FF'} stopOpacity="0.88" />
            </linearGradient>
          </defs>

          {/* Valet Rail */}
          <line
            x1="16"
            y1="14"
            x2="204"
            y2="14"
            stroke={`url(#${uid}-rail)`}
            strokeWidth="2.2"
            strokeLinecap="round"
          />

          {/* Shirt 1 */}
          <g className="animate-shirt-sway-slow">
            <path
              d="M66,14 C66,8 72,8 72,14 L72,20 M52,32 L70,22 L88,32"
              fill="none"
              stroke={isDark ? '#93C5FD' : '#64748B'}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M52,32 L38,44 L44,72 L52,70 L53,116 L87,116 L88,70 L96,72 L102,44 L88,32 L78,28 L70,35 L62,28 Z"
              fill={`url(#${uid}-shirt-a)`}
              stroke={isDark ? 'rgba(147,197,253,0.45)' : 'rgba(37,99,235,0.28)'}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <line
              x1="70"
              y1="35"
              x2="70"
              y2="114"
              stroke={isDark ? 'rgba(37,99,235,0.3)' : 'rgba(37,99,235,0.22)'}
              strokeWidth="1"
            />
          </g>

          {/* Shirt 2 */}
          <g className="animate-shirt-sway-gentle" style={{ animationDelay: '-2.6s' }}>
            <path
              d="M148,14 C148,8 154,8 154,14 L154,20 M134,32 L152,22 L170,32"
              fill="none"
              stroke={isDark ? '#93C5FD' : '#64748B'}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M134,32 L120,44 L126,72 L134,70 L135,116 L169,116 L170,70 L178,72 L184,44 L170,32 L160,28 L152,35 L144,28 Z"
              fill={isDark ? 'rgba(219,234,254,0.88)' : 'rgba(219,234,254,0.75)'}
              stroke={isDark ? 'rgba(255,255,255,0.4)' : 'rgba(37,99,235,0.24)'}
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <line
              x1="152"
              y1="35"
              x2="152"
              y2="114"
              stroke="rgba(37,99,235,0.22)"
              strokeWidth="1"
            />
          </g>
        </svg>
      </div>
    );
  }

  const shirtFill = isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(219, 234, 254, 0.42)';
  const shirtAltFill = isDark ? 'rgba(147, 197, 253, 0.08)' : 'rgba(226, 232, 240, 0.45)';
  const strokeCol = isDark ? 'rgba(147, 197, 253, 0.24)' : 'rgba(59, 130, 246, 0.2)';
  const railCol = isDark ? 'rgba(147, 197, 253, 0.28)' : 'rgba(148, 163, 184, 0.32)';

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMin slice"
        className={`h-full w-full ${variant === 'showcase' ? 'opacity-90' : 'opacity-75'}`}
      >
        <defs>
          <linearGradient id={`${uid}-bg-shirt`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={isDark ? '#FFFFFF' : '#EFF6FF'} stopOpacity={isDark ? '0.14' : '0.85'} />
            <stop offset="65%" stopColor={isDark ? '#93C5FD' : '#DBEAFE'} stopOpacity={isDark ? '0.07' : '0.45'} />
            <stop offset="100%" stopColor={isDark ? '#060E21' : '#FFFFFF'} stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Minimalist brushed-silver valet rail */}
        <line
          x1="80"
          y1="42"
          x2="1360"
          y2="42"
          stroke={railCol}
          strokeWidth="1.6"
          strokeDasharray="6 4"
        />

        {/* Hanging Shirt 1 (Left) */}
        <g className="animate-shirt-sway-slow" style={{ transformOrigin: '240px 42px' }}>
          <path
            d="M236,42 C236,32 244,32 244,42 L244,54 M206,78 L240,56 L274,78"
            fill="none"
            stroke={railCol}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M206,78 L166,112 L182,196 L202,190 L205,310 L275,310 L278,190 L298,196 L314,112 L274,78 L254,68 L240,86 L226,68 Z"
            fill={`url(#${uid}-bg-shirt)`}
            stroke={strokeCol}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="240" y1="86" x2="240" y2="300" stroke={strokeCol} strokeWidth="0.9" />
        </g>

        {/* Hanging Shirt 2 (Center-Right) */}
        <g
          className="animate-shirt-sway-gentle"
          style={{ transformOrigin: '980px 42px', animationDelay: '-3.1s' }}
        >
          <path
            d="M976,42 C976,32 984,32 984,42 L984,54 M942,80 L980,56 L1018,80"
            fill="none"
            stroke={railCol}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M942,80 L898,118 L916,208 L938,202 L942,334 L1018,334 L1022,202 L1044,208 L1062,118 L1018,80 L996,70 L980,90 L964,70 Z"
            fill={shirtFill}
            stroke={strokeCol}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <line x1="980" y1="90" x2="980" y2="320" stroke={strokeCol} strokeWidth="0.9" />
        </g>

        {/* Hanging Shirt 3 (Far Right) */}
        <g
          className="animate-shirt-sway-slow"
          style={{ transformOrigin: '1220px 42px', animationDelay: '-1.5s' }}
        >
          <path
            d="M1216,42 C1216,32 1224,32 1224,42 L1224,54 M1188,76 L1220,56 L1252,76"
            fill="none"
            stroke={railCol}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M1188,76 L1152,108 L1166,184 L1186,178 L1188,286 L1252,286 L1254,178 L1274,184 L1288,108 L1252,76 L1234,68 L1220,84 L1206,68 Z"
            fill={shirtAltFill}
            stroke={strokeCol}
            strokeWidth="1.1"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
