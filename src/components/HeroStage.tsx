import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Maximize2, Pause, Play, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { mediaCatalog, type MediaAsset } from '../data/media';
import { shadePalettes } from '../utils/accent';

interface HeroStageProps {
  onJumpToChapter: (chapterIdx: number) => void;
  onOpenLightbox: (asset: MediaAsset) => void;
}

const AUTO_CYCLE_MS = 5200;

export function HeroStage({ onJumpToChapter, onOpenLightbox }: HeroStageProps) {
  const { language, content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const hero = content.hero;
  const cards = hero.deckCards;

  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIdx = activeIdx % cards.length;
  const activeCard = cards[safeIdx];
  const activeMedia: MediaAsset = mediaCatalog[activeCard.mediaId];
  const palette = shadePalettes[activeCard.shade];

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % cards.length);
    }, AUTO_CYCLE_MS);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, paused, cards.length]);

  const nextCard = () => setActiveIdx((prev) => (prev + 1) % cards.length);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const cvLink = siteConfig.links.cv;

  return (
    <section
      aria-label="Introduction and Interactive Story Deck"
      className="studio-atmosphere relative overflow-hidden pb-14 pt-7 sm:pb-18 sm:pt-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle Duotone Tonal Glow */}
      <motion.div
        aria-hidden="true"
        key={activeCard.shade}
        initial={{ opacity: 0.45 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        style={{ background: palette.glow }}
        className="pointer-events-none absolute -right-24 top-0 h-[540px] w-[700px] blur-3xl"
      />

      {/* Minimal Architectural Rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 620"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="840" cy="300" r="235" fill="none" stroke="var(--border-hairline)" strokeWidth="1" />
        <circle
          cx="840"
          cy="300"
          r="335"
          fill="none"
          stroke="var(--border-hairline)"
          strokeWidth="1"
          strokeDasharray="6 10"
        />
      </svg>

      {/* Bold Architectural Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-5 hidden select-none justify-center overflow-hidden lg:flex"
      >
        <span className="whitespace-nowrap text-[138px] font-extrabold leading-none tracking-[-0.04em] text-[var(--hero-watermark)]">
          ABHAY RAJAK
        </span>
      </div>

      <div className="container-stage relative z-10">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-10">
          {/* LEFT COLUMN (7 cols) */}
          <div className="lg:col-span-7">
            {/* Compact Circular LinkedIn Identity Avatar + Status Pill */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42 }}
              className="inline-flex items-center gap-3 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] py-1.5 pl-1.5 pr-4 backdrop-blur-md"
            >
              <img
                src={mediaCatalog.abhayAvatar.src}
                alt={siteConfig.name}
                className="h-9 w-9 rounded-full border border-[var(--accent-main)]/60 object-cover"
              />
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-soft)] animate-live-pulse" />
                <span className="font-mono text-[11px] font-semibold tracking-[0.03em] text-[var(--text-primary)]">
                  {hero.statusPill}
                </span>
              </div>
            </motion.div>

            {/* Bold Executive Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="mt-5 text-[42px] font-extrabold leading-[1.03] tracking-[-0.035em] text-[var(--text-primary)] sm:text-[58px] lg:text-[64px]"
            >
              {hero.headlineStart}
              <span className="font-editorial text-luminous font-normal italic">
                {hero.headlineAccent}
              </span>
              {hero.headlineEnd}
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.1 }}
              className="mt-4 max-w-[54ch] text-[15.5px] leading-[1.62] text-[var(--text-secondary)] sm:text-[16.5px]"
            >
              {hero.intro}
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="mt-6 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                id="hero-cta-story"
                onClick={() => scrollToSection('route')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--text-primary)] px-6 py-3 text-[13.5px] font-semibold text-[var(--bg-primary)] shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowDown className="h-4 w-4" />
              </button>

              {cvLink.enabled && (
                <a
                  id="hero-cta-cv"
                  href={cvLink.url}
                  target="_blank"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-[13.5px] font-semibold text-[var(--text-primary)] no-underline backdrop-blur-md transition-all hover:scale-[1.02] hover:border-[var(--accent-main)]"
                >
                  <span>{hero.secondaryCta}</span>
                  <ArrowUpRight className="h-4 w-4 text-[var(--accent-soft)]" />
                </a>
              )}
            </motion.div>

            {/* Bold Monotone-Duotone KPI Strip (4 Shades of Cobalt-Steel) */}
            <div className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {hero.kpis.map((kpi) => {
                const kp = shadePalettes[kpi.shade];
                const linkObj = kpi.linkKey ? siteConfig.links[kpi.linkKey] : undefined;
                const inner = (
                  <div className="studio-card group relative overflow-hidden rounded-2xl p-3.5 transition-transform hover:-translate-y-0.5">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: kp.cssVar }}
                      className="absolute inset-x-0 top-0 h-[2px] opacity-85"
                    />
                    <div
                      style={{ color: kp.cssVar }}
                      className="text-[22px] font-extrabold leading-none tracking-[-0.02em] font-tabular"
                    >
                      {kpi.value}
                    </div>
                    <div className="mt-1.5 flex items-center gap-1 font-mono text-[10px] font-medium text-[var(--text-secondary)]">
                      <span className="truncate">{kpi.label}</span>
                      {linkObj?.enabled && <ArrowUpRight className="h-3 w-3 shrink-0 opacity-70" />}
                    </div>
                  </div>
                );

                return linkObj?.enabled ? (
                  <a
                    key={kpi.label}
                    href={linkObj.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline"
                  >
                    {inner}
                  </a>
                ) : (
                  <div key={kpi.label}>{inner}</div>
                );
              })}
            </div>

            {/* Synchronized Departure Strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-ink-bar)] px-4 py-2.5 text-[var(--flap-tile-text)]">
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: palette.cssVar }}
                  className="inline-flex h-6 min-w-6 items-center justify-center rounded px-1.5 font-mono text-[10.5px] font-bold text-[#06080C]"
                >
                  {activeCard.stopCode}
                </span>
                <div className="flex items-center gap-2 font-mono text-[11.5px] tracking-[0.06em]">
                  <span className="font-semibold text-white">{activeCard.station}</span>
                  <span className="text-white/30">·</span>
                  <span style={{ color: palette.cssVar }} className="font-semibold">
                    {activeCard.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  id="hero-deck-pause"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? 'Play deck' : 'Pause deck'}
                  className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/75 transition-colors hover:bg-white/15 hover:text-white"
                >
                  {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
                </button>
                <button
                  type="button"
                  id="hero-deck-next"
                  onClick={nextCard}
                  className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 font-mono text-[10px] font-semibold tracking-[0.06em] text-white transition-colors hover:bg-white/20"
                >
                  <span>{hero.nextCardLabel}</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): 4 Full-Bleed Career Proof Cards */}
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-[430px]">
              <div className="relative aspect-[4/4.6] w-full">
                {[2, 1].map((offset) => {
                  const stackIdx = (safeIdx + offset) % cards.length;
                  const stackCard = cards[stackIdx];
                  const stackMedia: MediaAsset = mediaCatalog[stackCard.mediaId];
                  const rotate = offset === 1 ? 4 : -3.5;
                  const translateX = offset === 1 ? 15 : -13;
                  const translateY = offset === 1 ? 9 : 16;
                  const scale = offset === 1 ? 0.94 : 0.89;

                  return (
                    <button
                      key={stackCard.id}
                      type="button"
                      aria-label={`Preview ${stackCard.badge}`}
                      onClick={() => setActiveIdx(stackIdx)}
                      style={{
                        transform: `translate(${translateX}px, ${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                        zIndex: 10 - offset,
                      }}
                      className="absolute inset-0 cursor-pointer overflow-hidden rounded-3xl border border-white/15 bg-[#0D1119] opacity-50 shadow-2xl transition-all duration-300 hover:opacity-80"
                    >
                      <img
                        src={stackMedia.src}
                        alt=""
                        style={{ objectPosition: stackMedia.objectPosition ?? 'center' }}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/40" />
                    </button>
                  );
                })}

                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeCard.id}
                    drag={prefersReducedMotion ? false : 'x'}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.45}
                    onDragEnd={(_, info) => {
                      if (Math.abs(info.offset.x) > 55) nextCard();
                    }}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.92, rotate: -3, y: 14 }
                    }
                    animate={{ opacity: 1, scale: 1, rotate: 0, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: 110, rotate: 7, scale: 0.92 }
                    }
                    transition={{ type: 'spring', stiffness: 290, damping: 26 }}
                    style={{ borderColor: palette.badgeBorder, zIndex: 20 }}
                    className="group absolute inset-0 cursor-grab overflow-hidden rounded-3xl border-2 bg-[#0A0D14] shadow-2xl active:cursor-grabbing"
                  >
                    {/* Always full-bleed object-cover — ZERO dark gaps */}
                    <img
                      src={activeMedia.src}
                      alt={language === 'de' ? activeMedia.titleDe : activeMedia.titleEn}
                      onClick={nextCard}
                      style={{ objectPosition: activeMedia.objectPosition ?? 'center' }}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />

                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-black/35" />

                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: 'rgba(10, 13, 20, 0.82)',
                          borderColor: palette.badgeBorder,
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.08em] text-white backdrop-blur-md"
                      >
                        <span
                          style={{ backgroundColor: palette.cssVar }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        <span>{activeCard.badge}</span>
                      </span>

                      <button
                        type="button"
                        aria-label="Enlarge photo"
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenLightbox(activeMedia);
                        }}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-110 hover:bg-white/20"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-white/75">
                        <span>
                          {activeMedia.location} · {activeMedia.date}
                        </span>
                        <span className="font-tabular">
                          {safeIdx + 1}/{cards.length}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] font-semibold leading-snug text-white">
                        {activeCard.caption}
                      </p>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onJumpToChapter(activeCard.chapterIndex);
                          }}
                          style={{ color: palette.cssVar }}
                          className="inline-flex cursor-pointer items-center gap-1 font-mono text-[11px] font-semibold tracking-[0.04em] hover:underline"
                        >
                          <span>
                            {hero.openChapterLabel} 0{activeCard.chapterIndex + 1}
                          </span>
                          <ArrowRight className="h-3 w-3" />
                        </button>

                        <span className="inline-flex items-center gap-1 font-mono text-[9.5px] text-white/65">
                          <Sparkles className="h-3 w-3" />
                          <span>{hero.deckHint}</span>
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Card Indicator Dots */}
              <div className="mt-5 flex items-center justify-center gap-2">
                {cards.map((c, idx) => {
                  const isCurrent = idx === safeIdx;
                  const cp = shadePalettes[c.shade];
                  return (
                    <button
                      key={c.id}
                      id={`hero-card-dot-${idx}`}
                      type="button"
                      aria-label={`Show ${c.badge}`}
                      onClick={() => setActiveIdx(idx)}
                      style={{
                        backgroundColor: isCurrent ? cp.cssVar : 'var(--border-strong)',
                        width: isCurrent ? '28px' : '8px',
                      }}
                      className="h-2 cursor-pointer rounded-full transition-all duration-300"
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
