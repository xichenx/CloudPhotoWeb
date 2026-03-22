import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../theme/ThemeContext';

type ThemeToggleProps = {
  /** @brief Extra class names for the button */
  className?: string;
};

/**
 * @brief Button to switch between light and dark theme.
 */
export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/60
        border-slate-200 bg-white text-slate-700 hover:bg-slate-50
        dark:border-white/15 dark:bg-white/5 dark:text-zinc-200 dark:hover:bg-white/10
        ${className}`}
      aria-label={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
      title={theme === 'light' ? '深色模式' : '浅色模式'}
    >
      {theme === 'light' ? <Moon className="h-[18px] w-[18px]" strokeWidth={1.75} /> : <Sun className="h-[18px] w-[18px]" strokeWidth={1.75} />}
    </button>
  );
}
