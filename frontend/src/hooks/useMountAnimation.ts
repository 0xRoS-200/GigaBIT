import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface MountAnimOptions {
    from: gsap.TweenVars;
    delay?: number;
}

export function useMountAnimation<T extends HTMLElement = HTMLDivElement>(
  options: MountAnimOptions,
) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        duration: 0.6,
        ease: 'power3.out',
        ...options.from,
        delay: options.delay ?? 0,
      });
    });
    return () => ctx.revert();

  }, [options.delay, options.from]);

  return ref;
}
