import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
    className?: string;
}

export function IconButton({ children, className = '', ...rest }: Props) {
  return (
    <button
      className={`
        p-1.5 rounded-md text-[var(--text-dim)]
        hover:text-[var(--text-accent)] hover:bg-[rgba(var(--accent-primary-rgb),0.1)]
        transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}
