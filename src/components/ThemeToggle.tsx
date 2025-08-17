import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="pixel-button group relative overflow-hidden bg-gradient-to-br from-purple-500 to-pink-500 dark:from-cyan-500 dark:to-blue-500 p-3 transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-purple-500/25 dark:hover:shadow-cyan-500/25"
      aria-label="Toggle theme"
    >
      <div className="relative z-10 flex items-center justify-center">
        {theme === 'dark' ? (
          <Sun className="w-5 h-5 text-white pixel-icon" />
        ) : (
          <Moon className="w-5 h-5 text-white pixel-icon" />
        )}
      </div>
      <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </button>
  );
};