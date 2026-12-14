import { useState } from 'react';
import { cn } from '@/src/lib/utils';

interface ResilientImageProps {
  src?: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  imgClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className,
  imgClassName,
}: ResilientImageProps) {
  const [failedSrc, setFailedSrc] = useState<string>();

  if (!src || failedSrc === src) {
    return (
      <div
        className={cn(
          'relative flex items-center justify-center bg-graphite text-white overflow-hidden arch-grid-dark p-6',
          className
        )}
        role="img"
        aria-label={alt}
      >
        <div className="relative z-10 flex flex-col items-center text-center gap-3">
          <svg
            width="32"
            height="32"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path d="M4 4H26L32 10V32H10L4 26V4Z" stroke="#3F3F46" strokeWidth="1.5" />
            <path d="M12 12H24V24H12V12Z" stroke="#E31C2D" strokeWidth="1.5" />
          </svg>
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400 max-w-[220px]">
            {fallbackTitle || alt}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('relative overflow-hidden bg-dark-muted arch-grid-dark', className)}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        decoding="async"
        onError={() => setFailedSrc(src)}
        className={cn('w-full h-full object-cover', imgClassName)}
      />
    </div>
  );
}
