import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type ThemeId = 'sharath-os' | 'usha-se' | 'thanuja-python' | 'swetha-dbms' | 'panchami-dbms' | 'ranganath-web' | 'placement-cell' | 'madhu-hod';

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  description: string;
  swatches: [string, string];
  monacoTheme: string;
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'sharath-os',
    label: 'Sharath Kumar (OS)',
    description: 'Dark Nebula — Pure white text',
    swatches: ['#8b5cf6', '#22d3ee'],
    monacoTheme: 'gigabit-sharath-os',
  },
  {
    id: 'usha-se',
    label: 'Usha Mariyappa (SE)',
    description: 'Light Peacock — Cyan & teal',
    swatches: ['#009eb3', '#00d2ff'],
    monacoTheme: 'gigabit-usha-se',
  },
  {
    id: 'thanuja-python',
    label: 'Thanuja JC (Python)',
    description: 'Midnight Dark — Classic pitch black',
    swatches: ['#3b82f6', '#8b5cf6'],
    monacoTheme: 'gigabit-thanuja-python',
  },
  {
    id: 'swetha-dbms',
    label: 'Swetha CS (DBMS)',
    description: 'Sakura Light — Pinkish solarized white',
    swatches: ['#f472b6', '#fb7185'],
    monacoTheme: 'gigabit-swetha-dbms',
  },
  {
    id: 'panchami-dbms',
    label: 'Panchami Hegde (DBMS)',
    description: 'Daylight — Clean & crisp light mode',
    swatches: ['#0ea5e9', '#f59e0b'],
    monacoTheme: 'gigabit-panchami-dbms',
  },
  {
    id: 'ranganath-web',
    label: 'Ranganath SR (Web)',
    description: 'High Contrast Dark — Neon & black',
    swatches: ['#10b981', '#f59e0b'],
    monacoTheme: 'gigabit-ranganath-web',
  },
  {
    id: 'placement-cell',
    label: 'Placement Cell',
    description: 'High Contrast Light — Pure B&W',
    swatches: ['#000000', '#4b5563'],
    monacoTheme: 'gigabit-placement-cell',
  },
  {
    id: 'madhu-hod',
    label: 'H.K. Madhu (HOD)',
    description: 'macOS Frost — Glassmorphic Light',
    swatches: ['#ffffff', '#007aff'],
    monacoTheme: 'gigabit-madhu-hod',
  },
];

interface ThemeContextValue {
  theme: ThemeMeta;
  setTheme: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeId] = useState<ThemeId>(() => {
    return (localStorage.getItem('gigabit-theme') as ThemeId) ?? 'madhu-hod';
  });

  const theme = THEMES.find((t) => t.id === themeId) ?? THEMES[0];

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', themeId);
    localStorage.setItem('gigabit-theme', themeId);
  }, [themeId]);

  useEffect(() => {
    const saved = localStorage.getItem('gigabit-theme') as ThemeId | null;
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
