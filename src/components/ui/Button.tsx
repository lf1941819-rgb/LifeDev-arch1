import * as React from 'react';
import { forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/src/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'outline-dark' | 'ghost' | 'danger' | 'destructive' | 'default' | 'link';
  size?: 'sm' | 'md' | 'lg' | 'icon' | 'default';
  isLoading?: boolean;
  asChild?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, asChild, type = 'button', ...props }, ref) => {
    const Component = asChild ? Slot : 'button';
    const variants = {
      primary:
        'bg-primary text-white hover:bg-primary-hover border border-primary hover:border-primary-hover shadow-[var(--shadow-subtle)]',
      secondary:
        'bg-dark text-white hover:bg-dark-muted border border-dark',
      outline:
        'bg-transparent border border-surface-border text-dark hover:border-dark/40 hover:bg-surface-low',
      'outline-dark':
        'bg-transparent border border-graphite-border text-white hover:border-zinc-500 hover:bg-white/5',
      ghost:
        'bg-transparent border border-transparent text-dark hover:bg-surface-low',
      link: 'text-primary underline-offset-4 hover:underline',
      danger:
        'bg-red-700 text-white hover:bg-red-800 border border-red-700',
    };

    const sizes = {
      sm: 'min-h-[38px] px-4 py-2 text-xs font-semibold',
      md: 'min-h-[44px] px-5 py-2.5 text-sm font-semibold',
      lg: 'min-h-[50px] px-7 py-3 text-sm font-semibold',
      icon: 'h-11 w-11 p-0',
    };

    return (
      <Component
        ref={ref}
        {...(!asChild && { type, disabled: disabled || isLoading })}
        aria-busy={isLoading}
        className={cn(
          'inline-flex items-center justify-center rounded-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-150 active:scale-[0.985] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer',
          variants[variant === 'default' ? 'primary' : variant === 'destructive' ? 'danger' : variant],
          sizes[size === 'default' ? 'md' : size],
          className
        )}
        {...props}
      >
        {asChild ? children : (
          <>
            {isLoading && <span aria-hidden="true" className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />}
            {children}
          </>
        )}
      </Component>
    );
  }
);

Button.displayName = 'Button';
