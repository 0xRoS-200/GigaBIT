import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Problem } from '../types';
import { API_BASE } from '../lib/api';

interface ProblemsValue {
  problems: Problem[];
  /** True only until the first load finishes; a later refetch updates the list silently. */
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

const ProblemsContext = createContext<ProblemsValue | null>(null);

const parseList = (v: unknown, fallback: unknown) => (typeof v === 'string' ? JSON.parse(v || JSON.stringify(fallback)) : (v ?? fallback));

// Problems are fetched once for the whole app, so moving between pages never starts from an empty list.
export function ProblemsProvider({ children }: { children: ReactNode }) {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refetch = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/problems`);
      if (!res.ok) throw new Error('Failed to fetch problems');
      const data = (await res.json()) as Record<string, unknown>[];
      setProblems(
        data.map((p) => ({
          ...p,
          tags: parseList(p.tags, []),
          companies: parseList(p.companies, []),
          examples: parseList(p.examples, []),
          constraints: parseList(p.constraints, []),
          starterCode: parseList(p.starter_code, {}),
          solutionCode: parseList(p.solution_code, {}),
        })) as unknown as Problem[],
      );
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch problems');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refetch();
  }, [refetch]);

  return <ProblemsContext.Provider value={{ problems, loading, error, refetch }}>{children}</ProblemsContext.Provider>;
}

export function useProblems(): ProblemsValue {
  const ctx = useContext(ProblemsContext);
  if (!ctx) throw new Error('useProblems must be used inside ProblemsProvider');
  return ctx;
}
