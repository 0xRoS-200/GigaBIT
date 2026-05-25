import { ProfileCard } from './components/ProfileCard';
import { ProblemSet } from './components/ProblemSet';
import { useNavigate } from 'react-router-dom';

export function MainDashboardView() {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left Column: Profile */}
      <div className="flex-shrink-0">
        <ProfileCard />
      </div>
      
      {/* Right Column: Quick Stats & Problems */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        <div className="bg-bg-panel border border-border-muted rounded-3xl p-6 shadow-lg flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-text-base">Welcome Back!</h2>
            <p className="text-text-muted mt-1">Ready to solve some problems today?</p>
          </div>
          <button 
            onClick={() => navigate('/problems')}
            className="px-6 py-2.5 bg-accent-primary hover:bg-emerald-500 text-black font-bold text-sm rounded-xl shadow-[0_0_15px_rgba(52,211,153,0.3)] transition-all"
          >
            Start Solving
          </button>
        </div>
        
        {/* We can just show the problem set here as well, maybe limited but ProblemSet manages its own pagination now */}
        <ProblemSet />
      </div>
    </div>
  );
}
