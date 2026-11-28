import type { Problem } from '../../types';
import { useComplexity } from '../../hooks/useComplexity';
import { AppleButton } from '../../components/ui/AppleButton';

interface Props {
  problem: Problem;
  code: string;
  language: string;
}

function Chip({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex-1 min-w-[140px] rounded-xl border border-[var(--border-muted)] px-4 py-3" style={{ background: 'rgba(var(--accent-primary-rgb),0.06)' }}>
      <p className="m-0 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-dim)]">{label}</p>
      <p className="m-0 mt-1 font-mono text-lg font-bold text-[var(--text-accent)]">{value}</p>
    </div>
  );
}

export function ComplexityTab({ problem, code, language }: Props) {
  const { loading, result, error, analyze } = useComplexity();
  const stale = result !== null && result.code !== code;

  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <AppleButton size="sm" disabled={loading || !code.trim()} onClick={() => analyze(code, language, problem.problem_key)}>
          {loading ? 'Analyzing…' : result ? 'Analyze again' : 'Analyze complexity'}
        </AppleButton>
        <span className="text-xs text-[var(--text-dim)]">Big-O estimate from Gemini. It can be wrong, so treat it as a guide.</span>
      </div>

      {error && <p className="m-0 text-sm text-rose-500">{error}</p>}

      {result && (
        <div className="flex flex-col gap-3">
          {stale && <p className="m-0 text-xs text-amber-500">Your code changed since this analysis.</p>}
          <div className="flex flex-wrap gap-3">
            <Chip label="Time" value={result.time_complexity} />
            <Chip label="Space" value={result.space_complexity} />
          </div>
          <p className="m-0 text-sm leading-relaxed text-[var(--text-base)]">{result.explanation}</p>
          {result.optimization_tip && (
            <p className="m-0 text-sm leading-relaxed text-[var(--text-muted)]">
              <span className="font-semibold text-[var(--text-base)]">Tip: </span>
              {result.optimization_tip}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
