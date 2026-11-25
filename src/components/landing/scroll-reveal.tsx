'use client';

import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';

type Direction = 'up' | 'down';

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [direction, setDirection] = useState<Direction>('up');

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let lastY = window.scrollY;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const currentY = window.scrollY;
        const goingDown = currentY >= lastY;
        lastY = currentY;

        if (entry.isIntersecting) {
          setVisible(true);
        } else {
          setDirection(goingDown ? 'up' : 'down');
          setVisible(false);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const hiddenClass =
    direction === 'up'
      ? 'landing-reveal-from-below'
      : 'landing-reveal-from-above';

  return (
    <div
      ref={ref}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
      className={`landing-reveal ${visible ? 'landing-reveal-visible' : hiddenClass} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
