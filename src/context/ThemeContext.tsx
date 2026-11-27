import React, { createContext, useContext, useLayoutEffect } from 'react';

export type ThemeId = 'light';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  tag: string;
  tagClass: string;
  description: string;
  dotColor: string;
  bg: string;
  headerBg: string;
  surface: string;
  subsurface: string;
  border: string;
  inputBg: string;
  inputBorder: string;
  accent: string;
  checkColor: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
}

export const LIGHT_THEME: ThemeConfig = {
  id: 'light',
  name: 'Chế độ Sáng',
  tag: 'Light',
  tagClass: 'bg-slate-100 text-slate-700 border-slate-200',
  description: 'Nền sáng trung tính, viền mảnh sắc nét và độ tương phản cao',
  dotColor: '#2563EB',
  bg: '#F8F9FB',
  headerBg: 'rgba(255, 255, 255, 0.94)',
  surface: '#FFFFFF',
  subsurface: '#F3F4F6',
  border: '#E5E7EB',
  inputBg: '#FFFFFF',
  inputBorder: '#D1D5DB',
  accent: '#2563EB',
  checkColor: '#16A34A',
  textPrimary: '#111827',
  textSecondary: '#374151',
  textMuted: '#6B7280',
};

export const THEMES: ThemeConfig[] = [LIGHT_THEME];

const THEME_STORAGE_KEY = 'ac_studio_theme_mode';

export const applyThemeToDOM = (config: ThemeConfig = LIGHT_THEME) => {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const root = document.documentElement;

  root.style.setProperty('--app-bg', config.bg);
  root.style.setProperty('--app-header-bg', config.headerBg);
  root.style.setProperty('--app-surface', config.surface);
  root.style.setProperty('--app-subsurface', config.subsurface);
  root.style.setProperty('--app-border', config.border);
  root.style.setProperty('--app-input-bg', config.inputBg);
  root.style.setProperty('--app-input-border', config.inputBorder);
  root.style.setProperty('--app-accent', config.accent);
  root.style.setProperty('--app-text-primary', config.textPrimary);
  root.style.setProperty('--app-text-secondary', config.textSecondary);
  root.style.setProperty('--app-text-muted', config.textMuted);

  root.setAttribute('data-theme', 'light');
  root.classList.remove('dark');

  if (document.body) {
    document.body.style.backgroundColor = config.bg;
    document.body.style.color = config.textPrimary;
  }

  const metaThemeColor = document.querySelector('meta[name="theme-color"]');
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', '#FFFFFF');
  }

  try {
    localStorage.setItem(THEME_STORAGE_KEY, 'light');
  } catch {
    // Ignore storage errors
  }
};

interface ThemeContextType {
  themeId: ThemeId;
  currentTheme: ThemeConfig;
  setTheme: (id: ThemeId) => void;
  toggleTheme: () => void;
  themes: ThemeConfig[];
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  useLayoutEffect(() => {
    applyThemeToDOM(LIGHT_THEME);
  }, []);

  const noop = () => {
    applyThemeToDOM(LIGHT_THEME);
  };

  return (
    <ThemeContext.Provider
      value={{
        themeId: 'light',
        currentTheme: LIGHT_THEME,
        setTheme: noop,
        toggleTheme: noop,
        themes: THEMES,
        isDark: false,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
