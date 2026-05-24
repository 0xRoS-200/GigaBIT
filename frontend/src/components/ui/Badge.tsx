import type { Difficulty } from '../../types';

const STYLES: Record<Difficulty, string> = {
  Easy:   'badge-easy',
  Medium: 'badge-medium',
  Hard:   'badge-hard',
};

interface Props {
  difficulty: Difficulty;
  className?: string;
}

export function Badge({ difficulty, className = '' }: Props) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${STYLES[difficulty]} ${className}`}
    >
      {difficulty}
    </span>
  );
}
