import { useId } from 'react';
import { cn } from '@/src/lib/utils';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  animated?: boolean;
  className?: string;
}

/**
 * Proprietary geometric monogram & wordmark for LIFE DEVTECH.
 * Built on precision 45-degree engineering chamfers and LD Red (#E31C2D).
 * Preserves exact geometry while providing a subtle GPU-accelerated SVG entrance & light sweep.
 */
export function BrandMark({
  variant = 'light',
  compact = false,
  animated = true,
  className,
}: BrandMarkProps) {
  const isDarkBg = variant === 'dark';
  const uid = useId().replace(/:/g, '');
  const clipId = `ld-clip-${uid}`;
  const gradId = `ld-sheen-${uid}`;

  return (
    <span
      className={cn(
        'ld-brand-mark inline-flex items-center gap-3 whitespace-nowrap shrink-0',
        className
      )}
    >
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={cn('shrink-0', animated && 'ld-anim-svg')}
      >
        <defs>
          <clipPath id={clipId}>
            <path d="M3 3H25L33 11V33H11L3 25V3Z" />
          </clipPath>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Structural chamfered frame */}
        <path
          d="M3 3H25L33 11V33H11L3 25V3Z"
          fill={isDarkBg ? '#121216' : '#09090B'}
          stroke={isDarkBg ? '#27272A' : '#09090B'}
          strokeWidth="1.5"
          className={animated ? 'ld-anim-frame' : undefined}
        />

        {/* L structural beam */}
        <path
          d="M10 10V25H19V21.5H13.8V10H10Z"
          fill="#FFFFFF"
          className={animated ? 'ld-anim-l' : undefined}
        />

        {/* D precision node & crimson engineering accent */}
        <g className={animated ? 'ld-anim-d' : undefined}>
          <path
            d="M19 10H23.5C25.9 10 27.5 11.7 27.5 14.5V20.5C27.5 23.3 25.9 25 23.5 25H21V21.5H22.8C23.7 21.5 24 21 24 20V15C24 14 23.7 13.5 22.8 13.5H19V10Z"
            fill="#E31C2D"
          />
          <rect x="27" y="4" width="5" height="5" fill="#E31C2D" />
        </g>

        {/* Single discreet light sweep clipped cleanly to chamfered emblem */}
        {animated && (
          <g clipPath={`url(#${clipId})`} pointerEvents="none">
            <polygon
              points="10,-4 22,-4 10,40 -2,40"
              fill={`url(#${gradId})`}
              className="ld-anim-sweep"
            />
            <polygon
              points="10,-4 22,-4 10,40 -2,40"
              fill={`url(#${gradId})`}
              className="ld-hover-sweep opacity-0"
            />
          </g>
        )}
      </svg>

      {!compact && (
        <span
          className={cn(
            'font-display font-extrabold text-[17px] tracking-tight leading-none whitespace-nowrap shrink-0',
            isDarkBg ? 'text-white' : 'text-dark'
          )}
        >
          LIFE <span className="text-primary">DEVTECH</span>
        </span>
      )}
    </span>
  );
}
