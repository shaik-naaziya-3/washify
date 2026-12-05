'use client';

import { useEffect, useState } from 'react';

export interface MotionCapabilities {
  prefersReducedMotion: boolean;
  isMobile: boolean;
  hasCoarsePointer: boolean;
  saveData: boolean;
  shouldAnimate: boolean;
  shouldEnableHeavyVisuals: boolean;
}

export function useReducedMotionConfig(): MotionCapabilities {
  const [state, setState] = useState<MotionCapabilities>({
    prefersReducedMotion: false,
    isMobile: false,
    hasCoarsePointer: false,
    saveData: false,
    shouldAnimate: true,
    shouldEnableHeavyVisuals: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const saveData = Boolean(conn?.saveData);

    const update = () => {
      const prefersReducedMotion = motionQuery.matches;
      const isMobile = mobileQuery.matches;
      const hasCoarsePointer = pointerQuery.matches;
      setState({
        prefersReducedMotion,
        isMobile,
        hasCoarsePointer,
        saveData,
        shouldAnimate: !prefersReducedMotion,
        shouldEnableHeavyVisuals: !prefersReducedMotion && !isMobile && !saveData,
      });
    };

    update();
    motionQuery.addEventListener('change', update);
    mobileQuery.addEventListener('change', update);
    pointerQuery.addEventListener('change', update);

    return () => {
      motionQuery.removeEventListener('change', update);
      mobileQuery.removeEventListener('change', update);
      pointerQuery.removeEventListener('change', update);
    };
  }, []);

  return state;
}
