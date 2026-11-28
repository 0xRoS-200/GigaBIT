import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { ProfileSettingsModal } from './components/ProfileSettingsModal';

export function DashboardLayout() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-bg-base text-text-base font-sans selection:bg-accent-primary/30">
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} onOpenSettings={() => setIsSettingsOpen(true)} />
      
      <div className="flex-1 flex flex-col min-w-0 bg-bg-surface">
        <TopNav 
          onMenuClick={() => setIsMobileMenuOpen(true)} 
          onOpenSettings={() => setIsSettingsOpen(true)}
        />
        
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 hide-scrollbar">
          <div className="max-w-[1400px] mx-auto">
            
            {/* Back Button */}
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-text-muted hover:text-text-base transition-colors mb-6 font-medium"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </button>

            <Outlet />
            
          </div>
        </main>
      </div>
      
      <ProfileSettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
      />
    </div>
  );
}
