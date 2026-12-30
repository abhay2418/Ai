import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { useEffect, useState, type RefObject } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface RouteSpineProps {
  containerRef: RefObject<HTMLDivElement | null>;
}

const STATION_THRESHOLDS = [0.02, 0.34, 0.64, 0.9];

export function RouteSpine({ containerRef }: RouteSpineProps) {
  const { content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const chapters = content.transitLog.chapters;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 45%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const progressMotionValue = prefersReducedMotion ? scrollYProgress : smoothProgress;
  const [numericProgress, setNumericProgress] = useState(0);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      setNumericProgress(latest);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  const jumpToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <aside
      aria-label={content.transitLog.spineLabel}
      className="hidden lg:block lg:w-12 lg:shrink-0"
    >
      <div className="sticky top-28 flex flex-col items-center">
        <span className="mb-4 font-mono text-[9px] tracking-[0.14em] text-[var(--text-muted)]">
          01–04
        </span>

        {/* Vertical rail container */}
        <div className="relative flex h-[272px] flex-col items-center justify-between">
          {/* Base 1px hairline track */}
          <div
            aria-hidden="true"
            className="absolute bottom-3 top-3 w-[1px] bg-[var(--border-hairline)]"
          />

          {/* Scroll-synced Signal Red progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: progressMotionValue, transformOrigin: 'top' }}
            className="absolute bottom-3 top-3 w-[1.5px] bg-[var(--accent-red)]"
          />

          {/* Station nodes 01 - 04 */}
          {chapters.map((chapter, idx) => {
            const threshold = STATION_THRESHOLDS[idx] ?? idx / Math.max(1, chapters.length - 1);
            const reached = numericProgress >= threshold;
            const isCurrent =
              reached &&
              (idx === chapters.length - 1 ||
                numericProgress < (STATION_THRESHOLDS[idx + 1] ?? 1.01));
            const num = String(idx + 1).padStart(2, '0');

            return (
              <button
                key={chapter.id}
                id={`spine-node-${num}`}
                type="button"
                onClick={() => jumpToChapter(chapter.id)}
                title={`${chapter.stopNumber} · ${chapter.locationLabel}`}
                aria-label={`${chapter.stopNumber}: ${chapter.locationLabel}`}
                className="group relative z-10 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--bg-primary)] transition-colors"
              >
                <span
                  className={`flex h-6 w-6 items-center justify-center rounded-full border font-mono text-[10px] font-medium transition-colors ${
                    isCurrent
                      ? 'border-[var(--accent-red)] bg-[var(--accent-red)] text-[#F5F3EE]'
                      : reached
                        ? 'border-[var(--accent-red)] bg-[var(--bg-primary)] text-[var(--accent-red)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-muted)] group-hover:border-[var(--text-primary)] group-hover:text-[var(--text-primary)]'
                  }`}
                >
                  {num}
                </span>
              </button>
            );
          })}
        </div>

        {/* Route continuation tick */}
        <div
          aria-hidden="true"
          className="mt-2 h-8 w-[1px] border-l border-dashed border-[var(--border-hairline)]"
        />
        <span className="mt-1 font-mono text-[10px] text-[var(--text-muted)]" aria-hidden="true">
          ∞
        </span>
      </div>
    </aside>
  );
}
