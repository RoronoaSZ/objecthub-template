import type { PropsWithChildren } from 'react';

export function AppBackground({ children }: PropsWithChildren) {
  return (
    <div className="relative isolate min-h-dvh bg-background text-foreground">
      {/* Decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 size-96 rounded-full bg-(--oh-glow-primary) blur-3xl" />

        <div className="absolute bottom-0 -left-24 size-80 rounded-full bg-(--oh-glow-secondary) blur-3xl" />
      </div>

      {children}
    </div>
  );
}
