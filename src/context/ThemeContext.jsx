import React, { createContext, useState, useEffect } from 'react';

export const ThemeContext = createContext();

const ALL_THEMES = ['theme-light', 'theme-dark', 'theme-gradient', 'theme-ocean'];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'theme-light';
  });

  useEffect(() => {
    // Apply theme class to <html>
    document.documentElement.className = theme;
    // Save selection
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: ALL_THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}
