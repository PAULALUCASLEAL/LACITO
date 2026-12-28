import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useSQLiteContext } from 'expo-sqlite';

import { getPreference, setPreference } from '@/features/settings/data/preferences';
import { themeById, type Theme, type ThemeId } from './themes';

type ThemeContextValue = { theme: Theme; setTheme: (id: ThemeId) => void };

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [theme, setThemeState] = useState<Theme>(() => themeById(null));

  useEffect(() => {
    let alive = true;
    getPreference(db, 'theme').then((id) => {
      if (alive && id) setThemeState(themeById(id));
    });
    return () => {
      alive = false;
    };
  }, [db]);

  const setTheme = useCallback(
    (id: ThemeId) => {
      setThemeState(themeById(id));
      void setPreference(db, 'theme', id);
    },
    [db],
  );

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
