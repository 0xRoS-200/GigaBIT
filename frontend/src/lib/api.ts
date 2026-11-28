import { supabase } from './supabase';

// Backend base URL. Set VITE_API_URL for deployed builds; locally it falls back to port 8000 on the current host.
export const API_BASE: string =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') || `http://${window.location.hostname}:8000`;

export async function authHeaders(): Promise<Record<string, string>> {
  const { data: { session } } = await supabase.auth.getSession();
  return session?.access_token ? { Authorization: `Bearer ${session.access_token}` } : {};
}
