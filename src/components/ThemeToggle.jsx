import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeToggle({ className = '' }) {
  const { dark, toggle } = useTheme();
  const label = dark ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label}
      className={`grid h-10 w-10 place-items-center rounded-full border transition ${className || 'border-line text-ink hover:border-accent hover:text-accent'}`}>
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}
