'use client';

import { AmbientLightEffects } from './AmbientLightEffects';
import { AnimatedLiquidWaves } from './AnimatedLiquidWaves';
import { FloatingWaterParticles } from './FloatingWaterParticles';
import { FlowingFabricCanvas } from './FlowingFabricCanvas';
import { ParallaxDepthLayer } from './ParallaxDepthLayer';
import {
  DeliveryConciergeAnimation,
  FoldingTowelSequence,
  HangingShirtsSway,
  IroningSteamAnimation,
  WashingDrumAnimation,
} from '@/components/laundry';

export type BackgroundPreset =
  | 'hero'
  | 'manifesto'
  | 'services'
  | 'water'
  | 'metrics'
  | 'pricing'
  | 'testimonials'
  | 'booking'
  | 'footer';

export interface SectionBackgroundProps {
  preset: BackgroundPreset;
  tone?: 'dark' | 'light';
  className?: string;
}

/**
 * Reusable background animation orchestrator for WASHIFY sections.
 * Always renders behind interactive content (`z-0 pointer-events-none`)
 * with soft boundary feathering for seamless transitions between sections.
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

  if (preset === 'manifesto') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={16} pointerStrength={10}>
          <AmbientLightEffects tone="light" variant="silver-mist" />
        </ParallaxDepthLayer>
        <FlowingFabricCanvas tone="light" intensity="veil" interactive />
        <HangingShirtsSway tone="light" variant="background" className="opacity-55" />
        <IroningSteamAnimation tone="light" variant="background" />
        <FloatingWaterParticles tone="light" density="low" interactive />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F4F8FF]/65 to-transparent" />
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
        {resolvedTone === 'light' && (
          <>
            <HangingShirtsSway tone="light" variant="background" className="opacity-35" />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F4F8FF]/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F4F8FF]/70 to-transparent" />
          </>
        )}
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
        <WashingDrumAnimation
          tone={resolvedTone}
          variant="background"
          className="absolute -left-24 top-1/2 -translate-y-1/2"
        />
        <AnimatedLiquidWaves tone={resolvedTone} variant="water" />
        <FloatingWaterParticles tone={resolvedTone} density="medium" interactive />
        {resolvedTone === 'light' && (
          <>
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F4F8FF]/65 to-transparent" />
          </>
        )}
      </div>
    );
  }

  if (preset === 'metrics') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={12} pointerStrength={8}>
          <AmbientLightEffects tone="light" variant="silver-mist" />
        </ParallaxDepthLayer>
        <DeliveryConciergeAnimation tone="light" variant="background" />
        <FloatingWaterParticles tone="light" density="low" interactive />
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
        <AnimatedLiquidWaves tone={resolvedTone} variant="ambient" className="opacity-75" />
        {resolvedTone === 'light' && (
          <>
            <FoldingTowelSequence tone="light" variant="background" />
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#F4F8FF]/65 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/65 to-transparent" />
          </>
        )}
      </div>
    );
  }

  if (preset === 'testimonials') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={16} pointerStrength={10}>
          <AmbientLightEffects tone="light" variant="silver-mist" />
        </ParallaxDepthLayer>
        <HangingShirtsSway tone="light" variant="background" className="opacity-45" />
        <AnimatedLiquidWaves tone="light" variant="silk-mist" className="opacity-85" />
        <FloatingWaterParticles tone="light" density="low" interactive />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#F4F8FF]/65 to-transparent" />
      </div>
    );
  }

  if (preset === 'booking') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
      >
        <ParallaxDepthLayer scrollIntensity={14} pointerStrength={8}>
          <AmbientLightEffects tone="light" variant="booking" />
        </ParallaxDepthLayer>
        <FlowingFabricCanvas tone="light" intensity="subtle" interactive />
        <DeliveryConciergeAnimation tone="light" variant="background" />
        <AnimatedLiquidWaves tone="light" variant="silk-mist" className="opacity-65" />
        <FloatingWaterParticles tone="light" density="low" interactive />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/75 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white/75 to-transparent" />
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
