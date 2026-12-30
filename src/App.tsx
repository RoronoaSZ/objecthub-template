import { Layers, Package, Palette, Search } from 'lucide-react';

import { AppBackground } from './components/layout/AppBackground/AppBackground';
import { GlassCard } from './components/ui/GlassCard/GlassCard';
import { Button } from './components/ui/Button/Button';
import { ArrowRight } from 'lucide-react';
import { Heart, Settings, Plus } from 'lucide-react';
import { IconButton } from './components/ui/IconButton/IconButton';
import { ThemeSwitcher } from './features/theme/ThemeSwitcher/ThemeSwitcher';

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

        <GlassCard className="space-y-6 p-6">
          <h2 className="text-xl font-semibold">Button components</h2>

          {/* Variants */}
          <div className="flex flex-col gap-3">
            <Button variant="primary" shape="pill">
              Discover
              <ArrowRight size={20} aria-hidden="true" />
            </Button>

            <Button variant="secondary" shape="pill">
              Secondary
            </Button>

            <Button variant="outline" shape="pill">
              Outline
            </Button>

            <Button variant="ghost" shape="pill">
              Ghost
            </Button>
          </div>

          {/* Sizes */}
          <div className="flex flex-wrap items-center gap-2">
            <Button size="sm" shape="pill">
              Small
            </Button>
            <Button size="md" shape="pill">
              Medium
            </Button>
            <Button size="lg" shape="pill">
              Large
            </Button>
          </div>

          {/* States */}
          <div className="flex flex-col gap-3">
            <Button isLoading shape="pill">
              Loading...
            </Button>

            <Button disabled shape="pill">
              Disabled
            </Button>
          </div>

          <GlassCard className="space-y-4 p-6">
            <h2 className="text-xl font-semibold">Icon Buttons</h2>

            <div className="flex flex-wrap items-center gap-3">
              <IconButton icon={Search} aria-label="Search" />

              <IconButton icon={Heart} variant="secondary" aria-label="Add to favorites" />

              <IconButton icon={Settings} variant="outline" aria-label="Settings" />

              <IconButton icon={Plus} variant="ghost" aria-label="Add item" />

              <IconButton icon={Search} aria-label="Search" disabled />

              <IconButton icon={Search} aria-label="Search" isLoading />
            </div>
          </GlassCard>

          <GlassCard className="space-y-4 p-6">
            <h2 className="text-xl font-semibold">Appearance</h2>

            <ThemeSwitcher />
          </GlassCard>
        </GlassCard>
      </main>
    </AppBackground>
  );
}

export default App;
