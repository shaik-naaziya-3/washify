'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

/**
 * Lightweight WebGL ambient silk-ripple & water-mist particle layer.
 * Uses a single low-poly plane shader + 56 soft particles, capped DPR <= 1.5,
 * and automatically unmounts on mobile or prefers-reduced-motion.
 */
export function SilkWaterCanvas({ className = '' }: { className?: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { shouldEnableHeavyVisuals } = useReducedMotionConfig();

  useEffect(() => {
    if (!shouldEnableHeavyVisuals || !containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.2);

    // Translucent floating silk veil
    const silkGeometry = new THREE.PlaneGeometry(11, 6.4, 44, 28);
    const silkMaterial = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uPointer: { value: new THREE.Vector2(0, 0) },
      },
      vertexShader: `
        uniform float uTime;
        uniform vec2 uPointer;
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          vUv = uv;
          vec3 pos = position;
          float waveA = sin(pos.x * 0.85 + uTime * 0.42) * 0.24;
          float waveB = cos(pos.y * 1.15 - uTime * 0.34) * 0.16;
          float ripple = sin(length(pos.xy - uPointer * 2.2) * 2.1 - uTime * 1.1) * 0.08;
          pos.z += waveA + waveB + ripple;
          vElevation = pos.z;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying float vElevation;

        void main() {
          float edgeFade = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x)
                         * smoothstep(0.0, 0.32, vUv.y) * smoothstep(1.0, 0.68, vUv.y);
          float sheen = smoothstep(-0.22, 0.36, vElevation);
          vec3 pureWhite = vec3(1.0, 1.0, 1.0);
          vec3 electricBlue = vec3(0.145, 0.388, 0.922);
          vec3 color = mix(electricBlue, pureWhite, sheen);
          float alpha = edgeFade * (0.045 + sheen * 0.11);
          gl_FragColor = vec4(color, alpha);
        }
      `,
    });

    const silkMesh = new THREE.Mesh(silkGeometry, silkMaterial);
    silkMesh.rotation.x = -0.18;
    silkMesh.position.y = 0.25;
    scene.add(silkMesh);

    // Subtle water-mist micro particles
    const particleCount = 56;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 9.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 1.8;
      speeds[i] = 0.18 + Math.random() * 0.28;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particleMaterial = new THREE.PointsMaterial({
      color: 0x60a5fa,
      size: 0.038,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const pointerTarget = new THREE.Vector2(0, 0);
    const onPointerMove = (e: PointerEvent) => {
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const startTime = performance.now();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const elapsed = (performance.now() - startTime) * 0.001;
      silkMaterial.uniforms.uTime.value = elapsed;
      silkMaterial.uniforms.uPointer.value.lerp(pointerTarget, 0.04);

      const posAttr = particleGeometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + speeds[i] * 0.004;
        const x = posAttr.getX(i) + Math.sin(elapsed * 0.4 + i) * 0.0008;
        if (y > 2.8) y = -2.8;
        posAttr.setXY(i, x, y);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      silkGeometry.dispose();
      silkMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [shouldEnableHeavyVisuals]);

  if (!shouldEnableHeavyVisuals) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-10 ${className}`}
    />
  );
}
