import Editor from '@monaco-editor/react';
import type { Monaco } from '@monaco-editor/react';
import { Code2, ChevronDown, Settings } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

let themeRegistered = false;

function registerThemes(monaco: Monaco) {
  if (themeRegistered) return;
  themeRegistered = true;

  monaco.editor.defineTheme('playlogix-sharath-os', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: 'c4b5fd' },
      { token: 'string',     foreground: '6ee7b7' },
      { token: 'number',     foreground: 'fbbf24' },
      { token: 'comment',    foreground: '3a3a6a', fontStyle: 'italic' },
      { token: 'identifier', foreground: 'ffffff' },
      { token: 'delimiter',  foreground: '94a3b8' },
      { token: 'operator',   foreground: '94a3b8' },
      { token: 'type',       foreground: '22d3ee' },
    ],
    colors: {
      'editor.background':                 '#0b0b18',
      'editor.foreground':                 '#ffffff',
      'editorLineNumber.foreground':       '#2c2c55',
      'editorLineNumber.activeForeground': '#8b5cf6',
      'editor.selectionBackground':        '#2c2c5580',
      'editor.lineHighlightBackground':    '#12122280',
      'editorCursor.foreground':           '#8b5cf6',
      'editorBracketMatch.background':     '#2c2c5560',
      'editorBracketMatch.border':         '#8b5cf666',
      'editor.inactiveSelectionBackground':'#1e1e3840',
      'scrollbarSlider.background':        '#2c2c5560',
      'scrollbarSlider.hoverBackground':   '#4444a080',
    },
  });

  monaco.editor.defineTheme('playlogix-usha-se', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: '009eb3' },
      { token: 'string',     foreground: '008774' },
      { token: 'number',     foreground: '00bcd4' },
      { token: 'comment',    foreground: '137482', fontStyle: 'italic' },
      { token: 'identifier', foreground: '013f4a' },
      { token: 'delimiter',  foreground: '005f6b' },
      { token: 'operator',   foreground: '005f6b' },
      { token: 'type',       foreground: '007a8c' },
    ],
    colors: {
      'editor.background':                 '#ffffff',
      'editor.foreground':                 '#013f4a',
      'editorLineNumber.foreground':       '#9cdbd8',
      'editorLineNumber.activeForeground': '#009eb3',
      'editor.selectionBackground':        '#c4edeb',
      'editor.lineHighlightBackground':    '#f0fbfa',
      'editorCursor.foreground':           '#009eb3',
      'editorBracketMatch.background':     '#c4edeb',
      'editorBracketMatch.border':         '#009eb366',
      'editor.inactiveSelectionBackground':'#e0f5f4',
      'scrollbarSlider.background':        '#c4edeb',
      'scrollbarSlider.hoverBackground':   '#009eb3',
    },
  });

  monaco.editor.defineTheme('playlogix-thanuja-python', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: '93c5fd' },
      { token: 'string',     foreground: '60a5fa' },
      { token: 'number',     foreground: '3b82f6' },
      { token: 'comment',    foreground: '555555', fontStyle: 'italic' },
      { token: 'identifier', foreground: 'ffffff' },
      { token: 'delimiter',  foreground: '9ca3af' },
      { token: 'operator',   foreground: '9ca3af' },
      { token: 'type',       foreground: '8b5cf6' },
    ],
    colors: {
      'editor.background':                 '#0a0a0a',
      'editor.foreground':                 '#ffffff',
      'editorLineNumber.foreground':       '#333333',
      'editorLineNumber.activeForeground': '#3b82f6',
      'editor.selectionBackground':        '#33333380',
      'editor.lineHighlightBackground':    '#11111180',
      'editorCursor.foreground':           '#3b82f6',
      'editorBracketMatch.background':     '#33333360',
      'editorBracketMatch.border':         '#3b82f666',
      'editor.inactiveSelectionBackground':'#22222240',
      'scrollbarSlider.background':        '#33333360',
      'scrollbarSlider.hoverBackground':   '#3b82f680',
    },
  });

  monaco.editor.defineTheme('playlogix-swetha-dbms', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: 'db2777' },
      { token: 'string',     foreground: 'e11d48' },
      { token: 'number',     foreground: 'f472b6' },
      { token: 'comment',    foreground: 'be123c', fontStyle: 'italic' },
      { token: 'identifier', foreground: '831843' },
      { token: 'delimiter',  foreground: '9f1239' },
      { token: 'operator',   foreground: '9f1239' },
      { token: 'type',       foreground: 'fb7185' },
    ],
    colors: {
      'editor.background':                 '#fff5f8',
      'editor.foreground':                 '#831843',
      'editorLineNumber.foreground':       '#ffb3c6',
      'editorLineNumber.activeForeground': '#f472b6',
      'editor.selectionBackground':        '#ffd6e5',
      'editor.lineHighlightBackground':    '#fff0f5',
      'editorCursor.foreground':           '#f472b6',
      'editorBracketMatch.background':     '#ffd6e5',
      'editorBracketMatch.border':         '#f472b666',
      'editor.inactiveSelectionBackground':'#ffb3c6',
      'scrollbarSlider.background':        '#ffb3c6',
      'scrollbarSlider.hoverBackground':   '#f472b6',
    },
  });

  monaco.editor.defineTheme('playlogix-panchami-dbms', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: '8b5cf6' },
      { token: 'string',     foreground: 'c084fc' },
      { token: 'number',     foreground: 'a78bfa' },
      { token: 'comment',    foreground: '9ca3af', fontStyle: 'italic' },
      { token: 'identifier', foreground: '2e283d' },
      { token: 'delimiter',  foreground: '6d28d9' },
      { token: 'operator',   foreground: '6d28d9' },
      { token: 'type',       foreground: 'a855f7' },
    ],
    colors: {
      'editor.background':                 '#faf9fd',
      'editor.foreground':                 '#2e283d',
      'editorLineNumber.foreground':       '#dcd6eb',
      'editorLineNumber.activeForeground': '#a78bfa',
      'editor.selectionBackground':        '#ede9f6',
      'editor.lineHighlightBackground':    '#f5f3fa',
      'editorCursor.foreground':           '#a78bfa',
      'editorBracketMatch.background':     '#ede9f6',
      'editorBracketMatch.border':         '#a78bfa66',
      'editor.inactiveSelectionBackground':'#dcd6eb',
      'scrollbarSlider.background':        '#dcd6eb',
      'scrollbarSlider.hoverBackground':   '#a78bfa',
    },
  });

  monaco.editor.defineTheme('playlogix-ranganath-web', {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: '34d399' },
      { token: 'string',     foreground: '10b981' },
      { token: 'number',     foreground: '059669' },
      { token: 'comment',    foreground: '999999', fontStyle: 'italic' },
      { token: 'identifier', foreground: 'ffffff' },
      { token: 'delimiter',  foreground: 'a1a1aa' },
      { token: 'operator',   foreground: 'a1a1aa' },
      { token: 'type',       foreground: 'f59e0b' },
    ],
    colors: {
      'editor.background':                 '#000000',
      'editor.foreground':                 '#ffffff',
      'editorLineNumber.foreground':       '#666666',
      'editorLineNumber.activeForeground': '#10b981',
      'editor.selectionBackground':        '#333333',
      'editor.lineHighlightBackground':    '#111111',
      'editorCursor.foreground':           '#10b981',
      'editorBracketMatch.background':     '#333333',
      'editorBracketMatch.border':         '#10b981',
      'editor.inactiveSelectionBackground':'#111111',
      'scrollbarSlider.background':        '#666666',
      'scrollbarSlider.hoverBackground':   '#10b981',
    },
  });

  monaco.editor.defineTheme('playlogix-placement-cell', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: '000000', fontStyle: 'bold' },
      { token: 'string',     foreground: '000000' },
      { token: 'number',     foreground: '000000' },
      { token: 'comment',    foreground: '000000', fontStyle: 'italic' },
      { token: 'identifier', foreground: '000000' },
      { token: 'delimiter',  foreground: '000000' },
      { token: 'operator',   foreground: '000000' },
      { token: 'type',       foreground: '000000', fontStyle: 'bold' },
    ],
    colors: {
      'editor.background':                 '#ffffff',
      'editor.foreground':                 '#000000',
      'editorLineNumber.foreground':       '#000000',
      'editorLineNumber.activeForeground': '#000000',
      'editor.selectionBackground':        '#e5e5e5',
      'editor.lineHighlightBackground':    '#f5f5f5',
      'editorCursor.foreground':           '#000000',
      'editorBracketMatch.background':     '#e5e5e5',
      'editorBracketMatch.border':         '#000000',
      'editor.inactiveSelectionBackground':'#cccccc',
      'scrollbarSlider.background':        '#000000',
      'scrollbarSlider.hoverBackground':   '#000000',
    },
  });

  monaco.editor.defineTheme('playlogix-madhu-hod', {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'keyword',    foreground: 'b00473' },
      { token: 'string',     foreground: 'd12f1b' },
      { token: 'number',     foreground: '272ad8' },
      { token: 'comment',    foreground: '707f8c', fontStyle: 'italic' },
      { token: 'identifier', foreground: '1d1d1f' },
      { token: 'delimiter',  foreground: '1d1d1f' },
      { token: 'operator',   foreground: '1d1d1f' },
      { token: 'type',       foreground: '3e8087' },
    ],
    colors: {
      'editor.background':                 '#ffffff40',
      'editor.foreground':                 '#1d1d1f',
      'editorLineNumber.foreground':       '#86868b',
      'editorLineNumber.activeForeground': '#007aff',
      'editor.selectionBackground':        '#b3d7ff80',
      'editor.lineHighlightBackground':    '#00000008',
      'editorCursor.foreground':           '#007aff',
      'editorBracketMatch.background':     '#b3d7ff40',
      'editorBracketMatch.border':         '#007aff66',
      'editor.inactiveSelectionBackground':'#b3d7ff40',
      'scrollbarSlider.background':        '#00000015',
      'scrollbarSlider.hoverBackground':   '#00000030',
    },
  });
}

