import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trophy, Users, ListChecks } from 'lucide-react';
import { hackathonApi, formatDuration, type HackathonStatus, type HackathonSummary } from '../../lib/hackathonApi';
import { useNow } from '../../hooks/useNow';
import { useProfile } from '../../hooks/useProfile';
import { useProblems } from '../../hooks/useProblems';
import { AppleButton } from '../../components/ui/AppleButton';
import { Loader } from '../../components/ui/Loader';

const field = 'w-full bg-bg-input border border-border-subtle rounded-lg px-3 py-2 text-sm text-text-base outline-none focus:border-accent-primary';

export function StatusChip({ status }: { status: HackathonStatus }) {
  const style = {
    live: 'bg-emerald-500/15 text-emerald-500',
    upcoming: 'bg-amber-500/15 text-amber-500',
    ended: 'bg-bg-input text-text-dim',
  }[status];
  return (
    <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${style}`}>
      {status === 'live' && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
      {status}
    </span>
  );
}

function when(h: HackathonSummary, now: number): string {
  const start = new Date(h.starts_at).getTime();
  const end = new Date(h.ends_at).getTime();
  if (h.status === 'upcoming') return `Starts in ${formatDuration(start - now)}`;
  if (h.status === 'live') return `Ends in ${formatDuration(end - now)}`;
  return `Ended ${new Date(h.ends_at).toLocaleDateString()}`;
}

const toLocalInput = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);

function CreateForm({ onCreated, onCancel }: { onCreated: () => void; onCancel: () => void }) {
  const { problems } = useProblems();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startsAt, setStartsAt] = useState(() => toLocalInput(new Date(Date.now() + 10 * 60000)));
  const [endsAt, setEndsAt] = useState(() => toLocalInput(new Date(Date.now() + 130 * 60000)));
  const [points, setPoints] = useState(100);
  const [picked, setPicked] = useState<number[]>([]);
  const [query, setQuery] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const shown = useMemo(() => problems.filter((p) => p.title.toLowerCase().includes(query.toLowerCase())), [problems, query]);
  const toggle = (id: number) => setPicked((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      await hackathonApi.create({
        title, description, problem_ids: picked, points_each: points,
        starts_at: new Date(startsAt).toISOString(), ends_at: new Date(endsAt).toISOString(),
      });
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the hackathon.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="bg-bg-panel border border-border-muted rounded-2xl p-6 mb-8 space-y-4">
      <h2 className="text-lg font-semibold text-text-base m-0">New hackathon</h2>
      <input className={field} placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={3} maxLength={100} />
      <textarea className={field} placeholder="Description (optional)" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} maxLength={2000} />
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="text-xs text-text-muted">Starts<input type="datetime-local" className={`${field} mt-1`} value={startsAt} onChange={(e) => setStartsAt(e.target.value)} required /></label>
        <label className="text-xs text-text-muted">Ends<input type="datetime-local" className={`${field} mt-1`} value={endsAt} onChange={(e) => setEndsAt(e.target.value)} required /></label>
        <label className="text-xs text-text-muted">Points per problem<input type="number" min={10} max={1000} className={`${field} mt-1`} value={points} onChange={(e) => setPoints(Number(e.target.value))} /></label>
      </div>
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-text-base">Problems <span className="text-text-muted font-normal">({picked.length} selected)</span></span>
          <input className={`${field} max-w-[220px]`} placeholder="Search problems" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <div className="max-h-56 overflow-y-auto border border-border-subtle rounded-lg divide-y divide-border-subtle">
          {shown.map((p) => (
            <label key={p.id} className="flex items-center gap-3 px-3 py-2 text-sm cursor-pointer hover:bg-bg-hover">
              <input type="checkbox" checked={picked.includes(p.id)} onChange={() => toggle(p.id)} />
              <span className="flex-1 text-text-base">{p.title}</span>
              <span className="text-xs text-text-dim">{p.difficulty}</span>
            </label>
          ))}
          {shown.length === 0 && <div className="px-3 py-4 text-sm text-text-muted">No problems match.</div>}
        </div>
      </div>
      {error && <p className="m-0 text-sm text-rose-500">{error}</p>}
      <div className="flex gap-3 justify-end">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg border border-border-muted text-sm text-text-muted cursor-pointer">Cancel</button>
        <AppleButton type="submit" size="sm" disabled={busy || picked.length === 0}>{busy ? 'Creating…' : 'Create hackathon'}</AppleButton>
      </div>
    </form>
  );
}

function Section({ title, items, now, onOpen }: { title: string; items: HackathonSummary[]; now: number; onOpen: (id: number) => void }) {
  if (items.length === 0) return null;
  return (
    <section className="mb-8">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-text-muted mb-3">{title}</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {items.map((h) => (
          <button key={h.id} onClick={() => onOpen(h.id)} className="text-left bg-bg-panel border border-border-muted rounded-2xl p-5 hover:border-accent-primary/50 transition-colors cursor-pointer">
            <div className="flex items-start justify-between gap-3 mb-2">
              <span className="text-text-base font-semibold text-lg">{h.title}</span>
              <StatusChip status={h.status} />
            </div>
            {h.description && <p className="text-sm text-text-muted m-0 mb-3 line-clamp-2">{h.description}</p>}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-muted">
              <span className="font-semibold text-text-accent">{when(h, now)}</span>
              <span className="inline-flex items-center gap-1"><ListChecks className="w-3.5 h-3.5" />{h.problem_count} problems</span>
              <span className="inline-flex items-center gap-1"><Users className="w-3.5 h-3.5" />{h.participant_count} joined</span>
              {h.joined && <span className="text-emerald-500 font-semibold">Joined</span>}
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

export function HackathonView() {
  const navigate = useNavigate();
  const { profile } = useProfile();
  const now = useNow();
  const [items, setItems] = useState<HackathonSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  const load = useCallback(async () => {
    try {
      setItems(await hackathonApi.list());
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load hackathons.');
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  if (items === null && !error) return <Loader label="Loading hackathons…" />;

  const list = items ?? [];
  const open = (id: number) => navigate(`/hackathon/${id}`);

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-2xl font-bold text-text-base m-0 flex items-center gap-2"><Trophy className="w-6 h-6 text-accent-primary" /> Hackathons</h1>
          <p className="text-text-muted text-sm mt-1 mb-0">Timed contests. Solve the set before the clock runs out and climb the leaderboard.</p>
        </div>
        {profile?.role === 'admin' && !creating && (
          <AppleButton size="sm" icon={<Plus />} iconPosition="start" onClick={() => setCreating(true)}>Create hackathon</AppleButton>
        )}
      </div>

      {creating && <CreateForm onCancel={() => setCreating(false)} onCreated={() => { setCreating(false); void load(); }} />}
      {error && <p className="text-sm text-rose-500">{error}</p>}

      <Section title="Live now" items={list.filter((h) => h.status === 'live')} now={now} onOpen={open} />
      <Section title="Upcoming" items={list.filter((h) => h.status === 'upcoming').sort((a, b) => a.starts_at.localeCompare(b.starts_at))} now={now} onOpen={open} />
      <Section title="Past" items={list.filter((h) => h.status === 'ended')} now={now} onOpen={open} />

      {list.length === 0 && !error && (
        <div className="bg-bg-panel border border-border-muted rounded-2xl p-10 text-center text-text-muted text-sm">
          No hackathons yet.{profile?.role === 'admin' ? ' Create the first one above.' : ' Check back soon.'}
        </div>
      )}
    </div>
  );
}
