import { ChevronLeft, ChevronRight, Terminal, Award, Eye } from 'lucide-react';

export function AchievementCard() {
  return (
    <div className="bg-bg-panel border border-border-muted rounded-2xl p-6 shadow-lg flex-1">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-text-base font-semibold text-lg">Achievement</h2>
        <div className="flex gap-1">
          <button className="p-1 hover:bg-bg-hover rounded transition-colors text-text-muted">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-bg-hover rounded transition-colors text-text-muted">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex justify-center items-center gap-6 mb-8 mt-4">
        {}
        <div className="relative group cursor-pointer transform hover:scale-105 transition-transform">
          <svg width="72" height="82" viewBox="0 0 72 82" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M36 0L71.5077 20.5V61.5L36 82L0.492306 61.5V20.5L36 0Z" fill="url(#hex-grad-1)" stroke="var(--border-muted)" strokeWidth="2"/>
            <path d="M36 6L66.3109 23.5V58.5L36 76L5.68911 58.5V23.5L36 6Z" fill="var(--bg-panel)" stroke="var(--accent-primary)" strokeWidth="2"/>
            <defs>
              <linearGradient id="hex-grad-1" x1="36" y1="0" x2="36" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent-primary)" stopOpacity="0.5" />
                <stop offset="1" stopColor="var(--accent-primary)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Terminal className="w-6 h-6 text-accent-primary" />
          </div>
        </div>

        {}
        <div className="relative group cursor-pointer transform hover:scale-110 transition-transform scale-110 z-10">
          <svg width="72" height="82" viewBox="0 0 72 82" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M36 0L71.5077 20.5V61.5L36 82L0.492306 61.5V20.5L36 0Z" fill="url(#hex-grad-2)" stroke="var(--accent-primary)" strokeWidth="2"/>
            <path d="M36 6L66.3109 23.5V58.5L36 76L5.68911 58.5V23.5L36 6Z" fill="var(--bg-panel)" stroke="var(--accent-secondary)" strokeWidth="2"/>
            <path d="M36 12L61.1154 26.5V55.5L36 70L10.8846 55.5V26.5L36 12Z" fill="url(#hex-inner)"/>
            <defs>
              <linearGradient id="hex-grad-2" x1="36" y1="0" x2="36" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent-primary)" />
                <stop offset="1" stopColor="var(--accent-secondary)" />
              </linearGradient>
              <linearGradient id="hex-inner" x1="36" y1="12" x2="36" y2="70" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent-primary)" stopOpacity="0.2"/>
                <stop offset="1" stopColor="var(--accent-primary)" stopOpacity="0.6"/>
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Award className="w-8 h-8 text-white drop-shadow-md" />
          </div>
        </div>

        {}
        <div className="relative group cursor-pointer transform hover:scale-105 transition-transform">
          <svg width="72" height="82" viewBox="0 0 72 82" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M36 0L71.5077 20.5V61.5L36 82L0.492306 61.5V20.5L36 0Z" fill="url(#hex-grad-3)" stroke="var(--border-muted)" strokeWidth="2"/>
            <path d="M36 6L66.3109 23.5V58.5L36 76L5.68911 58.5V23.5L36 6Z" fill="var(--bg-panel)" stroke="var(--accent-primary)" strokeWidth="2"/>
            <defs>
              <linearGradient id="hex-grad-3" x1="36" y1="0" x2="36" y2="82" gradientUnits="userSpaceOnUse">
                <stop stopColor="var(--accent-primary)" stopOpacity="0.5" />
                <stop offset="1" stopColor="var(--accent-primary)" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <Eye className="w-6 h-6 text-accent-primary" />
          </div>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-border-muted">
        <p className="text-text-muted text-sm">
          Badges Achieved: <span className="text-text-base font-semibold">5/12</span>
        </p>
      </div>
    </div>
  );
}
