import type { ComponentPropsWithoutRef } from 'react';
import { LoaderCircle } from 'lucide-react';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

type ButtonSize = 'sm' | 'md' | 'lg';

type ButtonShape = 'pill' | 'circle';

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  shape?: ButtonShape;
  isLoading?: boolean;
};

const baseClasses =
  'inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-on-primary enabled:hover:bg-primary-hover',

  secondary:
    'border border-glass-border bg-glass text-foreground shadow-glass backdrop-blur-glass enabled:hover:bg-surface',

  outline: 'border border-primary text-foreground enabled:hover:bg-surface-muted',

  ghost: 'text-foreground enabled:hover:bg-surface-muted',
};

const sizeClasses: Record<ButtonShape, Record<ButtonSize, string>> = {
  pill: {
    sm: 'min-h-11 px-4 text-sm',
    md: 'min-h-12 px-5 text-base',
    lg: 'min-h-14 px-6 text-lg',
  },
  circle: {
    sm: 'size-11',
    md: 'size-12',
    lg: 'size-14',
  },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  shape = 'pill',
  type = 'button',
  isLoading = false,
  disabled = false,
  className = '',
  ...props
}: ButtonProps) {
  const classes = [baseClasses, variantClasses[variant], sizeClasses[shape][size], className]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...props}
      type={type}
      disabled={disabled || isLoading}
      aria-busy={isLoading || undefined}
      className={classes}
    >
      {isLoading && (
        <LoaderCircle
          className="size-5 animate-spin motion-reduce:animate-none"
          aria-hidden="true"
        />
      )}

      {(!isLoading || shape === 'pill') && children}
    </button>
  );
}
