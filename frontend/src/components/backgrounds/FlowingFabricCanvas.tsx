'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface FlowingFabricCanvasProps {
  tone?: 'dark' | 'light';
  intensity?: 'cinematic' | 'subtle' | 'veil';
  interactive?: boolean;
  className?: string;
}

interface SilkLayer {
  baseYRatio: number;
  amplitude: number;
  freq1: number;
  freq2: number;
  speed1: number;
  speed2: number;
  phase: number;
  thicknessRatio: number;
  fillAlpha: number;
  edgeAlpha: number;
  colorStop: 'white-blue' | 'electric' | 'ice' | 'silver';
  tiltRatio?: number;
}

const CINEMATIC_LAYERS: SilkLayer[] = [
  {
    baseYRatio: 0.24,
    amplitude: 56,
    freq1: 0.0022,
    freq2: 0.0041,
    speed1: 0.36,
    speed2: 0.24,
    phase: 0.2,
    thicknessRatio: 0.34,
    fillAlpha: 0.12,
    edgeAlpha: 0.24,
    colorStop: 'electric',
  },
  {
    baseYRatio: 0.38,
    amplitude: 68,
    freq1: 0.0018,
    freq2: 0.0036,
    speed1: 0.44,
    speed2: -0.28,
    phase: 1.4,
    thicknessRatio: 0.38,
    fillAlpha: 0.16,
    edgeAlpha: 0.34,
    colorStop: 'white-blue',
  },
  {
    baseYRatio: 0.5,
    amplitude: 74,
    freq1: 0.0025,
    freq2: 0.0049,
    speed1: -0.34,
    speed2: 0.31,
    phase: 2.7,
    thicknessRatio: 0.42,
    fillAlpha: 0.14,
    edgeAlpha: 0.3,
    colorStop: 'ice',
  },
  {
    baseYRatio: 0.62,
    amplitude: 64,
    freq1: 0.002,
    freq2: 0.0044,
    speed1: 0.52,
    speed2: 0.22,
    phase: 3.9,
    thicknessRatio: 0.36,
    fillAlpha: 0.18,
    edgeAlpha: 0.38,
    colorStop: 'white-blue',
  },
  {
    baseYRatio: 0.74,
    amplitude: 52,
    freq1: 0.0027,
    freq2: 0.0052,
    speed1: -0.42,
    speed2: -0.26,
    phase: 5.1,
    thicknessRatio: 0.32,
    fillAlpha: 0.13,
    edgeAlpha: 0.26,
    colorStop: 'electric',
  },
  {
    baseYRatio: 0.85,
    amplitude: 44,
    freq1: 0.0024,
    freq2: 0.0039,
    speed1: 0.38,
    speed2: 0.19,
    phase: 0.9,
    thicknessRatio: 0.28,
    fillAlpha: 0.11,
    edgeAlpha: 0.22,
    colorStop: 'ice',
  },
];

const SUBTLE_LAYERS: SilkLayer[] = [
  {
    baseYRatio: 0.24,
    amplitude: 44,
    freq1: 0.002,
    freq2: 0.0038,
    speed1: 0.34,
    speed2: 0.19,
    phase: 0.6,
    thicknessRatio: 0.34,
    fillAlpha: 0.14,
    edgeAlpha: 0.22,
    colorStop: 'electric',
  },
  {
    baseYRatio: 0.48,
    amplitude: 54,
    freq1: 0.0023,
    freq2: 0.0042,
    speed1: -0.3,
    speed2: 0.24,
    phase: 2.3,
    thicknessRatio: 0.38,
    fillAlpha: 0.16,
    edgeAlpha: 0.24,
    colorStop: 'silver',
  },
  {
    baseYRatio: 0.72,
    amplitude: 42,
    freq1: 0.0019,
    freq2: 0.0035,
    speed1: 0.38,
    speed2: -0.18,
    phase: 4.1,
    thicknessRatio: 0.32,
    fillAlpha: 0.13,
    edgeAlpha: 0.2,
    colorStop: 'ice',
  },
];

