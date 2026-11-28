import { useState } from 'react';
import { ArrowLeft, ListChecks } from 'lucide-react';
import { useProblems } from '../../hooks/useProblems';
import { GlassTabs } from '../../components/liquid-glass';
import { CompanyLogo } from '../../components/ui/CompanyLogo';
import { Loader } from '../../components/ui/Loader';
import { ProblemSet } from './components/ProblemSet';

type Kind = 'study' | 'company';
interface Group {
  name: string;
  total: number;
  solved: number;
}

export function ListsView() {
  const { problems, loading, solvedIds } = useProblems();
  const [kind, setKind] = useState<Kind>('study');
  const [open, setOpen] = useState<{ kind: Kind; name: string } | null>(null);

  if (loading) return <Loader label="Loading lists…" />;

  const group = (pick: (p: (typeof problems)[number]) => string[]): Group[] => {
    const map = new Map<string, Group>();
    for (const p of problems) {
      for (const name of pick(p)) {
        const g = map.get(name) ?? { name, total: 0, solved: 0 };
        g.total += 1;
        if (solvedIds.includes(p.id)) g.solved += 1;
        map.set(name, g);
      }
    }
    return [...map.values()].sort((a, b) => b.total - a.total || a.name.localeCompare(b.name));
  };

  if (open) {
    return (
      <div className="w-full">
        <button onClick={() => setOpen(null)} className="flex items-center gap-2 text-text-muted hover:text-text-base transition-colors mb-4 font-medium text-sm cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> All lists
        </button>
        <ProblemSet collection={open.kind === 'study' ? open.name : undefined} fixedCompany={open.kind === 'company' ? open.name : undefined} />
      </div>
    );
  }

  const groups = kind === 'study' ? group((p) => p.collections ?? []) : group((p) => p.companies ?? []);

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-base m-0 flex items-center gap-2"><ListChecks className="w-6 h-6 text-accent-primary" /> Lists</h1>
          <p className="text-text-muted text-sm mt-1 mb-0">Curated problem sets and company-style practice, with your progress.</p>
        </div>
        <GlassTabs<Kind>
          aria-label="List type"
          value={kind}
          onValueChange={setKind}
          options={[{ value: 'study', label: 'Study lists' }, { value: 'company', label: 'Companies' }]}
        />
      </div>

      {kind === 'company' && groups.length > 0 && (
        <p className="text-[11px] text-text-dim -mt-3 mb-5">Company labels show the style of question commonly practised for that company. They are not a record of real interviews.</p>
      )}

      {groups.length === 0 ? (
        <div className="bg-bg-panel border border-border-muted rounded-2xl p-10 text-center text-text-muted text-sm">
          {kind === 'study' ? 'No study lists yet. They appear here once an admin adds them.' : 'No company lists yet. They appear here once company-style problems are published.'}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {groups.map((g) => {
            const pct = g.total ? Math.round((g.solved / g.total) * 100) : 0;
            return (
              <button
                key={g.name}
                onClick={() => setOpen({ kind, name: g.name })}
                className="text-left bg-bg-panel border border-border-muted rounded-2xl p-5 shadow-sm hover:border-accent-primary/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  {kind === 'company' ? <CompanyLogo name={g.name} size={26} /> : <ListChecks className="w-6 h-6 text-accent-primary" />}
                  <span className="text-text-base font-semibold text-base">{g.name}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-text-muted mb-2">
                  <span>{g.solved} of {g.total} solved</span>
                  <span>{pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-bg-input overflow-hidden">
                  <div className="h-full rounded-full bg-accent-primary transition-all" style={{ width: `${pct}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
