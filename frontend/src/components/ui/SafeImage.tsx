'use client';

import Image, { ImageProps } from 'next/image';
import { useState } from 'react';

interface SafeImageProps extends Omit<ImageProps, 'src'> {
  src: string;
  fallbackSrc?: string;
}

export function SafeImage({
  src,
  fallbackSrc = '/images/hero-silk-poster.jpg',
  alt,
  className = '',
  ...props
}: SafeImageProps) {
  const [errorState, setErrorState] = useState<{
    forSrc: string;
    stage: 'none' | 'fallback' | 'failed';
  }>({ forSrc: src, stage: 'none' });

  const stage = errorState.forSrc === src ? errorState.stage : 'none';

  if (stage === 'failed') {
    return (
      <div
        role="img"
        aria-label={alt}
        className="h-full w-full bg-gradient-to-br from-[#DBEAFE] via-[#F4F8FF] to-[#93C5FD]"
      />
    );
  }

  const activeSrc = stage === 'fallback' ? fallbackSrc : src;

  return (
    <Image
      {...props}
      src={activeSrc}
      alt={alt}
      className={`object-cover ${className}`}
      onError={() => {
        if (stage === 'none' && src !== fallbackSrc) {
          setErrorState({ forSrc: src, stage: 'fallback' });
        } else {
          setErrorState({ forSrc: src, stage: 'failed' });
        }
      }}
    />
  );
}