const EDITOR_OPTIONS: import('monaco-editor').editor.IStandaloneEditorConstructionOptions = {
  fontSize: 13,
  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
  fontLigatures: true,
  lineHeight: 22,
  minimap: { enabled: false },
  automaticLayout: true,
  padding: { top: 16, bottom: 16 },
  scrollBeyondLastLine: false,
  renderLineHighlight: 'line',
  lineNumbers: 'on',
  glyphMargin: false,
  folding: true,
  lineDecorationsWidth: 0,
  lineNumbersMinChars: 3,
  tabSize: 4,
  wordWrap: 'off',
  smoothScrolling: true,
  cursorBlinking: 'smooth',
  cursorSmoothCaretAnimation: 'on',
};

interface Props {
  code: string;
  language: string;
  availableLanguages: string[];
  languageLabels: Record<string, string>;
  onChange: (value: string) => void;
  onLanguageChange: (lang: string) => void;
  mountDelay?: number;
}

export function EditorPanel({
  code,
  language,
  availableLanguages,
  languageLabels,
  onChange,
  onLanguageChange,
}: Props) {
  const { theme } = useTheme();

  return (
    <div
      className="flex flex-col h-full rounded-xl border overflow-hidden"
      style={{
        background: 'var(--bg-panel)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div
        className="flex items-center gap-2 px-3 py-1.5 border-b shrink-0"
        style={{
          background: 'var(--bg-toolbar)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="relative">
          <select
            id="lang-selector"
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="appearance-none flex items-center gap-1.5 pl-8 pr-8 py-1.5 rounded-md text-[var(--text-accent)] text-[12px] font-medium transition-all border border-[var(--border-muted)] hover:border-[var(--border-accent)] hover:bg-[rgba(var(--accent-primary-rgb),0.08)] cursor-pointer outline-none"
            style={{ background: 'var(--bg-input)' }}
          >
            {availableLanguages.map(lang => (
              <option key={lang} value={lang} className="bg-[var(--bg-panel)] text-[var(--text-base)]">
                {languageLabels[lang]}
              </option>
            ))}
          </select>
          <Code2 size={12} className="text-[var(--accent-primary)] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <ChevronDown size={11} className="text-[var(--text-dim)] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
        <div className="flex-1" />
        <button className="p-1.5 rounded-md text-[var(--text-dim)] hover:text-[var(--text-accent)] hover:bg-[rgba(var(--accent-primary-rgb),0.1)] transition-all">
          <Settings size={13} />
        </button>
      </div>

      <div className="editor-wrap">
        <Editor
          height="100%"
          theme={theme.monacoTheme}
          language={language === 'python3' ? 'python' : language}
          value={code}
          onChange={(val) => onChange(val ?? '')}
          beforeMount={registerThemes}
          options={EDITOR_OPTIONS}
        />
      </div>
    </div>
  );
}

