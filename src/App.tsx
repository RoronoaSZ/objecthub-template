import { Layers, Package, Palette } from 'lucide-react';

import { AppBackground } from './components/layout/AppBackground/AppBackground';
import { GlassCard } from './components/ui/GlassCard/GlassCard';

function App() {
  return (
    <AppBackground>
      <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 p-6">
        <GlassCard className="p-8 text-center">
          <div className="mx-auto mb-6 flex size-16 items-center justify-center rounded-card bg-primary text-on-primary">
            <Layers size={32} aria-hidden="true" />
          </div>

          <h1 className="text-3xl font-bold text-foreground">ObjectHub</h1>

          <p className="mt-2 text-sm text-muted">Universal Catalog Template</p>

          <div className="mt-6 rounded-full bg-primary px-6 py-3 font-medium text-on-primary">
            Design System
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4">
            <Package className="mb-3 text-primary" size={28} aria-hidden="true" />

            <h2 className="font-semibold">Components</h2>

            <p className="mt-1 text-sm text-muted">Reusable UI</p>
          </GlassCard>

          <GlassCard className="p-4">
            <Palette className="mb-3 text-primary" size={28} aria-hidden="true" />

            <h2 className="font-semibold">Themes</h2>

            <p className="mt-1 text-sm text-muted">Customizable</p>
          </GlassCard>
        </div>
      </main>
    </AppBackground>
  );
}

export default App;
