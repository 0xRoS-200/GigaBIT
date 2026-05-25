import { Menu, LogOut, User, Settings as SettingsIcon } from 'lucide-react';
import { ThemePicker } from '../../../components/ui/ThemePicker';
import { useState, useRef, useEffect } from 'react';
import { supabase } from '../../../lib/supabase';
import { useNavigate } from 'react-router-dom';
import { useProfile } from '../../../hooks/useProfile';

interface TopNavProps {
  onMenuClick?: () => void;
  onOpenSettings?: () => void;
}

export function TopNav({ onMenuClick, onOpenSettings }: TopNavProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { profile } = useProfile();

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth');
  };

  const handleOpenSettings = () => {
    setShowProfileMenu(false);
    if (onOpenSettings) onOpenSettings();
  };

  const avatarUrl = profile?.photo_url
    ? profile.photo_url
    : profile?.name 
      ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(profile.name)}`
      : "https://api.dicebear.com/7.x/avataaars/svg?seed=guest";

  return (
    <div className="relative z-50 h-16 border-b border-border-muted bg-bg-panel flex items-center justify-between px-4 md:px-6 text-text-muted flex-shrink-0">
      
      {/* Mobile Menu Button */}
      <button 
        onClick={onMenuClick}
        className="md:hidden mr-4 hover:text-text-base transition-colors"
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Spacer for centering or left-aligning items if needed */}
      <div className="flex-1"></div>

      {/* Right Actions */}
      <div className="flex items-center gap-6">
        <ThemePicker />
        <div className="flex items-center gap-4">
          
          <div className="relative" ref={menuRef}>
            <button 
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <img
                className="h-8 w-8 rounded-full border border-border-subtle object-cover bg-bg-input"
                src={avatarUrl}
                alt="User avatar"
              />
              <svg className={`w-4 h-4 text-text-dim transition-transform ${showProfileMenu ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl shadow-lg bg-bg-panel border border-border-subtle py-1 overflow-hidden z-50">
                <button 
                  onClick={handleOpenSettings}
                  className="w-full text-left px-4 py-2 text-sm text-text-base hover:bg-bg-hover transition-colors flex items-center gap-2"
                >
                  <User className="w-4 h-4 text-text-muted" />
                  Profile Details
                </button>
                <button 
                  onClick={handleOpenSettings}
                  className="w-full text-left px-4 py-2 text-sm text-text-base hover:bg-bg-hover transition-colors flex items-center gap-2"
                >
                  <SettingsIcon className="w-4 h-4 text-text-muted" />
                  Settings
                </button>
                <div className="h-px bg-border-subtle my-1" />
                <button 
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-sm text-rose-500 hover:bg-rose-500/10 transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Log out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

