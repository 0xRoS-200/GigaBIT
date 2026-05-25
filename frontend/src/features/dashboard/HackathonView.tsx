import { Trophy } from 'lucide-react';

export function HackathonView() {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
      <div className="w-24 h-24 bg-accent-primary/20 rounded-full flex items-center justify-center mb-6">
        <Trophy className="w-12 h-12 text-accent-primary" />
      </div>
      <h1 className="text-4xl font-bold text-text-base mb-4">Hackathons</h1>
      <p className="text-xl text-text-muted">Coming Soon. Stay tuned for exciting challenges!</p>
    </div>
  );
}
