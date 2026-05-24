import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const generateHeatmap = () => {
  const cols = 20;
  const rows = 5;
  const grid = [];
  for (let c = 0; c < cols; c++) {
    const col = [];
    for (let r = 0; r < rows; r++) {
      const intensity = Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0;
      col.push(intensity);
    }
    grid.push(col);
  }
  return grid;
};

export function StreakCard() {
  
  const heatmap = React.useMemo(() => generateHeatmap(), []);

  const getColor = (intensity: number) => {
    switch (intensity) {
      case 0: return 'bg-bg-input';
      case 1: return 'bg-accent-primary opacity-40';
      case 2: return 'bg-accent-primary opacity-60';
      case 3: return 'bg-accent-primary';
      case 4: return 'bg-accent-secondary shadow-[0_0_8px_var(--accent-secondary)]';
      default: return 'bg-bg-input';
    }
  };

  return (
    <div className="bg-bg-panel border border-border-muted rounded-2xl p-6 shadow-lg flex-1">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-text-base font-semibold text-lg">Streak</h2>
        <div className="flex gap-1">
          <button className="p-1 hover:bg-bg-hover rounded transition-colors text-text-muted">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button className="p-1 hover:bg-bg-hover rounded transition-colors text-text-muted">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex justify-between mb-2">
        <div className="flex gap-1">
          {heatmap.map((col, cIndex) => (
            <div key={cIndex} className="flex flex-col gap-1">
              {col.map((intensity, rIndex) => (
                <div 
                  key={`${cIndex}-${rIndex}`} 
                  className={`w-[14px] h-[14px] rounded-[2px] ${getColor(intensity)} transition-colors duration-300 hover:border hover:border-border-accent`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      
      <div className="flex justify-between text-xs text-text-dim mt-2 px-1">
        <span>Oct</span>
        <span>Sep</span>
        <span>Aug</span>
      </div>

      <div className="mt-4 pt-4 border-t border-border-muted">
        <p className="text-text-muted text-sm">
          Longest Streak: <span className="text-text-base font-semibold">20 days</span>
        </p>
      </div>
    </div>
  );
}