const VEIL_LAYERS: SilkLayer[] = [
  {
    baseYRatio: 0.2,
    amplitude: 50,
    freq1: 0.0017,
    freq2: 0.0034,
    speed1: 0.28,
    speed2: 0.18,
    phase: 0.4,
    thicknessRatio: 0.38,
    fillAlpha: 0.15,
    edgeAlpha: 0.22,
    colorStop: 'silver',
    tiltRatio: -0.06,
  },
  {
    baseYRatio: 0.4,
    amplitude: 62,
    freq1: 0.0021,
    freq2: 0.004,
    speed1: -0.32,
    speed2: 0.22,
    phase: 1.9,
    thicknessRatio: 0.42,
    fillAlpha: 0.17,
    edgeAlpha: 0.26,
    colorStop: 'ice',
    tiltRatio: 0.05,
  },
  {
    baseYRatio: 0.62,
    amplitude: 56,
    freq1: 0.0024,
    freq2: 0.0046,
    speed1: 0.35,
    speed2: -0.2,
    phase: 3.4,
    thicknessRatio: 0.4,
    fillAlpha: 0.16,
    edgeAlpha: 0.24,
    colorStop: 'electric',
    tiltRatio: -0.04,
  },
  {
    baseYRatio: 0.82,
    amplitude: 46,
    freq1: 0.0018,
    freq2: 0.0036,
    speed1: -0.26,
    speed2: 0.16,
    phase: 5.0,
    thicknessRatio: 0.32,
    fillAlpha: 0.14,
    edgeAlpha: 0.2,
    colorStop: 'silver',
    tiltRatio: 0.04,
  },
];

/**
 * Lightweight 2D Canvas flowing silk/fabric background.
 * Renders multi-layered sinusoidal silk folds with specular crests and optional pointer draft.
 * Pauses automatically when offscreen and renders a serene static frame for reduced motion.
 */
