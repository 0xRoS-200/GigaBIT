import { ProfileCard } from './components/ProfileCard';
import { AppleButton } from '../../components/ui/AppleButton';
import { GlassCard } from '../../components/liquid-glass';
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
        <GlassCard optics={{ outlineColor: '#000', outlineAlpha: 0.07 }} tint={0.5} className="p-6 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-text-base">Welcome Back!</h2>
            <p className="text-text-muted mt-1">Ready to solve some problems today?</p>
          </div>
          <AppleButton onClick={() => navigate('/problems')}>
            Start Solving
          </AppleButton>
        </GlassCard>
        
        {/* We can just show the problem set here as well, maybe limited but ProblemSet manages its own pagination now */}
        <ProblemSet />
      </div>
    </div>
  );
}
