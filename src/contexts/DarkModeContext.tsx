import React, { createContext, useContext, useEffect, useState } from 'react';

interface DarkModeContextType {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  setDarkMode: (dark: boolean) => void;
}

const DarkModeContext = createContext<DarkModeContextType | undefined>(undefined);

export const useDarkMode = (): DarkModeContextType => {
  const context = useContext(DarkModeContext);
  if (context === undefined) {
    throw new Error('useDarkMode must be used within a DarkModeProvider');
  }
  return context;
};

interface DarkModeProviderProps {
  children: React.ReactNode;
}

export const DarkModeProvider: React.FC<DarkModeProviderProps> = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    // Check localStorage first
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      return JSON.parse(saved);
    }
    
    // Check system preference
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    
    return false;
  });

  // Add debouncing to prevent rapid toggles
  const [isToggling, setIsToggling] = useState(false);

  const toggleDarkMode = () => {
    if (isToggling) return; // Prevent rapid toggles
    
    setIsToggling(true);
    setIsDarkMode(prev => !prev);
    
    // Reset toggle state after a short delay
    setTimeout(() => setIsToggling(false), 300);
  };

  const setDarkMode = (dark: boolean) => {
    if (isToggling) return;
    setIsDarkMode(dark);
  };

  // Update document attributes and localStorage when theme changes
  useEffect(() => {
    const root = document.documentElement;
    
    // Prevent flash by setting theme immediately
    if (isDarkMode) {
      root.setAttribute('data-theme', 'dark');
      root.classList.add('dark');
    } else {
      root.setAttribute('data-theme', 'light');
      root.classList.remove('dark');
    }
    
    // Save to localStorage
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    
    // Only add transition class for user-initiated changes (not initial load)
    if (isToggling) {
      root.classList.add('theme-transition');
      
      // Remove transition class after animation completes
      const timer = setTimeout(() => {
        root.classList.remove('theme-transition');
      }, 200); // Slightly longer to ensure smooth transition
      
      return () => clearTimeout(timer);
    }
    
    // Return empty cleanup function for cases where no timer is set
    return () => {};
  }, [isDarkMode, isToggling]);

  // Listen for system theme changes
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    
    const handleChange = (e: MediaQueryListEvent) => {
      // Only auto-update if user hasn't manually set a preference
      const hasManualPreference = localStorage.getItem('darkMode') !== null;
      if (!hasManualPreference) {
        setIsDarkMode(e.matches);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  const value: DarkModeContextType = {
    isDarkMode,
    toggleDarkMode,
    setDarkMode,
  };

  return (
    <DarkModeContext.Provider value={value}>
      {children}
    </DarkModeContext.Provider>
  );
};
