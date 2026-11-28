interface Props {
  label?: string;
  /** Cover the whole screen (page-level loads). Otherwise it fills the space it is placed in. */
  fullScreen?: boolean;
}

// The one loading indicator used across the app, so a screen never shows two different loaders.
export function Loader({ label = 'Loading…', fullScreen = false }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-4 text-text-muted ${fullScreen ? 'h-screen w-screen bg-bg-base' : 'w-full py-16'}`}
    >
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-[3px] border-border-muted" />
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-accent-primary animate-spin" />
        <img src="/logo.svg" alt="" className="absolute inset-3 w-8 h-8 object-contain" />
      </div>
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
