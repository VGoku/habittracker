import { Moon, Sun } from '@phosphor-icons/react';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: () => void;
}

export default function ThemeToggle({ isDarkMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded-lg glass hover:bg-white/20 dark:hover:bg-black/20 transition-colors"
    >
      {isDarkMode ? (
        <Sun weight="bold" className="w-5 h-5 text-yellow-500" />
      ) : (
        <Moon weight="bold" className="w-5 h-5 text-slate-600" />
      )}
    </button>
  );
}