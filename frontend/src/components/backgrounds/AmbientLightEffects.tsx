'use client';

export interface AmbientLightEffectsProps {
  tone?: 'dark' | 'light';
  variant?: 'hero' | 'ambient' | 'pricing' | 'water' | 'footer' | 'silver-mist' | 'booking';
  className?: string;
}

/**
 * Soft electric-blue, ice-blue, silver, and pure-white glowing ambient light gradients
 * that drift continuously while preserving crisp foreground readability.
 */
export function AmbientLightEffects({
  tone = 'dark',
  variant = 'hero',
  className = '',
}: AmbientLightEffectsProps) {
  if (variant === 'silver-mist') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="animate-ambient-a absolute -top-24 left-[8%] h-[28rem] w-[28rem] sm:h-[38rem] sm:w-[38rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(203, 213, 225, 0.42) 0%, rgba(219, 234, 254, 0.36) 45%, rgba(255, 255, 255, 0) 74%)',
          }}
        />
        <div
          className="animate-ambient-b absolute -bottom-24 right-[6%] h-[26rem] w-[26rem] sm:h-[36rem] sm:w-[36rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(96, 165, 250, 0.18) 0%, rgba(226, 232, 240, 0.34) 48%, rgba(255, 255, 255, 0) 75%)',
          }}
        />
        <div
          className="animate-soft-gradient absolute left-[28%] top-[20%] h-[60%] w-[50%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(191, 219, 254, 0.32) 48%, transparent 74%)',
          }}
        />
      </div>
    );
  }

  if (variant === 'booking') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="animate-soft-gradient absolute -left-[12%] top-[6%] h-[32rem] w-[32rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(219, 234, 254, 0.55) 0%, rgba(226, 232, 240, 0.32) 46%, transparent 74%)',
          }}
        />
        <div
          className="animate-ambient-b absolute right-[4%] top-[34%] h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(96, 165, 250, 0.16) 0%, rgba(191, 219, 254, 0.28) 48%, transparent 74%)',
          }}
        />
        <div
          className="animate-ambient-a absolute bottom-[-10%] left-[32%] h-[26rem] w-[26rem] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(203, 213, 225, 0.38) 0%, rgba(239, 246, 255, 0.35) 48%, transparent 75%)',
          }}
        />
      </div>
    );
  }
  if (variant === 'pricing') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="animate-soft-gradient absolute -inset-[18%] rounded-full blur-3xl"
          style={{
            background:
              tone === 'dark'
                ? 'radial-gradient(circle at 28% 35%, rgba(37, 99, 235, 0.38) 0%, rgba(96, 165, 250, 0.16) 36%, rgba(6, 14, 33, 0) 72%)'
                : 'radial-gradient(circle at 28% 35%, rgba(37, 99, 235, 0.16) 0%, rgba(96, 165, 250, 0.14) 38%, rgba(255, 255, 255, 0) 72%)',
          }}
        />
        <div
          className="animate-ambient-b absolute -right-[14%] -bottom-[20%] h-[85%] w-[68%] rounded-full blur-3xl"
          style={{
            background:
              tone === 'dark'
                ? 'radial-gradient(circle, rgba(96, 165, 250, 0.3) 0%, rgba(37, 99, 235, 0.12) 48%, transparent 75%)'
                : 'radial-gradient(circle, rgba(147, 197, 253, 0.32) 0%, rgba(37, 99, 235, 0.08) 52%, transparent 76%)',
          }}
        />
        <div
          className="animate-ambient-c absolute left-[24%] top-[12%] h-[58%] w-[52%] rounded-full blur-3xl"
          style={{
            background:
              tone === 'dark'
                ? 'radial-gradient(circle, rgba(255, 255, 255, 0.1) 0%, rgba(59, 130, 246, 0.18) 45%, transparent 72%)'
                : 'radial-gradient(circle, rgba(255, 255, 255, 0.85) 0%, rgba(191, 219, 254, 0.32) 48%, transparent 74%)',
          }}
        />
      </div>
    );
  }

  if (tone === 'dark') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      >
        <div
          className="animate-ambient-a absolute -top-32 right-[4%] h-[28rem] w-[28rem] sm:h-[38rem] sm:w-[38rem] rounded-full blur-3xl"
          style={{
            background:
              variant === 'footer'
                ? 'radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(96, 165, 250, 0.08) 48%, transparent 72%)'
                : 'radial-gradient(circle, rgba(59, 130, 246, 0.36) 0%, rgba(37, 99, 235, 0.16) 46%, transparent 72%)',
          }}
        />
        <div
          className="animate-ambient-b absolute -bottom-28 left-[6%] h-[24rem] w-[24rem] sm:h-[34rem] sm:w-[34rem] rounded-full blur-3xl"
          style={{
            background:
              variant === 'footer'
                ? 'radial-gradient(circle, rgba(96, 165, 250, 0.16) 0%, rgba(37, 99, 235, 0.06) 50%, transparent 74%)'
                : 'radial-gradient(circle, rgba(96, 165, 250, 0.3) 0%, rgba(37, 99, 235, 0.14) 45%, transparent 74%)',
          }}
        />
        {variant !== 'footer' && (
          <div
            className="animate-ambient-c absolute top-[22%] left-[38%] h-[22rem] w-[22rem] sm:h-[30rem] sm:w-[30rem] rounded-full blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 255, 255, 0.12) 0%, rgba(96, 165, 250, 0.18) 42%, transparent 72%)',
            }}
          />
        )}
      </div>
    );
  }

  // Light surface ambient electric-blue & pure-white glow
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="animate-ambient-a absolute -top-24 right-[6%] h-[26rem] w-[26rem] sm:h-[36rem] sm:w-[36rem] rounded-full blur-3xl"
        style={{
          background:
            variant === 'water'
              ? 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(147, 197, 253, 0.18) 46%, transparent 74%)'
              : 'radial-gradient(circle, rgba(37, 99, 235, 0.13) 0%, rgba(96, 165, 250, 0.14) 48%, transparent 74%)',
        }}
      />
      <div
        className="animate-ambient-b absolute -bottom-24 left-[2%] h-[24rem] w-[24rem] sm:h-[34rem] sm:w-[34rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(147, 197, 253, 0.28) 0%, rgba(59, 130, 246, 0.1) 50%, transparent 76%)',
        }}
      />
      <div
        className="animate-ambient-c absolute top-[35%] left-[36%] h-[20rem] w-[20rem] sm:h-[28rem] sm:w-[28rem] rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.9) 0%, rgba(191, 219, 254, 0.24) 48%, transparent 74%)',
        }}
      />
    </div>
  );
}
