import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Circle, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { useProblems } from '../../../hooks/useProblems';
import { useSavedProblems } from '../../../hooks/useSavedProblems';
import { GlassTabs } from '../../../components/liquid-glass';
import { Loader } from '../../../components/ui/Loader';
import { CompanyBadge, CompanyLogo } from '../../../components/ui/CompanyLogo';

type Level = 'All' | 'Easy' | 'Medium' | 'Hard';

interface ProblemSetProps {
  onProblemSelect?: () => void;
  currentProblemId?: number;
  savedOnly?: boolean;
  /** Show only the problems of one study list, for example "Blind 75". */
  collection?: string;
  /** Show only one company's problems (hides the company filter). */
  fixedCompany?: string;
}

export const ProblemSet: React.FC<ProblemSetProps> = ({ onProblemSelect, currentProblemId, savedOnly = false, collection, fixedCompany }) => {
  const navigate = useNavigate();
  const { problems: allProblems, loading, error, solvedIds } = useProblems();
  const { saved, isSaved, toggle } = useSavedProblems();
  const [level, setLevel] = useState<Level>('All');
  const base = allProblems
    .filter((p) => !savedOnly || saved.includes(p.id))
    .filter((p) => !collection || (p.collections ?? []).includes(collection))
    .filter((p) => !fixedCompany || (p.companies ?? []).includes(fixedCompany));
  const [selectedCompany, setCompany] = useState<string | null>(null);
  const companies = fixedCompany ? [] : Array.from(new Set(base.flatMap((p) => p.companies ?? []))).sort();
  // A selection whose chip has disappeared (e.g. its last saved problem was unsaved) no longer applies.
  const company = selectedCompany && companies.includes(selectedCompany) ? selectedCompany : null;
  const problems = base.filter((p) => (level === 'All' || p.difficulty === level) && (!company || (p.companies ?? []).includes(company)));
  const [requestedPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  if (loading) return <Loader label="Loading problems…" />;
  if (error) return <div className="p-8 text-center text-rose-500">Failed to load problems: {error}</div>;

  const progress = (level: Level) => {
    const pool = base.filter((p) => level === 'All' || p.difficulty === level);
    return `${pool.filter((p) => solvedIds.includes(p.id)).length}/${pool.length}`;
  };

  const totalPages = Math.ceil((problems?.length || 0) / itemsPerPage);
  const currentPage = Math.min(requestedPage, Math.max(1, totalPages));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProblems = problems.slice(startIndex, startIndex + itemsPerPage);

  const handleProblemClick = (id: number) => {
    navigate(`/problem/${id}`);
    if (onProblemSelect) onProblemSelect();
  };

  return (
    <div className="bg-bg-panel border border-border-muted rounded-2xl p-6 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h2 className="text-text-base font-semibold text-lg flex items-center gap-2">{fixedCompany && <CompanyLogo name={fixedCompany} size={20} />}{savedOnly ? 'Saved Problems' : (collection ?? fixedCompany ?? 'Problems')}</h2>
        <GlassTabs<Level>
          aria-label="Filter by difficulty"
          value={level}
          onValueChange={(v) => { setLevel(v); setCurrentPage(1); }}
          options={[
            { value: 'All', label: 'All' },
            { value: 'Easy', label: 'Easy' },
            { value: 'Medium', label: 'Medium' },
            { value: 'Hard', label: 'Hard' },
          ]}
        />
      </div>

      {companies.length > 0 && (
        <div className="mb-6">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by company">
          {[null, ...companies].map((c) => (
            <button
              key={c ?? 'all'}
              type="button"
              onClick={() => { setCompany(c); setCurrentPage(1); }}
              aria-pressed={company === c}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${company === c ? 'bg-accent-primary text-white border-accent-primary' : 'bg-bg-panel text-text-muted border-border-subtle hover:text-text-base'}`}
            >
              {c === null ? 'All companies' : <CompanyBadge name={c} />}
            </button>
          ))}
        </div>
        <p className="text-[11px] text-text-dim mt-2 mb-0">Company labels show the style of question commonly practised for that company. They are not a record of real interviews.</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 bg-bg-input p-4 rounded-xl border border-border-subtle">
        <div className="text-text-base text-sm mb-2 sm:mb-0">
          Solved: <span className="text-text-base font-semibold">{progress('All')}</span>
        </div>
        <div className="flex gap-4 text-xs font-medium">
          <div className="flex items-center gap-2 bg-bg-panel px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">Easy</span>
            <span className="text-text-base">{progress('Easy')}</span>
          </div>
          <div className="flex items-center gap-2 bg-bg-panel px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-md">Medium</span>
            <span className="text-text-base">{progress('Medium')}</span>
          </div>
          <div className="flex items-center gap-2 bg-bg-panel px-3 py-1.5 rounded-lg border border-border-subtle">
            <span className="text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md">Hard</span>
            <span className="text-text-base">{progress('Hard')}</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto min-h-[400px]">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border-muted text-text-dim">
              <th className="py-3 px-4 font-medium w-16">Status</th>
              <th className="py-3 px-4 font-medium">Title</th>
              <th className="py-3 px-4 font-medium"><span className="inline-flex items-center gap-1 cursor-pointer hover:text-text-base">Topic <span className="text-[10px]">↕</span></span></th>
              <th className="py-3 px-4 font-medium"><span className="inline-flex items-center gap-1 cursor-pointer hover:text-text-base">Difficulty <span className="text-[10px]">↕</span></span></th>
              <th className="py-3 px-4 font-medium w-16 text-center">Save</th>
            </tr>
          </thead>
          <tbody>
            {currentProblems.map((prob) => {
              const isSolved = solvedIds.includes(prob.id);
              const isCurrent = prob.id === currentProblemId;
              return (
                <tr 
                  key={prob.id}
                  onClick={() => handleProblemClick(prob.id)}
                  className={`border-b border-border-muted hover:bg-bg-hover transition-colors cursor-pointer group ${isCurrent ? 'bg-accent-primary/10 border-l-4 border-l-accent-primary' : ''}`}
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
                    {(prob.companies ?? []).map((c) => (
                      <span key={c} title={c} className="ml-2 inline-flex align-middle"><CompanyLogo name={c} size={16} /></span>
                    ))}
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
                  <td className="py-4 px-4 text-center">
                    <button
                      type="button"
                      aria-label={isSaved(prob.id) ? 'Remove from saved' : 'Save problem'}
                      aria-pressed={isSaved(prob.id)}
                      onClick={(e) => { e.stopPropagation(); toggle(prob.id); }}
                      className="p-1 rounded-md text-text-dim hover:text-accent-primary transition-colors cursor-pointer"
                    >
                      <Bookmark className={`w-5 h-5 ${isSaved(prob.id) ? 'fill-accent-primary text-accent-primary' : ''}`} />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {problems.length === 0 && (
          <div className="py-16 text-center text-text-muted text-sm">
            {savedOnly && base.length === 0 ? 'Nothing saved yet. Tap the bookmark on any problem to keep it here.' : 'No problems match this filter.'}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-4 mt-6">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(p => p - 1)}
            className="p-2 rounded-lg border border-border-subtle bg-bg-panel text-text-muted hover:bg-bg-hover hover:text-text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-text-muted text-sm font-medium">
            Page {currentPage} of {totalPages}
          </span>
          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(p => p + 1)}
            className="p-2 rounded-lg border border-border-subtle bg-bg-panel text-text-muted hover:bg-bg-hover hover:text-text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
