import { useState } from 'react';
import type { Submission } from '../../types';

interface Props {
  submissions: Submission[];
}

export function SubmissionsTab({ submissions }: Props) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (submissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <p className="text-[13px] text-[var(--text-dim)] m-0">
          No submissions yet. Write some code and click Submit!
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 flex flex-col gap-3 pb-12">
      {submissions.map((sub) => {
        const isAccepted = sub.status === 'Accepted';
        const isExpanded = expandedId === sub.id;

        return (
          <div
            key={sub.id}
            className="rounded-xl border border-[var(--border-subtle)] overflow-hidden transition-all duration-200"
            style={{
              background: 'var(--bg-input)',
            }}
          >
            <button
              onClick={() => setExpandedId(isExpanded ? null : sub.id)}
              className="w-full text-left p-4 flex flex-col gap-2.5 transition-all hover:bg-[rgba(var(--accent-primary-rgb),0.04)]"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-[13px] font-bold ${
                    isAccepted ? 'text-[#10b981]' : 'text-[#f43f5e]'
                  }`}
                >
                  {sub.status}
                </span>
                <span className="text-[11px] text-[var(--text-dim)]">{sub.timestamp}</span>
              </div>

              <div className="flex items-center justify-between text-[12px] text-[var(--text-muted)]">
                <div className="flex items-center gap-4">
                  <div>
                    <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider block">Score</span>
                    <span className="font-semibold text-[var(--text-base)]">{sub.score}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider block">Runtime</span>
                    <span className="font-semibold text-[var(--text-base)] font-mono">{sub.timeTaken}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider block">Memory</span>
                    <span className="font-semibold text-[var(--text-base)] font-mono">{sub.memoryAlloc}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[rgba(var(--accent-primary-rgb),0.1)] text-[var(--text-accent)] border border-[rgba(var(--accent-primary-rgb),0.2)]">
                  {sub.language}
                </span>
              </div>
            </button>

            {isExpanded && (
              <div className="border-t border-[var(--border-subtle)] p-4 bg-[var(--bg-surface)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-semibold text-[var(--text-dim)] uppercase tracking-wider">Submitted Code</span>
                </div>
                <pre
                  className="p-3 rounded-lg font-mono text-[11.5px] text-[var(--text-base)] border border-[var(--border-muted)] overflow-x-auto whitespace-pre"
                  style={{ background: 'var(--bg-base)' }}
                >
                  {sub.code}
                </pre>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
