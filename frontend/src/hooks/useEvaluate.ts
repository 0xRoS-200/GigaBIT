import { useState, useCallback } from 'react';
import axios from 'axios';
import type { EvalResult } from '../types';

const API_BASE = `http://${window.location.hostname}:8000`;

export function useEvaluate() {
  const [loading, setLoading] = useState(false);
  const [testResults, setTestResults] = useState<EvalResult | null>(null);

  const evaluate = useCallback(async (problemKey: string, code: string, language: string) => {
    setLoading(true);
    setTestResults(null);
    try {
      const fd = new FormData();
      fd.append('problem_key', problemKey);
      fd.append('user_code', code);
      fd.append('language', language);
      const res = await axios.post(`${API_BASE}/api/evaluate`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setTestResults(res.data);
    } catch (err: unknown) {
      const axErr = err as { response?: { data?: { detail?: string } } };
      setTestResults({
        error: axErr.response?.data?.detail ?? 'Could not connect to the evaluation server.',
      });
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => setTestResults(null), []);

  return { loading, testResults, evaluate, reset };
}
