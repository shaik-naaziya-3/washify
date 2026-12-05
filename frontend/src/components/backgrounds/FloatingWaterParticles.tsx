'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

export interface FloatingWaterParticlesProps {
  tone?: 'dark' | 'light';
  density?: 'low' | 'medium' | 'high';
  interactive?: boolean;
  className?: string;
}

interface WaterParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  opacity: number;
  depth: 0 | 1 | 2; // 0 = far, 1 = mid, 2 = near (soft bokeh)
  tint: 'white' | 'electric' | 'ice' | 'silver';
}

const DENSITY_COUNT: Record<NonNullable<FloatingWaterParticlesProps['density']>, number> = {
  low: 26,
  medium: 42,
  high: 64,
};

/**
 * Reusable 2D Canvas floating translucent water particle field.
 * Particles rise continuously with varied sizes, speeds, opacity, and depth blur.
 * Works on desktop and mobile, pauses offscreen, and respects prefers-reduced-motion.
 */
export function FloatingWaterParticles({
  tone = 'dark',
  density = 'medium',
  interactive = true,
  className = '',
}: FloatingWaterParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { shouldAnimate, isMobile, hasCoarsePointer } = useReducedMotionConfig();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let frameId = 0;

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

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

    const baseCount = DENSITY_COUNT[density];
    const count = isMobile ? Math.max(14, Math.round(baseCount * 0.58)) : baseCount;

    const particles: WaterParticle[] = Array.from({ length: count }, (_, idx) => {
      const depth = (idx % 3) as 0 | 1 | 2;
      const radius =
        depth === 0
          ? 1.2 + Math.random() * 1.6
          : depth === 1
          ? 2.6 + Math.random() * 3.0
          : 5.5 + Math.random() * 6.5;

      const speedY =
        depth === 0
          ? 10 + Math.random() * 10
          : depth === 1
          ? 18 + Math.random() * 16
          : 26 + Math.random() * 20;

      const opacity =
        depth === 0
          ? 0.24 + Math.random() * 0.22
          : depth === 1
          ? 0.22 + Math.random() * 0.25
          : 0.14 + Math.random() * 0.18;

      const tints: WaterParticle['tint'][] = ['white', 'electric', 'ice', 'silver'];
      return {
        x: Math.random() * (width || 1200),
        y: Math.random() * (height || 700),
        radius,
        speedY,
        swayAmp: 8 + Math.random() * 18,
        swayFreq: 0.35 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2,
        opacity,
        depth,
        tint: tints[idx % tints.length],
      };
    });

    const resizeObserver = new ResizeObserver(() => {
      const prevW = width || 1200;
      const prevH = height || 700;
      updateSize();
      if (width && height) {
        for (const p of particles) {
          p.x = (p.x / prevW) * width;
          p.y = (p.y / prevH) * height;
        }
      }
    });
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
      pointer.targetX = ((e.clientX / window.innerWidth) * 2 - 1) * 18;
      pointer.targetY = ((e.clientY / window.innerHeight) * 2 - 1) * 12;
    };

    if (interactive && !hasCoarsePointer) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
    }

    const getRgb = (tint: WaterParticle['tint']) => {
      if (tone === 'dark') {
        if (tint === 'white') return '255, 255, 255';
        if (tint === 'ice') return '147, 197, 253';
        if (tint === 'silver') return '203, 213, 225';
        return '59, 130, 246';
      }
      if (tint === 'white') return '96, 165, 250';
      if (tint === 'ice') return '147, 197, 253';
      if (tint === 'silver') return '148, 163, 184';
      return '37, 99, 235';
    };

    const renderParticles = (dt: number, elapsed: number) => {
      if (!width || !height) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (dt > 0) {
          p.y -= p.speedY * dt;
          if (p.y < -p.radius * 3) {
            p.y = height + p.radius * 3;
            p.x = Math.random() * width;
          }
        }

        const depthFactor = p.depth === 0 ? 0.35 : p.depth === 1 ? 0.7 : 1.15;
        const swayX = Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;
        const drawX = p.x + swayX + pointer.x * depthFactor;
        const drawY = p.y + pointer.y * depthFactor * 0.6;
        const rgb = getRgb(p.tint);

        // Soft outer radial bokeh / blur halo
        const haloRadius = p.depth === 2 ? p.radius * 2.4 : p.depth === 1 ? p.radius * 1.9 : p.radius * 1.5;
        const grad = ctx.createRadialGradient(drawX, drawY, 0, drawX, drawY, haloRadius);
        const alphaMult = tone === 'dark' ? 1 : 0.72;

        grad.addColorStop(0, `rgba(${rgb}, ${p.opacity * alphaMult})`);
        grad.addColorStop(0.45, `rgba(${rgb}, ${p.opacity * 0.55 * alphaMult})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.beginPath();
        ctx.arc(drawX, drawY, haloRadius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Subtle water droplet rim & specular highlight on mid/near droplets
        if (p.depth >= 1) {
          ctx.beginPath();
          ctx.arc(drawX, drawY, p.radius * 0.78, 0, Math.PI * 2);
          ctx.strokeStyle =
            tone === 'dark'
              ? `rgba(255, 255, 255, ${p.opacity * 0.42})`
              : `rgba(37, 99, 235, ${p.opacity * 0.32})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();

          // Tiny specular reflection glint
          ctx.beginPath();
          ctx.arc(
            drawX - p.radius * 0.24,
            drawY - p.radius * 0.24,
            Math.max(0.8, p.radius * 0.2),
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(255, 255, 255, ${tone === 'dark' ? p.opacity * 0.9 : p.opacity * 0.85})`;
          ctx.fill();
        }
      }
    };

    if (!shouldAnimate) {
      renderParticles(0, 0.5);
    } else {
      let lastTime = performance.now();
      const startTime = lastTime;
      const animate = () => {
        frameId = requestAnimationFrame(animate);
        const now = performance.now();
        const dt = Math.min((now - lastTime) * 0.001, 0.05);
        lastTime = now;
        if (!isVisible) return;
        renderParticles(dt, (now - startTime) * 0.001);
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      if (interactive && !hasCoarsePointer) {
        window.removeEventListener('pointermove', onPointerMove);
      }
    };
  }, [tone, density, interactive, shouldAnimate, isMobile, hasCoarsePointer]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
