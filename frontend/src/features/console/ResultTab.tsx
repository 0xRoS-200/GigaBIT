import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { CheckCircle2, XCircle, Clock, HardDrive, AlertTriangle, Terminal } from 'lucide-react';
import type { EvalResult } from '../../types';

interface Props {
  loading: boolean;
  testResults: EvalResult | null;
  selectedCase: number;
  onSelectCase: (idx: number) => void;
}

export function ResultTab({ loading, testResults, selectedCase, onSelectCase }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const allPassed = testResults && !testResults.error && testResults.pass_percentage === 100;

  
  useEffect(() => {
    if (!testResults || loading || !containerRef.current) return;
    const children = containerRef.current.querySelectorAll('.anim-child');
    gsap.fromTo(
      children,
      { y: 14, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.07, duration: 0.35, ease: 'power2.out' },
    );
  }, [testResults, loading]);

    if (loading) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 py-10 text-[var(--text-dim)] text-[12px]">
        <div className="relative w-8 h-8">
          <div className="absolute inset-0 rounded-full border-2 border-[var(--border-accent)]" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[var(--accent-primary)] spin" />
        </div>
        <p className="m-0 text-[var(--text-muted)]">Evaluating on sandbox…</p>
      </div>
    );
  }

    if (!testResults) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-[var(--text-dim)] text-[12px]">
        <Terminal size={20} className="text-[var(--border-muted)]" />
        <p className="m-0">Run your code to see results.</p>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="p-4 flex flex-col gap-4">

      {}
      {testResults.error && (
        <>
          <div className="anim-child flex items-center gap-2 text-[15px] font-bold text-[#f43f5e]">
            <XCircle size={17} /><span>Runtime Error</span>
          </div>
          <div
            className="anim-child flex items-start gap-2 rounded-xl p-3.5 font-mono text-[11.5px] text-[#f43f5e] border border-[#f43f5e]/20"
            style={{ background: 'rgba(244,63,94,0.07)' }}
          >
            <AlertTriangle size={13} className="shrink-0 mt-0.5" />
            <pre className="m-0 whitespace-pre-wrap break-all">{testResults.error}</pre>
          </div>
        </>
      )}

      {}
      {!testResults.error && (
        <>
                    <div className={`anim-child flex items-center gap-2 text-[15px] font-bold ${allPassed ? 'text-[#10b981]' : 'text-[#f43f5e]'}`}>
            {allPassed ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
            <span>{allPassed ? 'Accepted' : 'Wrong Answer'}</span>
          </div>

                    {testResults.results?.[selectedCase] && (
            <div className="anim-child flex gap-2.5">
              {[
                { icon: Clock,     label: 'Runtime', val: testResults.results[selectedCase].time_taken },
                { icon: HardDrive, label: 'Memory',  val: testResults.results[selectedCase].memory_alloc },
              ].map(({ icon: Icon, label, val }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 flex-1 rounded-xl px-3.5 py-3 border border-[var(--border-muted)]"
                  style={{ background: 'var(--gradient-bg-1)' }}
                >
                  <Icon size={13} className="text-[var(--accent-primary)] shrink-0" />
                  <div>
                    <div className="text-[13px] font-bold text-[var(--text-base)] font-mono">{String(val)}</div>
                    <div className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] font-semibold">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

                    <div className="anim-child flex flex-wrap gap-1.5">
            {testResults.results?.map((_case, idx) => (
              <button
                key={idx}
                id={`case-${idx + 1}`}
                onClick={() => onSelectCase(idx)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12px] font-medium transition-all border
                  ${selectedCase === idx
                    ? 'text-[var(--text-accent)] border-[var(--border-accent)] bg-[rgba(var(--accent-primary-rgb),0.12)]'
                    : 'text-[var(--text-dim)] border-[var(--border-muted)] hover:border-[var(--border-accent)] hover:text-[var(--text-muted)]'
                  }`}
                style={selectedCase === idx ? { background: 'var(--selection-bg)' } : {}}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${_case.status === 'ACCEPTED' ? 'bg-[#10b981]' : 'bg-[#f43f5e]'}`} />
                Case {idx + 1}
              </button>
            ))}
          </div>

                    {testResults.results?.[selectedCase] && (
            <div className="anim-child flex flex-col gap-2.5">
              {[
                {
                  label: 'Input',
                  val:   JSON.stringify(testResults.results[selectedCase].inputs),
                  cls:   '',
                },
                {
                  label: 'Output',
                  val:   String(testResults.results[selectedCase].observed),
                  cls:   testResults.results[selectedCase].status !== 'ACCEPTED'
                    ? 'text-[#f43f5e] border-[#f43f5e]/30'
                    : '',
                },
                {
                  label: 'Expected',
                  val:   String(testResults.results[selectedCase].expected),
                  cls:   'text-[#10b981] border-[#10b981]/30',
                },
              ].map(({ label, val, cls }) => (
                <div key={label} className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-dim)]">{label}</span>
                  <div
                    className={`rounded-lg px-3 py-2 font-mono text-[12px] text-[var(--text-base)] border border-[var(--border-muted)] break-all ${cls}`}
                    style={{ background: 'var(--bg-input)' }}
                  >
                    {val}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
