import { useCallback, useEffect, useState } from 'react';
import clsx from 'clsx';

/* ---------------------------------------------------------------------------
 * Types & defaults
 * --------------------------------------------------------------------------- */

export type AppScreenshotSlide = {
  src: string;
  alt: string;
  caption: string;
};

const DEFAULT_SLIDES: AppScreenshotSlide[] = [
  {
    src: '/ios_room.png',
    alt: 'CloudPhoto 存储空间界面',
    caption: '存储空间：教程入口、多厂商配置与默认存储管理',
  },
  {
    src: '/ios_photo.png',
    alt: 'CloudPhoto 照片浏览界面',
    caption: '照片：时间线浏览、相册与缩略图，随手翻看',
  },
  {
    src: '/ios_setting.png',
    alt: 'CloudPhoto 我的界面',
    caption: '我的：账户、主题与通知等设置，与 App 整体风格一致',
  },
];

const AUTOPLAY_MS = 5200;

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/* ---------------------------------------------------------------------------
 * Phone chrome + image
 * --------------------------------------------------------------------------- */

function PhoneChrome({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        'rounded-[1.75rem] p-1.5 sm:p-2 shadow-2xl ring-1',
        'bg-gradient-to-b from-slate-200 via-slate-100 to-slate-200 ring-slate-300/80',
        'dark:from-slate-700 dark:via-slate-800 dark:to-slate-900 dark:ring-white/10',
        className
      )}
    >
      <div className="relative overflow-hidden rounded-[1.4rem] sm:rounded-[1.65rem] bg-white dark:bg-slate-900 shadow-inner">
        {children}
      </div>
    </div>
  );
}

function SlidePicture({
  slide,
  eager,
  kenBurns,
}: {
  slide: AppScreenshotSlide;
  eager: boolean;
  kenBurns: boolean;
}) {
  return (
    <div className="relative w-full overflow-hidden rounded-[1.2rem] sm:rounded-[1.35rem]">
      <img
        src={slide.src}
        alt={slide.alt}
        width={280}
        height={606}
        className={clsx(
          'block w-full h-auto object-cover object-top bg-white dark:bg-slate-900 select-none pointer-events-none',
          kenBurns && 'motion-safe:animate-ken-burns'
        )}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        draggable={false}
      />
    </div>
  );
}

/* ---------------------------------------------------------------------------
 * Main — 三列同时可见：左 / C 位 / 右，仅自动轮播切换 C 位
 * --------------------------------------------------------------------------- */

type AppScreenshotCarouselProps = {
  slides?: AppScreenshotSlide[];
  className?: string;
};

/**
 * Shows three screenshots at once (prev / current / next). Center is the hero;
 * sides are scaled and rotated in 3D. Only autoplay advances the center index.
 */