export function FlowingFabricCanvas({
  tone = 'dark',
  intensity = 'cinematic',
  interactive = true,
  className = '',
}: FlowingFabricCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { shouldAnimate, isMobile, hasCoarsePointer } = useReducedMotionConfig();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const layers =
      intensity === 'cinematic'
        ? CINEMATIC_LAYERS
        : intensity === 'veil'
        ? VEIL_LAYERS
        : SUBTLE_LAYERS;
    const pointerTarget = { x: 0.5, y: 0.5, active: false };
    const pointerCurrent = { x: 0.5, y: 0.5 };

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let frameId = 0;

    const updateSize = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    updateSize();

    const resizeObserver = new ResizeObserver(updateSize);
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    visibilityObserver.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (!interactive || hasCoarsePointer) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerTarget.x = (e.clientX - rect.left) / rect.width;
      pointerTarget.y = (e.clientY - rect.top) / rect.height;
      pointerTarget.active = true;
    };

    if (interactive && !hasCoarsePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const startTime = performance.now();

    const drawFrame = (timeSec: number) => {
      if (!width || !height) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.04;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.04;

      const step = isMobile ? 28 : 18;
      const ampScale = isMobile ? 0.72 : 1;

      for (let i = 0; i < layers.length; i++) {
        const layer = layers[i];
        const baseY = height * layer.baseYRatio;
        const ribbonHeight = Math.max(120, height * layer.thicknessRatio);
        const amp = layer.amplitude * ampScale;

        const points: Array<{ x: number; y: number }> = [];
        for (let x = -step; x <= width + step * 2; x += step) {
          const nx = x / width;
          const wave1 = Math.sin(x * layer.freq1 + timeSec * layer.speed1 + layer.phase);
          const wave2 = Math.cos(x * layer.freq2 - timeSec * layer.speed2 + layer.phase * 1.7);
          const wave3 = Math.sin(nx * Math.PI * 2.2 + timeSec * 0.18 + i);

          let pointerInfluence = 0;
          if (interactive && !hasCoarsePointer && pointerTarget.active) {
            const dx = nx - pointerCurrent.x;
            const dy = layer.baseYRatio - pointerCurrent.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            pointerInfluence = Math.exp(-dist * 4.5) * (pointerCurrent.y - 0.5) * 48;
          }

          const tiltOffset = (layer.tiltRatio ?? 0) * height * (nx - 0.5);
          const y =
            baseY +
            tiltOffset +
            (wave1 * 0.55 + wave2 * 0.3 + wave3 * 0.15) * amp +
            pointerInfluence;
          points.push({ x, y });
        }

        const gradient = ctx.createLinearGradient(0, baseY - amp, 0, baseY + ribbonHeight);
        if (tone === 'dark') {
          if (layer.colorStop === 'white-blue') {
            gradient.addColorStop(0, `rgba(255, 255, 255, ${layer.fillAlpha * 0.9})`);
            gradient.addColorStop(0.28, `rgba(147, 197, 253, ${layer.fillAlpha * 0.85})`);
            gradient.addColorStop(0.68, `rgba(37, 99, 235, ${layer.fillAlpha * 0.55})`);
            gradient.addColorStop(1, 'rgba(6, 14, 33, 0)');
          } else if (layer.colorStop === 'ice') {
            gradient.addColorStop(0, `rgba(191, 219, 254, ${layer.fillAlpha})`);
            gradient.addColorStop(0.4, `rgba(59, 130, 246, ${layer.fillAlpha * 0.7})`);
            gradient.addColorStop(1, 'rgba(6, 14, 33, 0)');
          } else {
            gradient.addColorStop(0, `rgba(96, 165, 250, ${layer.fillAlpha})`);
            gradient.addColorStop(0.45, `rgba(37, 99, 235, ${layer.fillAlpha * 0.75})`);
            gradient.addColorStop(1, 'rgba(6, 14, 33, 0)');
          }
        } else if (layer.colorStop === 'silver') {
          gradient.addColorStop(0, `rgba(203, 213, 225, ${layer.fillAlpha * 1.15})`);
          gradient.addColorStop(0.32, `rgba(219, 234, 254, ${layer.fillAlpha * 1.05})`);
          gradient.addColorStop(0.72, `rgba(241, 245, 249, ${layer.fillAlpha * 0.85})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        } else if (layer.colorStop === 'ice') {
          gradient.addColorStop(0, `rgba(191, 219, 254, ${layer.fillAlpha * 1.1})`);
          gradient.addColorStop(0.38, `rgba(226, 232, 240, ${layer.fillAlpha * 0.95})`);
          gradient.addColorStop(0.78, `rgba(239, 246, 255, ${layer.fillAlpha * 0.7})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        } else {
          gradient.addColorStop(0, `rgba(96, 165, 250, ${layer.fillAlpha * 0.82})`);
          gradient.addColorStop(0.35, `rgba(191, 219, 254, ${layer.fillAlpha * 0.9})`);
          gradient.addColorStop(0.75, `rgba(226, 232, 240, ${layer.fillAlpha * 0.65})`);
          gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }

        // Fill flowing silk body
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let p = 1; p < points.length - 1; p++) {
          const xc = (points[p].x + points[p + 1].x) * 0.5;
          const yc = (points[p].y + points[p + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[p].x, points[p].y, xc, yc);
        }
        ctx.lineTo(width + step, height + 20);
        ctx.lineTo(-step, height + 20);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        // Specular silk crest edge
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let p = 1; p < points.length - 1; p++) {
          const xc = (points[p].x + points[p + 1].x) * 0.5;
          const yc = (points[p].y + points[p + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[p].x, points[p].y, xc, yc);
        }
        const edgeGrad = ctx.createLinearGradient(0, 0, width, 0);
        if (tone === 'dark') {
          edgeGrad.addColorStop(0, 'rgba(96, 165, 250, 0)');
          edgeGrad.addColorStop(0.28, `rgba(147, 197, 253, ${layer.edgeAlpha})`);
          edgeGrad.addColorStop(0.55, `rgba(255, 255, 255, ${layer.edgeAlpha * 1.15})`);
          edgeGrad.addColorStop(0.82, `rgba(96, 165, 250, ${layer.edgeAlpha * 0.9})`);
          edgeGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        } else {
          edgeGrad.addColorStop(0, 'rgba(37, 99, 235, 0)');
          edgeGrad.addColorStop(0.35, `rgba(37, 99, 235, ${layer.edgeAlpha})`);
          edgeGrad.addColorStop(0.65, `rgba(96, 165, 250, ${layer.edgeAlpha * 1.1})`);
          edgeGrad.addColorStop(1, 'rgba(37, 99, 235, 0)');
        }
        ctx.strokeStyle = edgeGrad;
        ctx.lineWidth = tone === 'dark' ? 1.35 : 1.05;
        ctx.stroke();
      }
    };

    if (!shouldAnimate) {
      drawFrame(1.5);
    } else {
      const loop = () => {
        frameId = requestAnimationFrame(loop);
        if (!isVisible) return;
        const elapsed = (performance.now() - startTime) * 0.001;
        drawFrame(elapsed);
      };
      loop();
    }

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (interactive && !hasCoarsePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, [tone, intensity, interactive, shouldAnimate, isMobile, hasCoarsePointer]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
