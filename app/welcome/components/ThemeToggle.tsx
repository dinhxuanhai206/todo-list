import { useEffect, useState } from 'react';

const THEME_KEY = 'theme';
const DARK_CLASS = 'dark';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Initialize theme from localStorage or system preference
    const stored = localStorage.getItem(THEME_KEY);
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldBeDark = stored === 'dark' || (stored === null && prefersDark);
    
    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle(DARK_CLASS, shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    
    // Update DOM and localStorage
    document.documentElement.classList.toggle(DARK_CLASS, newTheme);
    localStorage.setItem(THEME_KEY, newTheme ? 'dark' : 'light');
  };

  // Prevent hydration mismatch
  if (!mounted) {
    return (
      <button
        className="fixed top-4 right-4 px-4 py-2 rounded-lg bg-white dark:bg-gray-900 shadow-lg border border-gray-200 dark:border-gray-800 z-50 text-sm font-medium text-gray-700 dark:text-gray-300"
        aria-label="Toggle theme"
        disabled
      >
        <span className="opacity-0">Loading</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleTheme}
      className="fixed top-4 right-4 px-4 py-2.5 rounded-lg bg-white dark:bg-gray-900 shadow-lg hover:shadow-xl transition-all border border-gray-200 dark:border-gray-800 z-50 text-sm font-semibold text-gray-900 dark:text-gray-100"
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
      aria-pressed={isDark}
    >
      {isDark ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
};
