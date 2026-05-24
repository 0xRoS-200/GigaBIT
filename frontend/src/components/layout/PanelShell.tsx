import type { ReactNode } from 'react';

export interface PanelTab {
  id: string;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  dot?: 'green' | 'red' | null;
}

interface Props {
  tabs: PanelTab[];
  activeTab: string;
  onTabChange: (id: string) => void;
  children: ReactNode;
  className?: string;
  tabBarBg?: string;
}

export function PanelShell({
  tabs,
  activeTab,
  onTabChange,
  children,
  className = '',
  tabBarBg = 'var(--bg-toolbar)',
}: Props) {
  return (
    <div
      className={`flex flex-col h-full rounded-xl border border-[var(--border-subtle)] overflow-hidden ${className}`}
      style={{ background: 'linear-gradient(180deg, var(--bg-panel) 0%, var(--bg-surface) 100%)' }}
    >
      <div
        className="flex items-stretch border-b border-[var(--border-subtle)] px-2 gap-0.5 shrink-0"
        style={{ background: tabBarBg }}
      >
        {tabs.map(({ id, label, icon: Icon, dot }) => (
          <button
            key={id}
            id={`tab-${id}`}
            onClick={() => onTabChange(id)}
            className={`
              flex items-center gap-1.5 px-2.5 py-2.5 text-[12.5px] font-medium
              border-b-2 transition-all duration-200 -mb-px whitespace-nowrap
              ${activeTab === id
                ? 'text-[var(--tab-active-color)] border-[var(--tab-active-border)]'
                : 'text-[var(--text-dim)] border-transparent hover:text-[var(--text-muted)]'
              }
            `}
          >
            <Icon size={12} />
            {dot && (
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  dot === 'green' ? 'bg-[#10b981]' : 'bg-[#f43f5e]'
                }`}
              />
            )}
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
