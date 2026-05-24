import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Props {
    id: string;
  children: React.ReactNode;
}

export function AnimatedContent({ id, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.fromTo(
      ref.current,
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.28, ease: 'power2.out' },
    );
  }, [id]);

  return <div ref={ref}>{children}</div>;
}
