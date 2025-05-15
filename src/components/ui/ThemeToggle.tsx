import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../../types';
import { useTheme } from '../../hooks/useTheme';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full bg-gray-100 dark:bg-secondary-800 hover:bg-gray-200 dark:hover:bg-secondary-700 transition-colors"
      aria-label={theme === ThemeMode.LIGHT ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {theme === ThemeMode.LIGHT ? (
        <Moon className="w-5 h-5 text-secondary-900" />
      ) : (
        <Sun className="w-5 h-5 text-yellow-400" />
      )}
    </button>
  );
};

export default ThemeToggle;