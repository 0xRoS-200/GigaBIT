import type { Problem } from '../../types';

interface Props {
  problem: Problem;
}

export function TestcaseTab({ problem }: Props) {
  const inputs = problem.examples.map((ex, i) => ({
    label: `str (example ${ex.id ?? i + 1})`,
    value: ex.input,
  }));

  return (
    <div className="p-4 flex flex-col gap-3">
      {inputs.map(({ label, value }) => (
        <div key={label}>
          <p className="text-[11.5px] font-semibold text-[var(--text-dim)] font-mono m-0 mb-1.5">{label} =</p>
          <div
            className="rounded-lg px-3 py-2.5 font-mono text-[12.5px] text-[var(--text-accent)] border border-[var(--border-muted)]"
            style={{ background: 'rgba(var(--accent-primary-rgb),0.06)' }}
          >
            {value}
          </div>
        </div>
      ))}
    </div>
  );
}
