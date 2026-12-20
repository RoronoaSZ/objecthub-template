import { useState } from 'react';
import { Layers, Moon, Sun } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => {
    const nextTheme = !isDark;

    document.documentElement.dataset.theme = nextTheme ? 'dark' : 'light';

    setIsDark(nextTheme);
  };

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

      <section className="relative w-full max-w-sm rounded-card border border-glass-border bg-glass p-8 text-center shadow-glass backdrop-blur-glass">
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Enable light theme' : 'Enable dark theme'}
          className="absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-surface text-foreground"
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-card bg-primary text-on-primary">
          <Layers size={32} aria-hidden="true" />
        </div>

        <h1 className="text-3xl font-bold text-foreground">ObjectHub</h1>

        <p className="mt-2 text-sm text-muted">Universal Catalog Template</p>

        <div className="mt-6 rounded-full bg-primary px-6 py-3 font-medium text-on-primary">
          Design System
        </div>
      </section>
    </main>
  );
}

export default App;
