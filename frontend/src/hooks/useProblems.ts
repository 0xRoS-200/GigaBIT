import { useState, useEffect, useCallback } from 'react';
import type { Problem } from '../types';
import { API_BASE } from '../lib/api';

export function useProblems() {
  const [problems, setProblems] = useState<Problem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProblems = useCallback(async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE}/api/problems`);
      if (!res.ok) throw new Error('Failed to fetch problems');
      const data = await res.json() as Record<string, unknown>[];
      
      // Parse JSON fields from the backend
      const parsedProblems = data.map((p: any) => ({
        ...p,
        tags: typeof p.tags === 'string' ? JSON.parse(p.tags || '[]') : p.tags,
        companies: typeof p.companies === 'string' ? JSON.parse(p.companies || '[]') : (p.companies ?? []),
        examples: typeof p.examples === 'string' ? JSON.parse(p.examples || '[]') : p.examples,
        constraints: typeof p.constraints === 'string' ? JSON.parse(p.constraints || '[]') : p.constraints,
        starterCode: typeof p.starter_code === 'string' ? JSON.parse(p.starter_code || '{}') : p.starter_code,
        solutionCode: typeof p.solution_code === 'string' ? JSON.parse(p.solution_code || '{}') : p.solution_code,
      }));
      
      setProblems(parsedProblems);
      setError(null);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    fetchProblems();
  }, [fetchProblems]);

  return { problems, loading, error, refetch: fetchProblems };
}
