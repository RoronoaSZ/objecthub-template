import { useLayoutEffect, useState, useSyncExternalStore, type PropsWithChildren } from 'react';

import { ThemeContext } from './ThemeContext';

import {
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  resolveTheme,
  storeTheme,
  subscribeToSystemTheme,
} from './theme.utils';

import type { ThemeMode } from './theme.types';

export function ThemeProvider({ children }: PropsWithChildren) {
  const [theme, setThemeMode] = useState<ThemeMode>(getStoredTheme);

  const systemTheme = useSyncExternalStore(subscribeToSystemTheme, getSystemTheme);

  const resolvedTheme = resolveTheme(theme, systemTheme);

  useLayoutEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  function setTheme(nextTheme: ThemeMode): void {
    setThemeMode(nextTheme);
    storeTheme(nextTheme);
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        resolvedTheme,
        setTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
