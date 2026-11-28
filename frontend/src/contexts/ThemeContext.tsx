import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type ThemeId = 'sharath-os' | 'usha-se' | 'thanuja-python' | 'swetha-dbms' | 'panchami-dbms' | 'ranganath-web' | 'placement-cell' | 'madhu-hod';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  description: string;
  swatches: [string, string];
  appearance: 'light' | 'dark';
  monacoTheme: string;
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'sharath-os',
    label: 'Nebula',
    description: 'Dark Nebula — Pure white text',
    swatches: ['#8b5cf6', '#22d3ee'],
    appearance: 'dark',
    monacoTheme: 'playlogix-sharath-os',
  },
  {
    id: 'usha-se',
    label: 'Peacock',
    description: 'Light Peacock — Cyan & teal',
    swatches: ['#009eb3', '#00d2ff'],
    appearance: 'light',
    monacoTheme: 'playlogix-usha-se',
  },
  {
    id: 'thanuja-python',
    label: 'Midnight',
    description: 'Midnight Dark — Classic pitch black',
    swatches: ['#3b82f6', '#8b5cf6'],
    appearance: 'dark',
    monacoTheme: 'playlogix-thanuja-python',
  },
  {
    id: 'swetha-dbms',
    label: 'Sakura',
    description: 'Sakura Light — Pinkish solarized white',
    swatches: ['#f472b6', '#fb7185'],
    appearance: 'light',
    monacoTheme: 'playlogix-swetha-dbms',
  },
  {
    id: 'panchami-dbms',
    label: 'Daylight',
    description: 'Daylight — Clean & crisp light mode',
    swatches: ['#0ea5e9', '#f59e0b'],
    appearance: 'light',
    monacoTheme: 'playlogix-panchami-dbms',
  },
  {
    id: 'ranganath-web',
    label: 'Neon',
    description: 'High Contrast Dark — Neon & black',
    swatches: ['#10b981', '#f59e0b'],
    appearance: 'dark',
    monacoTheme: 'playlogix-ranganath-web',
  },
  {
    id: 'placement-cell',
    label: 'Contrast',
    description: 'High Contrast Light — Pure B&W',
    swatches: ['#000000', '#4b5563'],
    appearance: 'light',
    monacoTheme: 'playlogix-placement-cell',
  },
  {
    id: 'madhu-hod',
    label: 'Frost',
    description: 'macOS Frost — Glassmorphic Light',
    swatches: ['#ffffff', '#007aff'],
    appearance: 'light',
    monacoTheme: 'playlogix-madhu-hod',
  },
];

interface ThemeContextValue {
  theme: ThemeMeta;
  setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    return (localStorage.getItem('playlogix-theme') as ThemeId) ?? 'madhu-hod';
  });

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    document.documentElement.setAttribute('data-appearance', theme.appearance);
    localStorage.setItem('playlogix-theme', themeId);
  }, [themeId, theme.appearance]);

  useEffect(() => {
    const saved = localStorage.getItem('playlogix-theme') as ThemeId | null;
    if (saved) document.documentElement.setAttribute('data-theme', saved);
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme: setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
  return ctx;
}
