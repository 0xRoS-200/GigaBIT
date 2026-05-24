import { ProfileCard } from './components/ProfileCard';
import { RankingCard } from './components/RankingCard';
import { AchievementCard } from './components/AchievementCard';

export function StatsView() {
  return (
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
      </div>
    </div>
  );
}
