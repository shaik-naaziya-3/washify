'use client';

import { AmbientLightEffects } from './AmbientLightEffects';
import { AnimatedLiquidWaves } from './AnimatedLiquidWaves';
import { FloatingWaterParticles } from './FloatingWaterParticles';
import { FlowingFabricCanvas } from './FlowingFabricCanvas';
import { ParallaxDepthLayer } from './ParallaxDepthLayer';

export type BackgroundPreset = 'hero' | 'services' | 'water' | 'pricing' | 'footer';

export interface SectionBackgroundProps {
  preset: BackgroundPreset;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Reusable background animation orchestrator for WASHIFY sections.
 * Always renders behind interactive content (`z-0 pointer-events-none`).
 */
export function SectionBackground({
  preset,
  tone,
  className = '',
}: SectionBackgroundProps) {
  const resolvedTone: 'dark' | 'light' =
    tone ?? (preset === 'hero' || preset === 'footer' ? 'dark' : 'light');

  if (preset === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden bg-[#060E21] ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={28} pointerStrength={18}>
          <AmbientLightEffects tone="dark" variant="hero" />
        </ParallaxDepthLayer>

        <FlowingFabricCanvas tone="dark" intensity="cinematic" interactive />

        <ParallaxDepthLayer scrollIntensity={16} pointerStrength={10}>
          <AnimatedLiquidWaves tone="dark" variant="hero" />
        </ParallaxDepthLayer>

        <FloatingWaterParticles tone="dark" density="high" interactive />

        {/* Editorial navy vignette scrims preserving crisp pure-white foreground contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#060E21]/85 via-[#0A1633]/25 to-[#060E21]/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#060E21]/78 via-[#0A1633]/30 to-transparent" />
      </div>
    );
  }

  if (preset === 'services') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={18} pointerStrength={12}>
          <AmbientLightEffects tone={resolvedTone} variant="ambient" />
        </ParallaxDepthLayer>
        <FlowingFabricCanvas tone={resolvedTone} intensity="subtle" interactive />
      </div>
    );
  }

  if (preset === 'water') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={20} pointerStrength={10}>
          <AmbientLightEffects tone={resolvedTone} variant="water" />
        </ParallaxDepthLayer>
        <AnimatedLiquidWaves tone={resolvedTone} variant="water" />
        <FloatingWaterParticles tone={resolvedTone} density="medium" interactive />
      </div>
    );
  }

  if (preset === 'pricing') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={18} pointerStrength={12}>
          <AmbientLightEffects tone={resolvedTone} variant="pricing" />
        </ParallaxDepthLayer>
        <AnimatedLiquidWaves tone={resolvedTone} variant="ambient" className="opacity-70" />
      </div>
    );
  }

  // Footer: subtle floating water particles + gentle deep-navy electric glow
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      <AmbientLightEffects tone="dark" variant="footer" />
      <FloatingWaterParticles tone="dark" density="low" interactive />
    </div>
  );
}
