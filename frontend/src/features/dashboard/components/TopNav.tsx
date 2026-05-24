import { Search, ShoppingCart, Bell, Menu } from 'lucide-react';
import { ThemePicker } from '../../../components/ui/ThemePicker';

interface TopNavProps {
  onMenuClick?: () => void;
}

export function TopNav({ onMenuClick }: TopNavProps) {
  return (
    <div className="relative z-50 h-16 border-b border-border-muted bg-bg-panel flex items-center justify-between px-4 md:px-6 text-text-muted flex-shrink-0">
      
      {}
      <button 
        onClick={onMenuClick}
        className="md:hidden mr-4 hover:text-text-base transition-colors"
      >
        <Menu className="h-6 w-6" />
      </button>

      {}
      <div className="flex-1 flex justify-start md:justify-center">
        <div className="relative w-full max-w-md hidden sm:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-text-dim" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-12 py-2 border border-border-subtle rounded-md leading-5 bg-bg-input text-text-base placeholder-text-dim focus:outline-none focus:ring-1 focus:ring-accent-primary focus:border-accent-primary sm:text-sm"
            placeholder="Ask AI & Search"
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-text-dim text-xs border border-border-subtle rounded px-1.5 py-0.5">Ctrl + K</span>
          </div>
        </div>
      </div>

      {}
      <div className="flex items-center gap-6">
        <ThemePicker />
        <div className="flex items-center gap-4">
          <button className="hover:text-text-accent transition-colors">
            <ShoppingCart className="h-5 w-5" />
          </button>
          <button className="hover:text-text-accent transition-colors relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-bg-panel" />
          </button>
          <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              className="h-8 w-8 rounded-full border border-border-subtle object-cover"
              src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80"
              alt="User avatar"
            />
            <svg className="w-4 h-4 text-text-dim" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
