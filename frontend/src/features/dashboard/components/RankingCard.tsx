import { Globe, BarChart3, ChevronDown } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

export function RankingCard() {
  const data = [
    { name: 'Jul 19', rank: 12600 },
    { name: '', rank: 12450 },
    { name: 'Jul 29', rank: 12200 },
    { name: '', rank: 12300 },
    { name: 'Aug 8', rank: 12250 },
    { name: '', rank: 12100 },
    { name: 'Aug 19', rank: 11750 },
  ];

  return (
    <div className="bg-bg-panel border border-border-muted rounded-2xl p-6 shadow-lg flex-1">
      <div className="flex justify-between items-start mb-8">
        <h2 className="text-text-base font-semibold text-lg">Ranking</h2>
        
        <div className="flex gap-6 items-center">
          <div className="flex items-center gap-3">
            <div className="bg-bg-input p-2 rounded-lg border border-border-subtle">
              <Globe className="w-5 h-5 text-text-muted" />
            </div>
            <div>
              <p className="text-text-dim text-xs font-medium">Global Rank</p>
              <p className="text-text-base font-bold">1,84,372</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="bg-bg-input p-2 rounded-lg border border-border-subtle">
              <div className="w-5 h-5 rounded-sm overflow-hidden flex items-center justify-center bg-white">
                <span className="text-xs">🇮🇳</span>
              </div>
            </div>
            <div>
              <p className="text-text-dim text-xs font-medium">Country Rank</p>
              <p className="text-text-base font-bold">12,327</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="bg-bg-input p-2 rounded-lg border border-border-subtle">
              <BarChart3 className="w-5 h-5 text-text-muted" />
            </div>
            <div>
              <p className="text-text-dim text-xs font-medium">Percentile</p>
              <p className="text-text-base font-bold">91.8%</p>
            </div>
          </div>
          
          <button className="flex items-center gap-2 bg-bg-input hover:bg-bg-hover transition-colors border border-border-subtle px-3 py-1.5 rounded-lg text-sm text-text-base ml-4">
            30 Days <ChevronDown className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="h-40 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 0 }}>
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 11 }} 
              dy={10}
            />
            <YAxis 
              domain={[13000, 11500]} 
              reversed={true}
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#6b7280', fontSize: 11 }}
              dx={-10}
              tickCount={5}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#1c1c1c', borderColor: '#333', borderRadius: '8px' }}
              itemStyle={{ color: '#a78bfa' }}
            />
            <Line 
              type="monotone" 
              dataKey="rank" 
              stroke="#8b5cf6" 
              strokeWidth={2} 
              dot={false}
              activeDot={{ r: 6, fill: '#8b5cf6', stroke: '#1c1c1c', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
