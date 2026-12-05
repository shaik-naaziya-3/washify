'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ReactNode, useRef, useState } from 'react';
import { useReducedMotionConfig } from '@/hooks/useReducedMotionConfig';

interface MagneticButtonProps {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: 'primary' | 'glass' | 'dark' | 'outline' | 'electric';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
  fullWidth?: boolean;
}

export function MagneticButton({
  href,
  onClick,
  children,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
  fullWidth = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const { prefersReducedMotion, isMobile } = useReducedMotionConfig();

  const variantClasses: Record<NonNullable<MagneticButtonProps['variant']>, string> = {
    primary:
      'bg-[#FFFFFF] text-[#0A1633] hover:bg-[#EFF6FF] shadow-[0_12px_36px_rgba(37,99,235,0.28)]',
    glass:
      'bg-white/10 text-[#FFFFFF] border border-[#60A5FA]/35 backdrop-blur-md hover:bg-[#2563EB]/25 hover:border-[#60A5FA]/70',
    dark:
      'bg-[#0A1633] text-[#FFFFFF] hover:bg-[#2563EB] shadow-[0_12px_30px_rgba(6,14,33,0.2)]',
    outline:
      'bg-transparent text-[#0A1633] border border-[#0A1633]/20 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#F4F8FF]',
    electric:
      'bg-[#2563EB] text-[#FFFFFF] hover:bg-[#1D4ED8] shadow-[0_12px_36px_rgba(37,99,235,0.34)]',
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || isMobile || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const y = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    setOffset({ x, y });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const baseStyles = `group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-sm font-medium tracking-[0.06em] uppercase transition-colors duration-300 ${variantClasses[variant]} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} ${className}`;

  const innerContent = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: 'spring', stiffness: 280, damping: 20, mass: 0.4 }}
      className={fullWidth || className.includes('w-full') ? 'block w-full' : 'inline-block'}
    >
      {href ? (
        <Link href={href} className={baseStyles}>
          {innerContent}
        </Link>
      ) : (
        <button type={type} onClick={onClick} disabled={disabled} className={baseStyles}>
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
