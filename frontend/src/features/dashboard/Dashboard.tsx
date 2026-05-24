import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { TopNav } from './components/TopNav';
import { ProfileCard } from './components/ProfileCard';
import { RankingCard } from './components/RankingCard';
import { AchievementCard } from './components/AchievementCard';
import { ProblemSet } from './components/ProblemSet';

export function Dashboard() {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-bg-base text-text-base font-sans selection:bg-accent-primary/30">
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      
      <div className="flex-1 flex flex-col min-w-0 bg-bg-surface">
        <TopNav onMenuClick={() => setIsMobileMenuOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-6 lg:p-10 hide-scrollbar">
          <div className="max-w-[1400px] mx-auto">
            
            {}
            <button 
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-text-muted hover:text-text-base transition-colors mb-6 font-medium"
            >
              <ArrowLeft className="w-5 h-5" /> Back
            </button>

            <div className="flex flex-col lg:flex-row gap-8">
              {}
              <div className="flex-shrink-0">
                <ProfileCard />
              </div>
              
              {}
              <div className="flex-1 flex flex-col gap-6 min-w-0">
                {}
                <RankingCard />
                
                {}
                <div className="flex flex-col xl:flex-row gap-6">
                  <AchievementCard />
                </div>
                
                {}
                <ProblemSet />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
