import React, { useState, useEffect } from 'react';
import { getTheme, setTheme } from '../../utils/themeManager';
import './ThemeToggle.css';

const ThemeToggle = () => {
  const [currentTheme, setCurrentTheme] = useState('royal');

  useEffect(() => {
    // Sync initial state
    const theme = getTheme();
    setCurrentTheme(theme);

    // Listen for external changes (sync across components)
    const handleThemeChange = (e) => setCurrentTheme(e.detail);
    window.addEventListener('themeChange', handleThemeChange);

    return () => window.removeEventListener('themeChange', handleThemeChange);
  }, []);

  const toggleTheme = () => {
    const nextTheme = currentTheme === 'royal' ? 'ivory' : 'royal';
    setTheme(nextTheme);
  };

  return (
    <button
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${currentTheme === 'royal' ? 'Ivory' : 'Royal'} theme`}
    >
      <span className="theme-toggle__label">Personality</span>
      <div className="theme-toggle__track">
        <div className={`theme-toggle__thumb ${currentTheme}`} />
      </div>
      <span className="theme-toggle__active-name">
        {currentTheme.toUpperCase()}
      </span>
    </button>
  );
};

export default ThemeToggle;
