export interface TestCaseResult {
  status: 'ACCEPTED' | 'WRONG_ANSWER' | string;
  time_taken: string;
  memory_alloc: string;
  inputs: unknown;
  observed: unknown;
  expected: unknown;
}

export interface EvalResult {
  error?: string;
  pass_percentage?: number;
  score?: number | string;
  results?: TestCaseResult[];
}

export interface ProblemExample {
  id: number;
  input: string;
  output: string;
}

export interface Problem {
  id: number;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  acceptance: string;
  frequency?: string;
  tags: string[];
  description: string;
  examples: ProblemExample[];
  constraints: string[];
  key: string;
  problem_key: string;
  companies: string[];
  collections: string[];
  status?: 'published' | 'draft';
  starterCode: Record<string, string>;
  solutionCode?: Record<string, string>;
}

export type Difficulty = 'Easy' | 'Medium' | 'Hard';

export interface Submission {
  id: string;
  timestamp: string;
  status: string;
  score: string;
  language: string;
  code: string;
  timeTaken: string;
  memoryAlloc: string;
}
