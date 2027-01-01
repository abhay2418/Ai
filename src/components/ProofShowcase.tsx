import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Minus, Pause, Play, Plus, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { mediaCatalog, type MediaAsset } from '../data/media';
import type { ProofCategory } from '../types/content';
import { shadePalettes } from '../utils/accent';

const CAROUSEL_MS = 6500;

const STUDY_SIMS = [
  { code: 'M04', name: 'CPU Scheduling', stat: 'RR · SJF · FIFO', bars: [72, 48, 90, 62, 84, 54] },
  { code: 'M09', name: 'B-Tree Index', stat: 'O(log n) Balanced Split', bars: [45, 78, 60, 92, 74, 88] },
  { code: 'M14', name: 'Gradient Descent', stat: 'η = 0.05 · Converging', bars: [95, 76, 58, 42, 28, 18] },
] as const;

const TETHER_AUDIO = [
  { label: 'CALM', bars: [24, 40, 32, 54, 44, 62, 36, 30, 50, 34] },
  { label: 'ALERT', bars: [48, 76, 62, 92, 70, 86, 58, 82, 94, 64] },
  { label: 'SURGE', bars: [70, 92, 56, 98, 86, 76, 96, 68, 90, 94] },
] as const;

interface ProofShowcaseProps {
  onOpenLightbox: (asset: MediaAsset, group?: MediaAsset[]) => void;
}

