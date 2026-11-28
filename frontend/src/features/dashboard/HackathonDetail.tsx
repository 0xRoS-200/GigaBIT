import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle, LayoutDashboard, Lock, Trash2 } from 'lucide-react';
import { hackathonApi, formatDuration, type HackathonDetail as Detail, type LeaderboardRow } from '../../lib/hackathonApi';
import { useNow } from '../../hooks/useNow';
import { useProfile } from '../../hooks/useProfile';
import { AppleButton } from '../../components/ui/AppleButton';
import { Loader } from '../../components/ui/Loader';
import { StatusChip } from './HackathonView';

const LEADERBOARD_REFRESH_MS = 15000;

function Avatar({ row }: { row: LeaderboardRow }) {
  return row.photo_url ? (
    <img src={row.photo_url} alt="" className="w-7 h-7 rounded-full object-cover" />
  ) : (
    <span className="w-7 h-7 rounded-full bg-accent-primary/20 text-accent-primary text-xs font-bold inline-flex items-center justify-center">{row.name.charAt(0).toUpperCase()}</span>
  );
}

export function HackathonDetail() {
  const { id } = useParams<{ id: string }>();
  const hid = Number(id);
  const navigate = useNavigate();
  const now = useNow();
  const { profile } = useProfile();
  const [data, setData] = useState<Detail | null>(null);
  const [rows, setRows] = useState<LeaderboardRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const [detail, board] = await Promise.all([hackathonApi.get(hid), hackathonApi.leaderboard(hid)]);
      setData(detail);
      setRows(board.rows);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not load this hackathon.');
    }
  }, [hid]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void load();
  }, [load]);

  // Keep the leaderboard moving while the contest is on.
  const live = data?.status === 'live';
  useEffect(() => {
    if (!live) return;
    const t = window.setInterval(() => void load(), LEADERBOARD_REFRESH_MS);
    return () => window.clearInterval(t);
  }, [live, load]);

  const join = async () => {
    setBusy(true);
    try {
      await hackathonApi.join(hid);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not join.');
    } finally {
      setBusy(false);
    }
  };

  const remove = async () => {
    if (!window.confirm('Delete this hackathon and its leaderboard? This cannot be undone.')) return;
    try {
      await hackathonApi.remove(hid);
      navigate('/hackathon');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete.');
    }
  };

  if (!data) {
    return error ? (
      <div className="text-center py-16 text-text-muted">
        <p className="text-rose-500">{error}</p>
        <button onClick={() => navigate('/hackathon')} className="mt-3 underline cursor-pointer">Back to hackathons</button>
      </div>
    ) : <Loader label="Loading hackathon…" />;
  }

  const start = new Date(data.starts_at).getTime();
  const end = new Date(data.ends_at).getTime();
  const clock = data.status === 'upcoming' ? `Starts in ${formatDuration(start - now)}` : data.status === 'live' ? `${formatDuration(end - now)} left` : 'Finished';
  const canSolve = data.status === 'live' && data.joined;

  return (
    <div className="w-full">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <button onClick={() => navigate('/hackathon')} className="flex items-center gap-2 text-text-muted hover:text-text-base transition-colors font-medium text-sm cursor-pointer">
          <ArrowLeft className="w-4 h-4" /> All hackathons
        </button>
        <AppleButton variant="glass" size="sm" icon={<LayoutDashboard />} iconPosition="start" onClick={() => navigate('/dashboard')}>Dashboard</AppleButton>
      </div>

      <div className="bg-bg-panel border border-border-muted rounded-2xl p-6 mb-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-bold text-text-base m-0">{data.title}</h1>
              <StatusChip status={data.status} />
            </div>
            {data.description && <p className="text-text-muted text-sm mt-2 mb-0 whitespace-pre-wrap">{data.description}</p>}
            <p className="text-xs text-text-dim mt-3 mb-0">
              {new Date(data.starts_at).toLocaleString()} to {new Date(data.ends_at).toLocaleString()} · {data.participant_count} joined
            </p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-black text-text-accent tabular-nums">{clock}</div>
            {!data.joined && data.status !== 'ended' && (
              <div className="mt-3"><AppleButton disabled={busy} onClick={() => void join()}>{busy ? 'Joining…' : 'Join hackathon'}</AppleButton></div>
            )}
            {data.joined && <div className="mt-2 text-emerald-500 text-sm font-semibold">You have joined</div>}
          </div>
        </div>
      </div>
      {error && <p className="text-sm text-rose-500">{error}</p>}

      <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
        <section className="xl:col-span-3 bg-bg-panel border border-border-muted rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-text-base mt-0 mb-4">Problems</h2>
          {data.problems.length === 0 ? (
            <div className="py-10 text-center text-text-muted text-sm flex flex-col items-center gap-2">
              <Lock className="w-6 h-6" />
              {data.status === 'upcoming' ? `The ${data.problem_count} problems are revealed when the hackathon starts.` : 'No problems.'}
            </div>
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="text-text-dim border-b border-border-muted">
                  <th className="py-2 w-10"></th><th className="py-2 font-medium">Title</th><th className="py-2 font-medium">Difficulty</th><th className="py-2 font-medium">Points</th><th className="py-2"></th>
                </tr>
              </thead>
              <tbody>
                {data.problems.map((p) => (
                  <tr key={p.problem_id} className="border-b border-border-muted">
                    <td className="py-3">{p.solved ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Circle className="w-5 h-5 text-text-dim" />}</td>
                    <td className="py-3 font-medium text-text-base">{p.title}</td>
                    <td className={`py-3 font-medium ${p.difficulty === 'Easy' ? 'text-emerald-400' : p.difficulty === 'Medium' ? 'text-amber-400' : 'text-rose-400'}`}>{p.difficulty}</td>
                    <td className="py-3 text-text-muted">{p.points}</td>
                    <td className="py-3 text-right">
                      <button
                        disabled={!canSolve}
                        title={canSolve ? 'Open in the editor' : data.joined ? 'Contest is not live' : 'Join to solve'}
                        onClick={() => navigate(`/problem/${p.problem_id}?hackathon=${hid}`)}
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-accent-primary text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                      >Solve</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </section>

        <section className="xl:col-span-2 bg-bg-panel border border-border-muted rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-text-base mt-0 mb-4">Leaderboard</h2>
          {rows.length === 0 ? (
            <p className="text-sm text-text-muted m-0">Nobody has joined yet.</p>
          ) : (
            <ol className="list-none p-0 m-0 flex flex-col gap-1">
              {rows.map((r) => (
                <li key={r.user_id} className={`flex items-center gap-3 rounded-xl px-3 py-2 ${r.user_id === profile?.id ? 'bg-accent-primary/10' : ''}`}>
                  <span className="w-6 text-sm font-bold text-text-dim tabular-nums">{r.rank}</span>
                  <Avatar row={r} />
                  <span className="flex-1 text-sm font-medium text-text-base truncate">{r.name}</span>
                  <span className="text-xs text-text-muted tabular-nums">{r.solved} solved · {r.minutes}m</span>
                  <span className="w-12 text-right text-sm font-bold text-text-accent tabular-nums">{r.score}</span>
                </li>
              ))}
            </ol>
          )}
          <p className="text-[11px] text-text-dim mt-4 mb-0">Ranked by points, then total time. Each wrong submission adds 5 minutes.</p>
        </section>
      </div>

      {profile?.role === 'admin' && (
        <div className="mt-8 flex justify-end">
          <button onClick={() => void remove()} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-rose-500/30 text-rose-500 text-sm font-semibold cursor-pointer hover:bg-rose-500/10">
            <Trash2 className="w-4 h-4" /> Delete hackathon
          </button>
        </div>
      )}
    </div>
  );
}
