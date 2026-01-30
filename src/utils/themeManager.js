/**
 * RUBY TEA - Professional Theme Orchestrator
 * Manages brand personality switching with localStorage persistence.
 */

const THEME_STORAGE_KEY = 'ruby-tea-preferred-theme';
const DEFAULT_THEME = 'royal';

export const initializeTheme = () => {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY) || DEFAULT_THEME;
  document.documentElement.setAttribute('data-theme', savedTheme);
  return savedTheme;
};

export const setTheme = (themeName) => {
  if (themeName !== 'royal' && themeName !== 'ivory') return;

  document.documentElement.setAttribute('data-theme', themeName);
  localStorage.setItem(THEME_STORAGE_KEY, themeName);

  // Custom event for reactive components
  const event = new CustomEvent('themeChange', { detail: themeName });
  window.dispatchEvent(event);
};

export const getTheme = () => {
  return document.documentElement.getAttribute('data-theme') || DEFAULT_THEME;
};
