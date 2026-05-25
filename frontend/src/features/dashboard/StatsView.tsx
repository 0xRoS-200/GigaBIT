import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ProfileCard } from './components/ProfileCard';
import { useProfile } from '../../hooks/useProfile';
import { useProblems } from '../../hooks/useProblems';

export function StatsView() {
  const { problems } = useProblems();

  // Mock data for chart based on difficulties
  const data = [
    { name: 'Easy', solved: 2, total: problems.filter(p => p.difficulty === 'Easy').length || 400, fill: '#10b981' },
    { name: 'Medium', solved: 3, total: problems.filter(p => p.difficulty === 'Medium').length || 400, fill: '#f59e0b' },
    { name: 'Hard', solved: 1, total: problems.filter(p => p.difficulty === 'Hard').length || 400, fill: '#f43f5e' },
  ];

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Left Column: Profile */}
      <div className="flex-shrink-0">
        <ProfileCard />
      </div>
      
      {/* Right Column: Stats & Charts */}
      <div className="flex-1 flex flex-col gap-6 min-w-0">
        <div className="bg-bg-panel border border-border-muted rounded-3xl p-6 shadow-lg">
          <h2 className="text-xl font-bold text-text-base mb-6">Problems Solved Dashboard</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-bg-input border border-border-subtle rounded-2xl p-5 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-emerald-500 mb-1">2</span>
              <span className="text-sm font-medium text-text-muted">Easy</span>
            </div>
            <div className="bg-bg-input border border-border-subtle rounded-2xl p-5 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-amber-500 mb-1">3</span>
              <span className="text-sm font-medium text-text-muted">Medium</span>
            </div>
            <div className="bg-bg-input border border-border-subtle rounded-2xl p-5 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-rose-500 mb-1">1</span>
              <span className="text-sm font-medium text-text-muted">Hard</span>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                margin={{ top: 20, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
                <XAxis dataKey="name" stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} axisLine={false} tickLine={false} />
                <YAxis stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: 'var(--bg-hover)'}}
                  contentStyle={{ backgroundColor: 'var(--bg-panel)', border: '1px solid var(--border-subtle)', borderRadius: '12px', color: 'var(--text-base)' }}
                />
                <Bar dataKey="solved" radius={[6, 6, 0, 0]} maxBarSize={60} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
