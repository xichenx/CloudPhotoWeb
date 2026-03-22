import { useEffect, useState } from 'react';

const HEADER_PX = 68;

/**
 * @brief Top progress bar showing scroll depth through the page (流程感).
 */
export default function ScrollProgress() {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      if (scrollable <= 0) {
        setPct(100);
        return;
      }
      setPct(Math.min(100, Math.max(0, (doc.scrollTop / scrollable) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      className="fixed left-0 right-0 z-[45] pointer-events-none h-[3px]"
      style={{ top: HEADER_PX }}
      aria-hidden
    >
      <div className="h-full w-full bg-slate-200/60 dark:bg-white/5" />
      <div
        className="absolute left-0 top-0 h-full rounded-r-full bg-gradient-to-r from-sky-500 via-emerald-500 to-cyan-500 shadow-[0_0_12px_rgba(14,165,233,0.45)] transition-[width] duration-200 ease-out motion-reduce:transition-none"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}
