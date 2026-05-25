import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={isDark ? 'Aydınlık temaya geç' : 'Koyu temaya geç'}
      title={isDark ? 'Aydınlık tema' : 'Koyu tema'}
    >
      <span className="theme-toggle-icon">{isDark ? <Sun size={16} /> : <Moon size={16} />}</span>
      <span className="hidden sm:inline">{isDark ? 'Aydınlık' : 'Koyu'}</span>
    </button>
  );
}
