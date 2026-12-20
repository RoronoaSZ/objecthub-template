import { Layers, Monitor, Moon, Sun } from 'lucide-react';

import { useTheme } from './features/theme/useTheme';
import type { ThemeMode } from './features/theme/theme.types';

const themeOptions = [
  {
    value: 'light',
    label: 'Light',
    icon: Sun,
  },
  {
    value: 'dark',
    label: 'Dark',
    icon: Moon,
  },
  {
    value: 'system',
    label: 'System',
    icon: Monitor,
  },
] as const satisfies readonly {
  value: ThemeMode;
  label: string;
  icon: typeof Sun;
}[];

function App() {
  const { theme, resolvedTheme, setTheme } = useTheme();

  return (
    <main className="relative flex min-h-dvh items-center justify-center overflow-hidden bg-background p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 size-80 rounded-full bg-(--oh-glow-primary) blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-20 size-72 rounded-full bg-(--oh-glow-secondary) blur-3xl"
      />

      <section className="relative w-full max-w-sm rounded-card border border-glass-border bg-glass p-6 text-center shadow-glass backdrop-blur-glass">
        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-card bg-primary text-on-primary">
          <Layers size={32} aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-bold text-foreground">ObjectHub</h1>

        <p className="mt-2 text-sm text-muted">Universal Catalog Template</p>

        <fieldset className="mt-8">
          <legend className="mb-3 text-left text-sm font-medium text-foreground">Appearance</legend>

          <div className="grid grid-cols-3 gap-2">
            {themeOptions.map(({ value, label, icon: Icon }) => (
              <button
                key={value}
                type="button"
                aria-pressed={theme === value}
                onClick={() => setTheme(value)}
                className={`flex min-h-20 flex-col items-center justify-center gap-2 rounded-control border p-3 text-sm transition-colors ${
                  theme === value
                    ? 'border-primary bg-primary text-on-primary'
                    : 'border-border bg-surface text-foreground'
                }`}
              >
                <Icon size={22} aria-hidden="true" />

                <span>{label}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 rounded-control bg-surface-muted p-3 text-left text-xs text-muted">
          <p>Selected theme: {theme}</p>
          <p className="mt-1">Resolved theme: {resolvedTheme}</p>
        </div>
      </section>
    </main>
  );
}

export default App;
