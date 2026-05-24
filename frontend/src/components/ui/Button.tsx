import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'violet' | 'cyan' | 'ghost' | 'subtle';

const VARIANT_STYLES: Record<Variant, string> = {
  violet: 'btn-violet text-white',
  cyan:   'btn-cyan text-[var(--btn-secondary-text)]',
  ghost:  'text-[var(--text-dim)] hover:text-[var(--text-accent)] hover:bg-[rgba(var(--accent-primary-rgb),0.1)] border-0',
  subtle: 'border border-[var(--border-muted)] text-[var(--text-muted)] hover:border-[var(--border-accent)] hover:text-[var(--text-accent)] hover:bg-[rgba(var(--accent-primary-rgb),0.08)]',
};

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'sm' | 'md';
  children: ReactNode;
}

export function Button({
  variant = 'subtle',
  size = 'md',
  className = '',
  children,
  ...rest
}: Props) {
  const pad = size === 'sm' ? 'px-2.5 py-1' : 'px-3.5 py-1.5';

  return (
    <button
      className={`
        inline-flex items-center gap-1.5 rounded-lg font-semibold text-[12px]
        transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed
        ${pad} ${VARIANT_STYLES[variant]} ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}
