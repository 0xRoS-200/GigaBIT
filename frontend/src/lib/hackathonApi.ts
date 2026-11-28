import { API_BASE, authHeaders } from './api';

export type HackathonStatus = 'upcoming' | 'live' | 'ended';

export interface HackathonSummary {
  id: number;
  title: string;
  description: string;
  starts_at: string;
  ends_at: string;
  status: HackathonStatus;
  problem_count: number;
  participant_count: number;
  joined: boolean;
}

export interface HackathonProblemRow {
  problem_id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  solved: boolean;
}

export interface HackathonDetail extends HackathonSummary {
  problems: HackathonProblemRow[];
}

export interface LeaderboardRow {
  rank: number;
  user_id: string;
  name: string;
  photo_url: string | null;
  score: number;
  solved: number;
  minutes: number;
}

export interface HackathonCreateInput {
  title: string;
  description: string;
  starts_at: string;
  ends_at: string;
  problem_ids: number[];
  points_each: number;
}

async function call<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    headers: { 'Content-Type': 'application/json', ...(await authHeaders()), ...(init.headers ?? {}) },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    const detail = (body as { detail?: unknown }).detail;
    throw new Error(typeof detail === 'string' ? detail : 'Request failed.');
  }
  return body as T;
}

export const hackathonApi = {
  list: () => call<HackathonSummary[]>('/api/hackathons'),
  get: (id: number) => call<HackathonDetail>(`/api/hackathons/${id}`),
  join: (id: number) => call<{ joined: boolean }>(`/api/hackathons/${id}/join`, { method: 'POST' }),
  leaderboard: (id: number) => call<{ status: HackathonStatus; rows: LeaderboardRow[] }>(`/api/hackathons/${id}/leaderboard`),
  create: (input: HackathonCreateInput) => call<{ id: number }>('/api/admin/hackathons', { method: 'POST', body: JSON.stringify(input) }),
  remove: (id: number) => call<{ message: string }>(`/api/admin/hackathons/${id}`, { method: 'DELETE' }),
};

/** "2d 3h", "3h 12m", "12m 05s": a short countdown for a number of milliseconds. */
export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${String(m).padStart(2, '0')}m`;
  return `${m}m ${String(s).padStart(2, '0')}s`;
}