export default function AppScreenshotCarousel({
  slides = DEFAULT_SLIDES,
  className,
}: AppScreenshotCarouselProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  /** 第 1 次自动切 C 位之后才播放入场动画，避免首屏三张一起弹动 */
  const [deckCycle, setDeckCycle] = useState(0);
  const n = slides.length;

  const goNext = useCallback(() => {
    if (n <= 1) {
      return;
    }
    setIndex((i) => (i + 1) % n);
    setDeckCycle((c) => c + 1);
  }, [n]);

  useEffect(() => {
    if (reducedMotion || n <= 1) {
      return;
    }
    const tick = () => {
      if (document.visibilityState !== 'visible') {
        return;
      }
      goNext();
    };
    const id = window.setInterval(tick, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [reducedMotion, n, goNext]);

  if (n === 0) {
    return null;
  }

  if (n === 1) {
    const only = slides[0];
    return (
      <div className={clsx('w-full max-w-[320px] mx-auto px-3', className)}>
        <figure className="flex flex-col items-center">
          <PhoneChrome>
            <SlidePicture slide={only} eager kenBurns={!reducedMotion} />
          </PhoneChrome>
          <figcaption className="mt-6 text-sm text-slate-500 dark:text-zinc-500 text-center max-w-md px-2">
            {only.caption}
          </figcaption>
        </figure>
      </div>
    );
  }

  const leftSlide = slides[(index - 1 + n) % n];
  const centerSlide = slides[index];
  const rightSlide = slides[(index + 1) % n];

  const sideTransition =
    'transition-[transform,opacity,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none';

  const slotAnim = (role: 'left' | 'center' | 'right') => {
    if (deckCycle === 0 || reducedMotion) {
      return undefined;
    }
    if (role === 'left') {
      return 'motion-safe:animate-deck-slot-left';
    }
    if (role === 'center') {
      return 'motion-safe:animate-deck-slot-center';
    }
    return 'motion-safe:animate-deck-slot-right';
  };

  return (
    <div className={clsx('w-full max-w-[920px] mx-auto px-3 sm:px-4', className)}>
      <figure className="flex flex-col items-center">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="CloudPhoto 应用界面截图，自动轮播"
          aria-live="polite"
          className={clsx(
            'w-full [perspective:min(1100px,96vw)]',
            reducedMotion && '[perspective:none]'
          )}
        >
          {/* 横向三列：左 / C 位 / 右 同时可见；flex + items-end 底对齐，比例 28% / 44% / 28% */}
          <div
            className={clsx(
              'flex flex-row items-end justify-center',
              'w-full max-w-[900px] mx-auto',
              'gap-1 min-[400px]:gap-3 sm:gap-6 md:gap-10',
              'min-h-[min(62vh,520px)] pt-4 pb-2'
            )}
          >
            <div className="flex min-w-0 basis-[28%] justify-end [transform-style:preserve-3d]">
              <div
                className={clsx(
                  'w-full max-w-[240px] origin-bottom-right',
                  sideTransition,
                  reducedMotion
                    ? '[transform:scale(0.88)] opacity-90'
                    : '[transform:rotateY(17deg)_scale(0.86)] opacity-[0.92]',
                  'shadow-lg shadow-slate-900/10 dark:shadow-black/40'
                )}
              >
                {/* 内层单独做进入动画，避免与外层 3D transform 串在同一层冲突 */}
                <div
                  key={`L-${index}-${leftSlide.src}`}
                  className={clsx('will-change-[transform,opacity,filter]', slotAnim('left'))}
                >
                  <PhoneChrome>
                    <SlidePicture slide={leftSlide} eager={false} kenBurns={false} />
                  </PhoneChrome>
                </div>
              </div>
            </div>

            <div className="relative z-20 flex min-w-0 basis-[44%] justify-center">
              <div
                className={clsx(
                  'w-full max-w-[280px]',
                  'drop-shadow-[0_20px_50px_rgba(15,23,42,0.28)] dark:drop-shadow-[0_24px_56px_rgba(0,0,0,0.45)]'
                )}
              >
                <div
                  key={`C-${index}-${centerSlide.src}`}
                  className={clsx('will-change-[transform,opacity]', slotAnim('center'))}
                >
                  <PhoneChrome
                    className={clsx(
                      'ring-2 ring-sky-400/35 dark:ring-emerald-500/30',
                      'shadow-[0_24px_64px_-12px_rgba(14,165,233,0.28)] dark:shadow-[0_28px_64px_-8px_rgba(16,185,129,0.2)]'
                    )}
                  >
                    <SlidePicture slide={centerSlide} eager kenBurns={!reducedMotion} />
                  </PhoneChrome>
                </div>
              </div>
            </div>

            <div className="flex min-w-0 basis-[28%] justify-start [transform-style:preserve-3d]">
              <div
                className={clsx(
                  'w-full max-w-[240px] origin-bottom-left',
                  sideTransition,
                  reducedMotion
                    ? '[transform:scale(0.88)] opacity-90'
                    : '[transform:rotateY(-17deg)_scale(0.86)] opacity-[0.92]',
                  'shadow-lg shadow-slate-900/10 dark:shadow-black/40'
                )}
              >
                <div
                  key={`R-${index}-${rightSlide.src}`}
                  className={clsx('will-change-[transform,opacity,filter]', slotAnim('right'))}
                >
                  <PhoneChrome>
                    <SlidePicture slide={rightSlide} eager={false} kenBurns={false} />
                  </PhoneChrome>
                </div>
              </div>
            </div>
          </div>
        </div>

        <figcaption
          key={index}
          className={clsx(
            'mt-6 text-sm text-slate-500 dark:text-zinc-500 text-center max-w-md leading-relaxed px-2',
            deckCycle > 0 && !reducedMotion && 'motion-safe:animate-caption-deck'
          )}
        >
          {centerSlide.caption}
        </figcaption>
      </figure>
    </div>
  );
}
  