import { useState } from 'react';
import { ThumbsUp, ThumbsDown, Share2, Star, ChevronDown } from 'lucide-react';
import type { Problem } from '../../types';
import { Badge } from '../../components/ui/Badge';
import { AnimatedContent } from '../../components/ui/AnimatedContent';
import { Markdown, stripTicks } from '../../components/ui/Markdown';

interface Props {
  problem: Problem;
}

export function Description({ problem }: Props) {
  const [showTags, setShowTags] = useState(false);

  return (
    <AnimatedContent id={`desc-${problem.id}`}>
      <div className="p-5 flex flex-col gap-5 pb-12">
        <div className="flex flex-col gap-2.5">
          <h1 className="text-[16px] font-bold text-[var(--text-base)] leading-snug tracking-tight m-0">
            {problem.id}. {problem.title}
          </h1>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge difficulty={problem.difficulty} />
            <div className="flex items-center gap-0.5">
              {[
                { icon: ThumbsUp,   label: '2.3k' },
                { icon: ThumbsDown, label: null },
                { icon: Star,       label: null },
                { icon: Share2,     label: null },
              ].map(({ icon: Icon, label }, i) => (
                <button
                  key={i}
                  className="flex items-center gap-1 px-2 py-1 rounded-md text-[var(--text-dim)] text-[11.5px] hover:text-[var(--text-accent)] hover:bg-[rgba(var(--accent-primary-rgb),0.1)] transition-all"
                >
                  <Icon size={12} />
                  {label && <span>{label}</span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        <Markdown
          text={problem.description}
          className="flex flex-col gap-3 text-[13px] leading-[1.8] text-[var(--text-muted)] [&_code]:bg-[var(--bg-input)] [&_code]:text-[var(--text-accent)] [&_code]:font-mono [&_code]:text-[11px] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_strong]:text-[var(--text-base)] [&_strong]:font-semibold"
        />

        {problem.examples.map((ex, index) => (
          <div key={index} className="flex flex-col gap-2">
            <p className="text-[12.5px] font-bold text-[var(--text-base)] m-0">Example {index + 1}:</p>
            <div
              className="rounded-lg px-4 py-3 flex flex-col gap-2 border border-[var(--border-muted)]"
              style={{ background: 'rgba(var(--accent-primary-rgb),0.04)' }}
            >
              {([['Input:', ex.input], ['Output:', ex.output]] as const).map(([key, val]) => (
                <div key={key} className="flex items-baseline gap-2 text-[12px]">
                  <span className="font-bold text-[var(--text-base)] font-mono whitespace-nowrap">{key}</span>
                  <code className="font-mono text-[11.5px] text-[var(--text-muted)] bg-transparent p-0">{stripTicks(val)}</code>
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-2">
          <p className="text-[12.5px] font-bold text-[var(--text-base)] m-0">Constraints:</p>
          <ul className="flex flex-col gap-1.5 pl-0 list-none">
            {problem.constraints.map((c, i) => (
              <li key={i} className="flex items-start gap-2 text-[12px] text-[var(--text-muted)]">
                <span className="text-[var(--accent-primary)] mt-0.5 shrink-0">•</span>
                <code className="font-mono text-[11.5px] bg-[var(--bg-input)] px-1.5 py-0.5 rounded text-[var(--text-accent)]">{stripTicks(c)}</code>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2 pt-3 border-t border-[var(--border-subtle)]">
          <button
            onClick={() => setShowTags(!showTags)}
            className="flex items-center gap-1.5 text-[11.5px] font-medium text-[var(--text-dim)] hover:text-[var(--text-muted)] transition-colors bg-transparent border-none cursor-pointer p-0 w-fit"
          >
            <span>Related Topics</span>
            <ChevronDown size={12} className={`transition-transform duration-200 ${showTags ? 'rotate-180' : ''}`} />
          </button>
          {showTags && (
            <div className="flex flex-wrap gap-1.5">
              {problem.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-medium cursor-pointer transition-all duration-150"
                  style={{ background: 'rgba(var(--accent-primary-rgb),0.12)', color: 'var(--text-accent)', border: '1px solid rgba(var(--accent-primary-rgb),0.25)' }}
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex gap-6 pt-3 border-t border-[var(--border-subtle)]">
          {[
            { label: 'Acceptance', value: problem.acceptance,          color: 'text-[#10b981]' },
            { label: 'Difficulty',  value: problem.difficulty,         color: 'text-[#34d399]' },
            { label: 'Frequency',   value: problem.frequency ?? '—',   color: 'text-[var(--text-accent)]' },
          ].map(({ label, value, color }) => (
            <div key={label} className="flex flex-col gap-0.5">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-dim)]">{label}</span>
              <span className={`text-[13px] font-bold ${color}`}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </AnimatedContent>
  );
}
