import React, {
  createContext,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from 'react';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'cloudphoto-theme';

type ThemeContextValue = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function readStoredTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'light';
  }
  const v = localStorage.getItem(STORAGE_KEY);
  if (v === 'dark' || v === 'light') {
    return v;
  }
  return 'light';
}

/**
 * @brief Applies theme to &lt;html&gt; for Tailwind `dark:` and native `color-scheme`.
 * @note Must run in the browser; keeps `dark` class and storage in sync.
 */
export function applyRootTheme(theme: Theme) {
  if (typeof document === 'undefined') {
    return;
  }
  const root = document.documentElement;
  /** Tailwind darkMode: ['selector','[data-theme="dark"]'] 依赖该属性，勿仅依赖 .dark 类 */
  root.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme === 'dark' ? 'dark' : 'light';
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    /* ignore quota */
  }
}

/**
 * @brief Provides light/dark theme and persists choice to localStorage.
 * @note Applies `dark` class on document.documentElement for Tailwind `dark:` variants.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  /** Explicit lazy init: avoid relying on `useState(fn)` initializer rules across React versions. */
  const [theme, setThemeState] = useState<Theme>(() => readStoredTheme());

  /** theme 变化时同步 data-theme / colorScheme（含首次挂载） */
  useLayoutEffect(() => {
    applyRootTheme(theme);
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'light' ? 'dark' : 'light'));
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
