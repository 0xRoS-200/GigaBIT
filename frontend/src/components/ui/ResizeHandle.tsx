interface HorizontalProps { direction: 'horizontal' }
interface VerticalProps   { direction: 'vertical' }
type Props = (HorizontalProps | VerticalProps) & { id?: string };

export function ResizeHandle({ direction, id }: Props) {
  const isH = direction === 'horizontal';
  return (
    <div
      id={id}
      className={`
        ${isH ? 'w-2 cursor-col-resize' : 'h-2 cursor-row-resize'}
        flex items-center justify-center group
      `}
    >
      <div
        className={`
          resize-bar transition-all duration-200
          group-hover:bg-[var(--resize-bar-hover)] group-hover:shadow-[0_0_8px_var(--resize-glow)]
          ${isH ? 'w-0.5 h-10' : 'h-0.5 w-10'}
        `}
      />
    </div>
  );
}
