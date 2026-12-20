import type { ComponentPropsWithoutRef } from 'react';

type GlassCardProps = ComponentPropsWithoutRef<'div'>;

export function GlassCard({ children, className = '', ...props }: GlassCardProps) {
  const baseClasses =
    'rounded-card border border-glass-border bg-glass shadow-glass backdrop-blur-glass';

  return (
    <div {...props} className={`${baseClasses} ${className}`.trim()}>
      {children}
    </div>
  );
}
