import clsx from 'clsx';
import type { CSSProperties, ReactNode } from 'react';
import { useInView } from '../hooks/useInView';

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** @brief Stagger delay in ms */
  delayMs?: number;
};

/**
 * @brief Fades and slides content in when it scrolls into view.
 */
export default function Reveal({ children, className, delayMs = 0 }: RevealProps) {
  const { ref, isInView } = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={clsx('reveal-on-scroll', isInView && 'reveal-visible', className)}
      style={{ '--reveal-delay': `${delayMs}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