export function ProofShowcase({ onOpenLightbox }: ProofShowcaseProps) {
  const { language, content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const sc = content.showcase;
  const slides = sc.slides;

  const [slideIdx, setSlideIdx] = useState(0);
  const [subPhotoIdx, setSubPhotoIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const [simIdx, setSimIdx] = useState(0);
  const [audioIdx, setAudioIdx] = useState(1);

  const [activeFilter, setActiveFilter] = useState<ProofCategory>('all');
  const [openRowId, setOpenRowId] = useState<string | null>(null);

  const safeSlideIdx = slideIdx % slides.length;
  const activeSlide = slides[safeSlideIdx];
  const palette = shadePalettes[activeSlide.shade];
  const isRunning = !prefersReducedMotion && !paused && !hovered;

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
      setSubPhotoIdx(0);
    }, CAROUSEL_MS);
    return () => window.clearInterval(timer);
  }, [isRunning, slides.length]);

  const handleSelectSlide = (idx: number) => {
    setSlideIdx(idx);
    setSubPhotoIdx(0);
  };

  const activePhotoGroup = activeSlide.photos.map((p) => mediaCatalog[p.mediaId]);
  const activePhotoMeta: MediaAsset | null =
    activeSlide.photos.length > 0
      ? mediaCatalog[activeSlide.photos[subPhotoIdx % activeSlide.photos.length].mediaId]
      : null;

  const activeLink = activeSlide.linkKey ? siteConfig.links[activeSlide.linkKey] : undefined;

  const filteredRows =
    activeFilter === 'all' ? sc.rows : sc.rows.filter((r) => r.category === activeFilter);

  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
      className="relative scroll-mt-14 border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="container-stage">
        <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end">
          <div>
            <span
              style={{ color: palette.cssVar }}
              className="font-mono text-[11px] font-semibold tracking-[0.14em]"
            >
              {sc.eyebrow}
            </span>
            <h2
              id="proof-heading"
              className="mt-2 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[46px]"
            >
              {sc.title}
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
            {sc.subtitle}
          </p>
        </div>

        {/* FEATURED SHOWCASE CAROUSEL */}
        <div
          className="studio-card relative overflow-hidden rounded-3xl p-4 sm:p-6"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <div
            aria-hidden="true"
            style={{ background: palette.glow }}
            className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 opacity-75 blur-3xl transition-all duration-500"
          />

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeSlide.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8"
            >
              {/* LEFT (7 cols) */}
              <div className="lg:col-span-7">
                {activeSlide.variant === 'study-hub' ? (
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0A0E18] text-white shadow-2xl">
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/5 px-4 py-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                        <span className="h-2 w-2 rounded-full bg-white/30" />
                        <span className="h-2 w-2 rounded-full bg-[#60A5FA]" />
                      </div>
                      <span className="rounded-full border border-white/10 bg-black/40 px-3 py-0.5 font-mono text-[10px] text-white/75">
                        dhbw-study-hub.vercel.app
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-[#60A5FA]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
                        LIVE
                      </span>
                    </div>

                    <div className="precision-grid p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-[0.12em] text-white/60">
                          INTERACTIVE SIMULATOR SANDBOX
                        </span>
                        <span className="font-mono text-[10.5px] font-semibold text-[#60A5FA]">
                          {STUDY_SIMS[simIdx].stat}
                        </span>
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {STUDY_SIMS.map((sim, idx) => (
                          <button
                            key={sim.code}
                            type="button"
                            onClick={() => setSimIdx(idx)}
                            className={`cursor-pointer rounded-xl border p-3 text-left transition-all ${
                              idx === simIdx
                                ? 'border-[#3B82F6] bg-[#3B82F6]/20 text-white'
                                : 'border-white/10 bg-white/5 text-white/70 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            <div className="font-mono text-[9.5px] text-[#93C5FD]">{sim.code}</div>
                            <div className="mt-0.5 truncate text-[12px] font-semibold">
                              {sim.name}
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="mt-5 flex h-32 items-end gap-2.5 rounded-xl border border-white/10 bg-black/40 p-4">
                        {STUDY_SIMS[simIdx].bars.map((val, i) => (
                          <motion.div
                            key={i}
                            initial={false}
                            animate={{ height: `${val}%` }}
                            transition={{ duration: 0.4, delay: i * 0.03 }}
                            className="flex-1 rounded-t-md bg-gradient-to-t from-[#1D4ED8]/50 to-[#60A5FA]"
                          />
                        ))}
                      </div>

                      <div className="mt-4 flex items-center justify-between font-mono text-[10.5px] text-white/65">
                        <span>17 DHBW Modules · AI Tutor</span>
                        <span>React 19 + TypeScript</span>
                      </div>
                    </div>
                  </div>
                ) : activePhotoMeta ? (
                  <div className="space-y-3">
                    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-black/50 shadow-xl">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={activePhotoMeta.id}
                          src={activePhotoMeta.src}
                          alt={
                            language === 'de' ? activePhotoMeta.titleDe : activePhotoMeta.titleEn
                          }
                          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.03 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          onClick={() => onOpenLightbox(activePhotoMeta, activePhotoGroup)}
                          style={{ objectPosition: activePhotoMeta.objectPosition ?? 'center' }}
                          className="h-full w-full cursor-pointer object-cover"
                        />
                      </AnimatePresence>

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

                      <button
                        type="button"
                        aria-label="Enlarge project photo"
                        onClick={() => onOpenLightbox(activePhotoMeta, activePhotoGroup)}
                        className="absolute right-3.5 top-3.5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-110"
                      >
                        <Maximize2 className="h-4 w-4" />
                      </button>

                      {activeSlide.photos.length > 1 && (
                        <div className="absolute bottom-3.5 left-3.5 flex flex-wrap gap-1.5">
                          {activeSlide.photos.map((p, idx) => (
                            <button
                              key={p.mediaId}
                              type="button"
                              onClick={() => setSubPhotoIdx(idx)}
                              style={
                                idx === subPhotoIdx % activeSlide.photos.length
                                  ? { backgroundColor: 'var(--accent-main)', borderColor: 'var(--accent-main)' }
                                  : undefined
                              }
                              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] font-semibold backdrop-blur-md transition-all ${
                                idx === subPhotoIdx % activeSlide.photos.length
                                  ? 'text-white'
                                  : 'border-white/20 bg-black/60 text-white/80 hover:bg-black/85'
                              }`}
                            >
                              {p.label}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {activeSlide.variant === 'voice-to-map' && (
                      <div className="grid grid-cols-4 gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 p-2 font-mono text-[10px]">
                        {['VOICE REPORT', 'STT ENGINE', 'MISTRAL LLM', 'LIVE MGRS'].map((step, i) => (
                          <div
                            key={step}
                            className="flex items-center justify-between rounded-lg bg-[var(--bg-elevated)] px-2.5 py-1.5 font-medium text-[var(--text-primary)]"
                          >
                            <span className="truncate">{step}</span>
                            {i < 3 && <span className="ml-1 text-[var(--accent-soft)]">→</span>}
                          </div>
                        ))}
                      </div>
                    )}

                    {activeSlide.variant === 'tether' && (
                      <div className="flex items-center justify-between gap-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-ink-bar)] px-3.5 py-2.5 text-white">
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[9.5px] text-white/60">ELEVENLABS:</span>
                          {TETHER_AUDIO.map((preset, idx) => (
                            <button
                              key={preset.label}
                              type="button"
                              onClick={() => setAudioIdx(idx)}
                              className={`cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[9.5px] font-semibold transition-colors ${
                                idx === audioIdx
                                  ? 'bg-[#3B82F6] text-white'
                                  : 'bg-white/10 text-white/75 hover:bg-white/20'
                              }`}
                            >
                              {preset.label}
                            </button>
                          ))}
                        </div>

                        <div className="flex h-6 w-28 items-end gap-1">
                          {TETHER_AUDIO[audioIdx].bars.map((h, i) => (
                            <motion.div
                              key={i}
                              initial={false}
                              animate={{ height: `${h}%` }}
                              transition={{ duration: 0.3, delay: i * 0.015 }}
                              className="flex-1 rounded-sm bg-[#60A5FA]"
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>

              {/* RIGHT (5 cols) */}
              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <span
                    style={{
                      backgroundColor: palette.badgeBg,
                      borderColor: palette.badgeBorder,
                      color: palette.cssVar,
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em]"
                  >
                    <Sparkles className="h-3 w-3" />
                    <span>{activeSlide.tag}</span>
                  </span>

                  <h3 className="mt-4 text-[32px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[40px]">
                    {activeSlide.title}
                  </h3>

                  <div
                    style={{ color: palette.cssVar }}
                    className="mt-2 font-mono text-[12px] font-semibold"
                  >
                    {activeSlide.award}
                  </div>

                  <p className="mt-4 text-[15px] leading-[1.68] text-[var(--text-secondary)]">
                    {activeSlide.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {activeSlide.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-3 py-1 font-mono text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {activeLink?.enabled && (
                  <div className="mt-6">
                    <a
                      id={`showcase-cta-${activeSlide.id}`}
                      href={activeLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[var(--text-primary)] px-5 py-2.5 text-[13px] font-semibold text-[var(--bg-primary)] no-underline transition-transform hover:scale-[1.03]"
                    >
                      <span>{activeSlide.linkLabel ?? sc.openLinkLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Progress Switcher */}
          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-hairline)] pt-4">
            <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
              {slides.map((slide, idx) => {
                const isCurrent = idx === safeSlideIdx;
                const sp = shadePalettes[slide.shade];
                return (
                  <button
                    key={slide.id}
                    id={`showcase-tab-${slide.id}`}
                    type="button"
                    onClick={() => handleSelectSlide(idx)}
                    className="group cursor-pointer text-left"
                  >
                    <div
                      className={`truncate text-[12.5px] font-semibold transition-colors ${
                        isCurrent
                          ? 'text-[var(--text-primary)]'
                          : 'text-[var(--text-muted)] group-hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {slide.title}
                    </div>
                    <div className="mt-2 h-[3px] w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
                      {isCurrent &&
                        (isRunning ? (
                          <motion.div
                            key={`prog-${safeSlideIdx}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: CAROUSEL_MS / 1000, ease: 'linear' }}
                            style={{ transformOrigin: 'left', backgroundColor: sp.cssVar }}
                            className="h-full w-full"
                          />
                        ) : (
                          <div style={{ backgroundColor: sp.cssVar }} className="h-full w-full" />
                        ))}
                    </div>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              id="showcase-play-pause"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? sc.playLabel : sc.pauseLabel}
              className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-main)]"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* FILTERABLE VERIFICATION LEDGER */}
        <div className="mt-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-[19px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
              {sc.ledgerTitle}
            </h3>

            <div role="tablist" aria-label="Filter proof entries" className="flex flex-wrap gap-1.5">
              {sc.filters.map((f) => {
                const isSelected = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    id={`proof-filter-${f.id}`}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(f.id)}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                      isSelected
                        ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] backdrop-blur-md">
            <div className="divide-y divide-[var(--border-hairline)]">
              {filteredRows.map((row) => {
                const isOpen = openRowId === row.id;
                const externalLink = row.linkKey ? siteConfig.links[row.linkKey] : undefined;

                return (
                  <div key={row.id}>
                    <button
                      type="button"
                      id={`proof-row-${row.id}`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenRowId((prev) => (prev === row.id ? null : row.id))}
                      className="group grid w-full cursor-pointer grid-cols-12 items-center gap-x-3 gap-y-1 px-4 py-4 text-left transition-colors hover:bg-[var(--bg-elevated)]/80 sm:px-6"
                    >
                      <div className="col-span-3 font-mono text-[12px] text-[var(--text-muted)] font-tabular md:col-span-1">
                        {row.year}
                      </div>
                      <div className="col-span-7 text-[15px] font-bold text-[var(--text-primary)] md:col-span-3">
                        {row.title}
                      </div>
                      <div className="col-span-2 flex justify-end md:hidden">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </div>
                      <div className="col-span-12 font-mono text-[11px] text-[var(--accent-soft)] md:col-span-2">
                        {row.type}
                      </div>
                      <div className="col-span-12 text-[13.5px] text-[var(--text-secondary)] md:col-span-5">
                        {row.outcome}
                      </div>
                      <div className="hidden justify-end md:col-span-1 md:flex">
                        <span
                          className={`inline-flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? 'border-[var(--accent-main)] bg-[var(--accent-main)] text-white'
                              : 'border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:border-[var(--text-primary)] group-hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                        </span>
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-primary)]/75"
                        >
                          <div className="grid grid-cols-1 gap-5 px-5 py-5 sm:px-6 lg:grid-cols-12">
                            <div className="lg:col-span-7 lg:col-start-2">
                              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--text-muted)]">
                                {sc.summaryLabel}
                              </div>
                              <p className="mt-1.5 text-[14px] leading-[1.68] text-[var(--text-secondary)]">
                                {row.summary}
                              </p>
                              {row.roleNote && (
                                <p className="mt-3 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 font-mono text-[11px] text-[var(--text-primary)]">
                                  {row.roleNote}
                                </p>
                              )}
                            </div>

                            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
                              <div className="flex flex-wrap gap-1.5">
                                {row.stack.map((tag) => (
                                  <span
                                    key={tag}
                                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 font-mono text-[10.5px] text-[var(--text-primary)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>

                              {externalLink?.enabled && (
                                <div>
                                  <a
                                    href={externalLink.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-4 py-2 font-mono text-[11px] font-semibold text-[var(--bg-primary)] no-underline transition-transform hover:scale-[1.03]"
                                  >
                                    <span>{row.linkLabel ?? sc.openLinkLabel}</span>
                                    <ArrowUpRight className="h-3.5 w-3.5" />
                                  </a>
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
