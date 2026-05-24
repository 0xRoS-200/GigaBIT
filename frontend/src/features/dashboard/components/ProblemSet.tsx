import { CheckCircle2, Circle } from 'lucide-react';
import { PROBLEMS } from '../../../constants/problems';
import { useNavigate } from 'react-router-dom';

export function ProblemSet() {
  const navigate = useNavigate();
  return (
    <div className="bg-bg-panel border border-border-muted rounded-2xl p-6 shadow-lg">
      <h2 className="text-text-base font-semibold text-lg mb-6">Problems</h2>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 bg-bg-input p-4 rounded-xl border border-border-subtle">
        <div className="text-text-base text-sm mb-2 sm:mb-0">
          Total Question Attempt: <span className="text-text-base font-semibold">6/1200</span>
        </div>
        <div className="flex gap-4 text-xs font-medium">
          <div className="flex items-center gap-2 bg-bg-panel px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">Easy</span>
            <span className="text-text-base">2/400</span>
          </div>
          <div className="flex items-center gap-2 bg-bg-panel px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">Medium</span>
            <span className="text-text-base">3/400</span>
          </div>
          <div className="flex items-center gap-2 bg-bg-panel px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md">Hard</span>
            <span className="text-text-muted">1/400</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-muted text-text-dim">
              <th className="py-3 px-4 font-medium w-16">Status</th>
              <th className="py-3 px-4 font-medium">Title</th>
              <th className="py-3 px-4 font-medium flex items-center gap-1 cursor-pointer hover:text-text-base">Topic <span className="text-[10px]">↕</span></th>
              <th className="py-3 px-4 font-medium flex items-center gap-1 cursor-pointer hover:text-text-base">Difficulty <span className="text-[10px]">↕</span></th>
            </tr>
          </thead>
          <tbody>
            {PROBLEMS.slice(0, 5).map((prob, idx) => {
              const isSolved = idx === 1; 
              return (
                <tr 
                  key={prob.id}
                  onClick={() => navigate(`/problem/${prob.id}`)}
                  className="border-b border-border-muted hover:bg-bg-hover transition-colors cursor-pointer group"
                >
                  <td className="py-4 px-4 text-center">
                    {isSolved ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto" />
                    ) : (
                      <Circle className="w-5 h-5 text-text-dim mx-auto group-hover:text-text-muted" />
                    )}
                  </td>
                  <td className="py-4 px-4 font-medium text-text-base">
                    {prob.title}
                  </td>
                  <td className="py-4 px-4 text-text-muted">
                    {prob.tags[0] || 'General'}
                  </td>
                  <td className="py-4 px-4">
                    <span className={`font-medium ${
                      prob.difficulty === 'Easy' ? 'text-emerald-400' : 
                      prob.difficulty === 'Medium' ? 'text-amber-400' : 
                      'text-rose-400'
                    }`}>
                      {prob.difficulty}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
