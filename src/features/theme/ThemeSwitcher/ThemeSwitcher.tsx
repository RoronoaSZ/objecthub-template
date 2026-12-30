import { useId } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ThemeMode } from '../theme.types';
import { useTheme } from '../useTheme';

type ThemeOption = {
  value: ThemeMode;
  label: string;
  icon: LucideIcon;
};

const themeOptions: ThemeOption[] = [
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
];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const groupId = useId();

  return (
    <fieldset className="min-w-0">
      <legend className="sr-only">Appearance</legend>

      <div className="grid grid-cols-3 gap-1 rounded-full border border-glass-border bg-glass p-1 shadow-glass backdrop-blur-glass">
        {themeOptions.map(({ value, label, icon: Icon }) => (
          <label key={value} className="min-w-0">
            <input
              type="radio"
              name={groupId}
              value={value}
              checked={theme === value}
              onChange={() => setTheme(value)}
              className="peer sr-only"
            />

            <span
              className={[
                'flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-full px-2 py-2 text-sm font-medium transition-colors sm:flex-row sm:gap-2',
                'peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--oh-color-focus)]',
                theme === value
                  ? 'bg-primary text-on-primary hover:bg-primary-hover'
                  : 'text-muted hover:bg-surface-muted hover:text-foreground',
              ].join(' ')}
            >
              <Icon size={20} aria-hidden="true" />
              {label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
