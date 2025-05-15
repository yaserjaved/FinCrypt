import { useEffect, useState } from 'react';
import { ThemeMode } from '../types';
import { getLocalStorageItem, setLocalStorageItem } from '../lib/utils';

const COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)';
const THEME_STORAGE_KEY = 'fincrypt-theme';

export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    const savedTheme = getLocalStorageItem<ThemeMode | null>(THEME_STORAGE_KEY, null);
    
    if (savedTheme) {
      return savedTheme;
    }
    
    // Default to light theme
    return ThemeMode.LIGHT;
  });
  
  useEffect(() => {
    const mediaQuery = window.matchMedia(COLOR_SCHEME_QUERY);
    
    const handleChange = (e: MediaQueryListEvent) => {
      const newTheme = e.matches ? ThemeMode.DARK : ThemeMode.LIGHT;
      if (!getLocalStorageItem(THEME_STORAGE_KEY, null)) {
        setTheme(newTheme);
        setLocalStorageItem(THEME_STORAGE_KEY, newTheme);
      }
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);
  
  useEffect(() => {
    if (theme === ThemeMode.DARK) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    setLocalStorageItem(THEME_STORAGE_KEY, theme);
  }, [theme]);
  
  const toggleTheme = () => {
    setTheme(prevTheme => 
      prevTheme === ThemeMode.LIGHT ? ThemeMode.DARK : ThemeMode.LIGHT
    );
  };
  
  return { theme, toggleTheme };
};