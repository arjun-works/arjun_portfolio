import { useState, useEffect } from 'react';

export function useDarkMode() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    // Check for saved preference first
    try {
      const saved = localStorage.getItem('darkMode');
      if (saved !== null) {
        return JSON.parse(saved);
      }
    } catch {
      console.warn('Error reading darkMode from localStorage');
    }
    
    // Fall back to system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const [systemTheme, setSystemTheme] = useState(() => 
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  );

  useEffect(() => {
    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleSystemThemeChange = (e) => {
      setSystemTheme(e.matches ? 'dark' : 'light');
      
      // If user hasn't set a preference, follow system
      try {
        const saved = localStorage.getItem('darkMode');
        if (saved === null) {
          setIsDarkMode(e.matches);
        }
      } catch {
        setIsDarkMode(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);
    
    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
    };
  }, []);

  useEffect(() => {
    // Save preference to localStorage
    try {
      localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    } catch {
      console.warn('Error saving darkMode to localStorage');
    }
    
    // Add smooth transition class temporarily
    document.documentElement.classList.add('theme-transition');
    
    // Update document class
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.setAttribute('data-theme', 'light');
    }

    // Remove transition class after a short delay
    const timeoutId = setTimeout(() => {
      document.documentElement.classList.remove('theme-transition');
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const resetToSystemPreference = () => {
    try {
      localStorage.removeItem('darkMode');
      setIsDarkMode(window.matchMedia('(prefers-color-scheme: dark)').matches);
    } catch {
      console.warn('Error resetting theme preference');
    }
  };

  const setExplicitTheme = (theme) => {
    setIsDarkMode(theme === 'dark');
  };

  return {
    isDarkMode,
    toggleDarkMode,
    systemTheme,
    resetToSystemPreference,
    setExplicitTheme,
    isUsingSystemTheme: (() => {
      try {
        return localStorage.getItem('darkMode') === null;
      } catch {
        return true;
      }
    })()
  };
}
