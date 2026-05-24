import { useState, useRef, useEffect } from 'react';
import { Palette, Check } from 'lucide-react';
import { THEMES, useTheme, type ThemeId } from '../../contexts/ThemeContext';

export function ThemePicker() {
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [open]);

  const handleSelect = (id: ThemeId) => {
    setTheme(id);
    setOpen(false);
  };

  return (
    <div ref={ref} className="relative">
      <button
        id="theme-picker-btn"
        onClick={() => setOpen((v) => !v)}
        title="Change theme"
        className="flex items-center gap-1.5 p-1.5 rounded-md transition-all duration-200"
        style={{
          color: open ? 'var(--accent-primary)' : 'var(--text-dim)',
          background: open ? `rgba(var(--accent-primary-rgb),0.1)` : 'transparent',
        }}
        onMouseEnter={(e) => {
          if (!open) {
            (e.currentTarget as HTMLElement).style.color = 'var(--text-accent)';
            (e.currentTarget as HTMLElement).style.background = `rgba(var(--accent-primary-rgb),0.1)`;
          }
        }}
        onMouseLeave={(e) => {
          if (!open) {
            (e.currentTarget as HTMLElement).style.color = 'var(--text-dim)';
            (e.currentTarget as HTMLElement).style.background = 'transparent';
          }
        }}
      >
        <Palette size={14} />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 z-[200] rounded-xl overflow-hidden"
          style={{
            background: 'var(--bg-panel)',
            border: '1px solid var(--border-subtle)',
            boxShadow: `0 20px 40px rgba(0,0,0,0.6), 0 0 0 1px var(--border-muted)`,
            minWidth: '220px',
            animation: 'theme-dropdown-in 0.18s cubic-bezier(0.16,1,0.3,1)',
          }}
        >
          <div
            className="px-3 py-2 border-b"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <span
              className="text-[10px] font-bold uppercase tracking-widest"
              style={{ color: 'var(--text-dim)' }}
            >
              Theme
            </span>
          </div>

          <div className="p-1.5 flex flex-col gap-0.5">
            {THEMES.map((t) => {
              const isActive = t.id === theme.id;
              return (
                <button
                  key={t.id}
                  onClick={() => handleSelect(t.id)}
                  className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg text-left transition-all duration-150"
                  style={{
                    background: isActive
                      ? `rgba(var(--accent-primary-rgb),0.1)`
                      : 'transparent',
                    border: isActive
                      ? `1px solid rgba(var(--accent-primary-rgb),0.25)`
                      : '1px solid transparent',
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive)
                      (e.currentTarget as HTMLElement).style.background =
                        'var(--bg-hover)';
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive)
                      (e.currentTarget as HTMLElement).style.background = 'transparent';
                  }}
                >
                  <div className="relative w-6 h-6 rounded-full shrink-0 overflow-hidden">
                    <div
                      className="absolute inset-0"
                      style={{
                        background: `linear-gradient(135deg, ${t.swatches[0]} 0%, ${t.swatches[1]} 100%)`,
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div
                      className="text-[12.5px] font-semibold"
                      style={{ color: isActive ? 'var(--text-accent)' : 'var(--text-muted)' }}
                    >
                      {t.label}
                    </div>
                    <div
                      className="text-[10.5px] truncate"
                      style={{ color: 'var(--text-dim)' }}
                    >
                      {t.description}
                    </div>
                  </div>

                  {isActive && (
                    <Check size={13} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
