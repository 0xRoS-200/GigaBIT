import { useState, useCallback } from 'react';
import axios from 'axios';
import { API_BASE, authHeaders } from '../lib/api';

export interface ComplexityResult {
  time_complexity: string;
  space_complexity: string;
  explanation: string;
  optimization_tip: string;
}

export function useComplexity() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<(ComplexityResult & { code: string }) | null>(null);
  const [error, setError] = useState<string | null>(null);

  const analyze = useCallback(async (code: string, language: string, problemKey?: string) => {
    setLoading(true);
    setError(null);
    try {
      const headers = await authHeaders();
      if (!headers.Authorization) throw new Error('You must be logged in to analyze code.');
      const res = await axios.post<ComplexityResult>(
        `${API_BASE}/api/analyze`,
        { code, language, problem_key: problemKey },
        { headers },
      );
      setResult({ ...res.data, code });
    } catch (err: unknown) {
      const e = err as { response?: { data?: { detail?: string } }; message?: string };
      setError(e.response?.data?.detail ?? e.message ?? 'Could not analyze the code.');
    } finally {
      setLoading(false);
    }
  }, []);

  return { loading, result, error, analyze };
}
