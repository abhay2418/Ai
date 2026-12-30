import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, RotateCw } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

const ROUTE_LEN = 2;
const STATION_LEN = 14;
const STATUS_LEN = 15;

function padFlapText(text: string, length: number): string[] {
  const normalized = text.toUpperCase().slice(0, length);
  return normalized.padEnd(length, ' ').split('');
}

interface FlapRowProps {
  text: string;
  length: number;
  highlight?: boolean;
  staggerOffset?: number;
  reducedMotion: boolean;
}

function FlapCells({
  text,
  length,
  highlight = false,
  staggerOffset = 0,
  reducedMotion,
}: FlapRowProps) {
  const chars = padFlapText(text, length);

  return (
    <div
      className="pointer-events-none inline-flex items-center gap-[2px] sm:gap-[3px]"
      aria-hidden="true"
    >
      {chars.map((char, idx) => {
        const displayChar = char === ' ' ? '\u00A0' : char;
        return (
          <span
            key={idx}
            className="split-flap-cell h-[26px] w-[15px] overflow-hidden font-mono text-[11px] font-medium leading-none sm:h-[30px] sm:w-[19px] sm:text-[13px] lg:h-[34px] lg:w-[22px] lg:text-[14px]"
          >
            {reducedMotion ? (
              <span
                className={
                  highlight && char !== ' '
                    ? 'text-[var(--accent-red)]'
                    : 'text-[var(--flap-tile-text)]'
                }
              >
                {displayChar}
              </span>
            ) : (
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={`${idx}-${char}`}
                  initial={{ rotateX: -80, y: -2, opacity: 0.25 }}
                  animate={{ rotateX: 0, y: 0, opacity: 1 }}
                  exit={{ rotateX: 75, y: 2, opacity: 0.15 }}
                  transition={{
                    duration: 0.18,
                    delay: Math.min((idx + staggerOffset) * 0.012, 0.24),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ transformOrigin: '50% 50%' }}
                  className={
                    highlight && char !== ' '
                      ? 'inline-block text-[var(--accent-red)]'
                      : 'inline-block text-[var(--flap-tile-text)]'
                  }
                >
                  {displayChar}
                </motion.span>
              </AnimatePresence>
            )}
          </span>
        );
      })}
    </div>
  );
}

export function SplitFlapBoard() {
  const { content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stops = content.hero.board.stops;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const safeIndex = activeIndex % stops.length;
  const currentStop = stops[safeIndex];

  const advanceStop = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % stops.length);
  }, [stops.length]);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % stops.length);
    }, 4000);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, isPaused, stops.length, activeIndex]);

  const handlePillClick = (index: number, targetId: string) => {
    setActiveIndex(index);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      aria-label="Route Departure Board"
      className="border border-[var(--border-hairline)] bg-[var(--bg-ink-bar)]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Top clickable Solari board housing */}
      <button
        type="button"
        id="split-flap-board-trigger"
        onClick={advanceStop}
        aria-label={`${currentStop.routeCode} ${currentStop.station} — ${currentStop.status}. ${content.hero.board.advanceHint}`}
        className="group block w-full cursor-pointer px-4 py-4 text-left transition-colors sm:px-6 sm:py-5"
      >
        {/* Header labels row */}
        <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-2">
          <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-[var(--flap-tile-muted)]">
            <span className="inline-block h-1.5 w-1.5 bg-[var(--accent-red)]" aria-hidden="true" />
            <span>SOLARI // DB-SBB TELEMETRY</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[var(--flap-tile-muted)] transition-colors group-hover:text-[var(--flap-tile-text)]">
            <RotateCw className="h-3 w-3" />
            <span className="hidden sm:inline">{content.hero.board.advanceHint}</span>
            <span className="font-tabular">
              {String(safeIndex + 1).padStart(2, '0')}/{String(stops.length).padStart(2, '0')}
            </span>
          </span>
        </div>

        {/* Screen-reader live region */}
        <span className="sr-only" aria-live="polite">
          {currentStop.routeCode} {currentStop.station} — {currentStop.status}
        </span>

        {/* Mechanical Split-Flap Columns */}
        <div className="flex flex-col gap-3.5 md:flex-row md:items-end md:justify-between md:gap-4">
          <div className="flex flex-wrap items-end gap-x-4 gap-y-3 sm:gap-x-6">
            {/* Column 1: ROUTE */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--flap-tile-muted)]">
                {content.hero.board.colRoute}
              </span>
              <FlapCells
                text={currentStop.routeCode}
                length={ROUTE_LEN}
                highlight
                staggerOffset={0}
                reducedMotion={prefersReducedMotion}
              />
            </div>

            {/* Column 2: ORIGIN -> STATION */}
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--flap-tile-muted)]">
                {content.hero.board.colStation}
              </span>
              <FlapCells
                text={currentStop.station}
                length={STATION_LEN}
                staggerOffset={2}
                reducedMotion={prefersReducedMotion}
              />
            </div>
          </div>

          {/* Column 3: STATUS */}
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-[9px] tracking-[0.16em] text-[var(--flap-tile-muted)]">
              {content.hero.board.colStatus}
            </span>
            <FlapCells
              text={currentStop.status}
              length={STATUS_LEN}
              highlight={currentStop.id === 'next'}
              staggerOffset={8}
              reducedMotion={prefersReducedMotion}
            />
          </div>
        </div>
      </button>

      {/* Station jump strip directly underneath */}
      <div className="border-t border-white/10 bg-[var(--bg-surface)] px-3 py-2.5 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5" role="list">
            {stops.map((stop, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={stop.id}
                  id={`station-pill-${stop.id}`}
                  type="button"
                  onClick={() => handlePillClick(idx, stop.targetId)}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[10px] tracking-[0.08em] transition-colors cursor-pointer sm:text-[11px] ${
                    isActive
                      ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 ${
                      isActive ? 'bg-[var(--accent-red)]' : 'bg-[var(--border-hairline)]'
                    }`}
                    aria-hidden="true"
                  />
                  <span>{stop.pillLabel}</span>
                </button>
              );
            })}
          </div>

          <span className="hidden items-center gap-1 font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)] xl:inline-flex">
            <ArrowDownRight className="h-3 w-3 text-[var(--accent-red)]" />
            <span>{content.hero.board.jumpHint}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
