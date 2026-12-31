import type { ReactNode } from 'react';

interface HighlightBlockProps {
  children: ReactNode;
  variant?: 'white' | 'graphite' | 'cobalt' | 'black';
  className?: string;
  initialScale?: number;
}

const variantClasses: Record<NonNullable<HighlightBlockProps['variant']>, { bg: string; text: string }> = {
  white: { bg: 'bg-white', text: 'text-black' },
  graphite: { bg: 'bg-[#3A3D42]', text: 'text-white' },
  cobalt: { bg: 'bg-[#2F5BFF]', text: 'text-white' },
  black: { bg: 'bg-black', text: 'text-white' },
};

export function HighlightBlock({
  children,
  variant = 'white',
  className = '',
  initialScale = 0,
}: HighlightBlockProps) {
  const styles = variantClasses[variant];
  return (
    <span className={`relative inline-block align-baseline px-[0.16em] py-[0.02em] -mx-[0.04em] ${className}`}>
      <span
        aria-hidden="true"
        data-highlight-wipe
        className={`highlight-wipe-bg absolute inset-0 ${styles.bg} origin-left pointer-events-none`}
        style={{ transform: `scaleX(${initialScale})` }}
      />
      <span className={`relative z-10 ${styles.text}`}>{children}</span>
    </span>
  );
}
