import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { API_BASE, authHeaders } from '../../lib/api';

interface GenerateResult {
  created: { id: number; title: string }[];
  rejected: { title: string; reason: string }[];
}

interface Props {
  onDone: () => void;
}

const field = 'w-full bg-bg-input border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-base outline-none focus:border-accent-primary';

export function GenerateProblemsPanel({ onDone }: Props) {
  const [company, setCompany] = useState('');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [count, setCount] = useState(1);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<GenerateResult | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setResult(null);
    try {
      const res = await fetch(`${API_BASE}/api/admin/generate-problems`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(await authHeaders()) },
        body: JSON.stringify({ company, topic: topic || null, difficulty, count }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || 'Generation failed.');
      setResult(data);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation failed.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleGenerate} className="bg-bg-panel border border-border-muted rounded-2xl p-6 shadow-sm mb-8 space-y-4">
      <div className="flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-accent-primary" />
        <h2 className="text-lg font-semibold text-text-base m-0">Generate with Gemini</h2>
      </div>
      <p className="text-sm text-text-muted m-0">
        Creates company-style problems as drafts. Each reference solution is run against its own test cases in the judge first, and only problems that pass are saved. Review a draft, then publish it.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input className={`${field} sm:col-span-2`} placeholder="Company, e.g. Google" value={company} onChange={(e) => setCompany(e.target.value)} required maxLength={60} />
        <input className={`${field} sm:col-span-2`} placeholder="Topic (optional), e.g. graphs" value={topic} onChange={(e) => setTopic(e.target.value)} maxLength={60} />
        <select className={field} value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        <select className={field} value={count} onChange={(e) => setCount(Number(e.target.value))}>
          <option value={1}>1 problem</option>
          <option value={2}>2 problems</option>
          <option value={3}>3 problems</option>
        </select>
        <button type="submit" disabled={busy || !company.trim()} className="sm:col-span-2 bg-accent-primary text-white font-semibold rounded-lg px-4 py-2 text-sm disabled:opacity-50 cursor-pointer">
          {busy ? 'Generating and verifying… this can take a minute' : 'Generate drafts'}
        </button>
      </div>

      {error && <p className="m-0 text-sm text-rose-500">{error}</p>}
      {result && (
        <div className="text-sm space-y-1">
          {result.created.map((p) => (
            <p key={p.id} className="m-0 text-emerald-500">Saved draft: {p.title}</p>
          ))}
          {result.rejected.map((p, i) => (
            <p key={i} className="m-0 text-amber-500">Rejected “{p.title}”: {p.reason}</p>
          ))}
          {result.created.length === 0 && result.rejected.length === 0 && <p className="m-0 text-text-muted">Gemini returned nothing.</p>}
        </div>
      )}
    </form>
  );
}
