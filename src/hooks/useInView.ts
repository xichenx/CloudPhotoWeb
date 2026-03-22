import { useEffect, useRef, useState } from 'react';

type UseInViewOptions = IntersectionObserverInit & {
  /** @brief If true, observer disconnects after first intersect (default true) */
  once?: boolean;
};

/**
 * @brief Detects when an element enters the viewport for scroll-triggered animations.
 * @param options IntersectionObserver options; `once` defaults to true.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(options?: UseInViewOptions) {
  const { once = true, ...observerOpts } = options ?? {};
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          if (once) {
            obs.disconnect();
          }
        } else if (!once) {
          setIsInView(false);
        }
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px',
        ...observerOpts,
      }
    );
    obs.observe(el);
    return () => obs.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- observer options kept stable per mount
  }, [once]);

  return { ref, isInView };
}
