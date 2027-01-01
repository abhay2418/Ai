import { AnimatePresence, motion, useReducedMotion, useScroll } from 'framer-motion';
import { BookOpen, ChevronDown, MapPin, Maximize2, X } from 'lucide-react';
import {
  Fragment,
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { mediaCatalog, type MediaAsset } from '../data/media';
import { shadePalettes } from '../utils/accent';

function renderLinkedParagraph(text: string): ReactNode {
  const targets = [
    {
      token: 'SAF-HOLLAND',
      url: siteConfig.links.safHolland.url,
      enabled: siteConfig.links.safHolland.enabled,
    },
    {
      token: 'DHBW Study Hub',
      url: siteConfig.links.studyHub.url,
      enabled: siteConfig.links.studyHub.enabled,
    },
  ].filter((t) => t.enabled);

  let segments: (string | ReactNode)[] = [text];
  for (const target of targets) {
    let done = false;
    const next: (string | ReactNode)[] = [];
    for (const seg of segments) {
      if (typeof seg !== 'string' || done) {
        next.push(seg);
        continue;
      }
      const idx = seg.indexOf(target.token);
      if (idx === -1) {
        next.push(seg);
        continue;
      }
      done = true;
      if (idx > 0) next.push(seg.slice(0, idx));
      next.push(
        <a
          key={target.token}
          href={target.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[var(--accent-soft)] underline decoration-[var(--accent-soft)]/40 underline-offset-4 hover:decoration-[var(--accent-soft)]"
        >
          {target.token}
        </a>
      );
      if (idx + target.token.length < seg.length) next.push(seg.slice(idx + target.token.length));
    }
    segments = next;
  }
  return segments.map((part, i) => <Fragment key={i}>{part}</Fragment>);
}

export interface StorylineStageHandle {
  jumpToChapter: (chapterIndex: number) => void;
}

interface StorylineStageProps {
  onOpenLightbox: (asset: MediaAsset, group?: MediaAsset[]) => void;
}

interface FlatScene {
  sceneIndex: number;
  chapterIndex: number;
  photoIndex: number;
}

export const StorylineStage = forwardRef<StorylineStageHandle, StorylineStageProps>(
  function StorylineStage({ onOpenLightbox }, ref) {
    const { language, content } = useLanguage();
    const prefersReducedMotion = useReducedMotion() ?? false;
    const chapters = content.storyline.chapters;

    // Flatten every photo across all 4 chapters into sequential scroll scenes (14 steps total)
    const { scenes, chapterStartScene } = useMemo(() => {
      const flat: FlatScene[] = [];
      const starts: number[] = [];
      chapters.forEach((ch, cIdx) => {
        starts.push(flat.length);
        ch.photos.forEach((_, pIdx) => {
          flat.push({ sceneIndex: flat.length, chapterIndex: cIdx, photoIndex: pIdx });
        });
      });
      return { scenes: flat, chapterStartScene: starts };
    }, [chapters]);

    const trackRef = useRef<HTMLDivElement | null>(null);
    const [activeSceneIdx, setActiveSceneIdx] = useState(0);
    const [noteModalOpen, setNoteModalOpen] = useState(false);

    const { scrollYProgress } = useScroll({
      target: trackRef,
      offset: ['start start', 'end end'],
    });

    // Scrolling advances photo-by-photo within each chapter, then transitions cleanly to the next chapter
    useEffect(() => {
      const unsubscribe = scrollYProgress.on('change', (latest) => {
        if (typeof window !== 'undefined' && window.innerWidth < 1024) return;
        const idx = Math.min(scenes.length - 1, Math.max(0, Math.floor(latest * scenes.length)));
        setActiveSceneIdx(idx);
      });
      return () => unsubscribe();
    }, [scrollYProgress, scenes.length]);

    // Close modal on Escape
    useEffect(() => {
      if (!noteModalOpen) return;
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') setNoteModalOpen(false);
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [noteModalOpen]);

    const jumpToScene = (targetSceneIdx: number) => {
      const clamped = Math.max(0, Math.min(scenes.length - 1, targetSceneIdx));
      setActiveSceneIdx(clamped);
      setNoteModalOpen(false);

      if (typeof window !== 'undefined' && window.innerWidth >= 1024 && trackRef.current) {
        const rect = trackRef.current.getBoundingClientRect();
        const trackTop = window.scrollY + rect.top;
        const scrollable = Math.max(1, rect.height - window.innerHeight);
        const targetProgress = (clamped + 0.35) / scenes.length;
        window.scrollTo({
          top: trackTop + scrollable * targetProgress,
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
        });
      } else if (trackRef.current) {
        trackRef.current.scrollIntoView({
          behavior: prefersReducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    };

    const jumpToChapter = (chapterIndex: number) => {
      const startIdx = chapterStartScene[chapterIndex] ?? 0;
      jumpToScene(startIdx);
    };

    useImperativeHandle(ref, () => ({ jumpToChapter }));

    const currentScene = scenes[activeSceneIdx] ?? scenes[0];
    const chapter = chapters[currentScene.chapterIndex] ?? chapters[0];
    const photoIdx = currentScene.photoIndex;
    const palette = shadePalettes[chapter.shade];
    const chapterMediaAssets = chapter.photos.map((p) => mediaCatalog[p.mediaId]);
    const activePhotoEntry = chapter.photos[photoIdx] ?? chapter.photos[0];
    const activeMedia: MediaAsset = mediaCatalog[activePhotoEntry.mediaId];

    return (
      <section
        id="route"
        ref={trackRef}
        aria-labelledby="storyline-heading"
        className="relative scroll-mt-14 border-t border-[var(--border-hairline)] lg:h-[580vh]"
      >
        {/* Sticky Viewport — Carefully Budgeted So NOTHING Clips on Laptop Screens */}
        <div className="relative overflow-hidden py-10 lg:sticky lg:top-14 lg:flex lg:h-[calc(100vh-3.5rem)] lg:items-center lg:py-4">
          <motion.div
            aria-hidden="true"
            key={`glow-${chapter.shade}`}
            initial={{ opacity: 0.2 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            style={{ background: palette.glow }}
            className="pointer-events-none absolute inset-0 blur-3xl"
          />

          <div className="container-stage relative z-10 w-full">
            {/* Compact Top Row: Title + Single-Row Chapter Pills */}
            <div className="mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span
                  style={{ color: palette.cssVar }}
                  className="font-mono text-[10.5px] font-semibold tracking-[0.14em]"
                >
                  {content.storyline.eyebrow}
                </span>
                <h2
                  id="storyline-heading"
                  className="text-[24px] font-extrabold leading-tight tracking-[-0.025em] text-[var(--text-primary)] sm:text-[30px]"
                >
                  {content.storyline.title}
                </h2>
              </div>

              {/* Single-Row Chapter Stepper */}
              <div
                role="tablist"
                aria-label="Storyline chapters"
                className="flex shrink-0 flex-nowrap items-center gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 backdrop-blur-md"
              >
                {chapters.map((ch, idx) => {
                  const isSelected = idx === currentScene.chapterIndex;
                  const cp = shadePalettes[ch.shade];
                  return (
                    <button
                      key={ch.id}
                      id={`story-tab-${ch.id}`}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => jumpToChapter(idx)}
                      style={
                        isSelected
                          ? {
                              backgroundColor: cp.badgeBg,
                              borderColor: cp.badgeBorder,
                              color: 'var(--text-primary)',
                            }
                          : undefined
                      }
                      className={`flex cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[11.5px] font-semibold transition-all ${
                        isSelected
                          ? 'shadow-sm'
                          : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <span
                        style={{
                          backgroundColor: isSelected ? cp.cssVar : 'var(--border-strong)',
                        }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                      <span className="font-mono text-[10px]">{ch.stopNumber}</span>
                      <span className="hidden sm:inline">{ch.shortCode}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Balanced 2-Column Stage */}
            <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
              {/* LEFT (5 cols): Compact Chapter Briefing + Always-Visible Field Note Button */}
              <div className="studio-card flex flex-col justify-between rounded-3xl p-5 sm:p-6 lg:col-span-5">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={chapter.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        style={{
                          backgroundColor: palette.badgeBg,
                          borderColor: palette.badgeBorder,
                          color: palette.cssVar,
                        }}
                        className="inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-[0.1em]"
                      >
                        {chapter.badge}
                      </span>
                      <span className="font-mono text-[10px] text-[var(--text-muted)] font-tabular">
                        {chapter.timeframe}
                      </span>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      <MapPin style={{ color: palette.cssVar }} className="h-3.5 w-3.5 shrink-0" />
                      <span>{chapter.locationLabel}</span>
                      <span className="text-[var(--text-muted)]">·</span>
                      <span className="text-[var(--text-muted)]">{chapter.routeCode}</span>
                    </div>

                    <h3 className="mt-2.5 text-[24px] font-extrabold leading-[1.08] tracking-[-0.025em] text-[var(--text-primary)] sm:text-[30px]">
                      {chapter.heading}
                    </h3>

                    <p className="mt-2.5 text-[14px] leading-[1.58] text-[var(--text-secondary)]">
                      {chapter.takeaway}
                    </p>

                    {/* Compact KPI Pair */}
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      {chapter.signals.map((sig) => (
                        <div
                          key={sig.label}
                          className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-3.5 py-2.5"
                        >
                          <div
                            style={{ color: palette.cssVar }}
                            className="text-[21px] font-extrabold leading-none font-tabular"
                          >
                            {sig.metric}
                          </div>
                          <div className="mt-1 font-mono text-[9.5px] text-[var(--text-muted)]">
                            {sig.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Compact Prep Tracks or Funnel Bars */}
                    {chapter.prepTracks && (
                      <div className="mt-3.5 space-y-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 p-3">
                        {chapter.prepTracks.map((tr) => (
                          <div key={tr.label}>
                            <div className="mb-1 flex justify-between font-mono text-[9.5px]">
                              <span className="text-[var(--text-primary)]">{tr.label}</span>
                              <span style={{ color: tr.accent ? palette.cssVar : 'var(--text-muted)' }}>
                                {tr.status}
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
                              <div
                                style={{
                                  width: `${tr.percent}%`,
                                  backgroundColor: tr.accent ? palette.cssVar : 'var(--text-primary)',
                                }}
                                className="h-full rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {chapter.funnelSteps && (
                      <div className="mt-3.5 space-y-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 p-3">
                        {chapter.funnelSteps.map((step) => (
                          <div key={step.label}>
                            <div className="mb-0.5 flex items-baseline justify-between gap-2 text-[10.5px]">
                              <span className="font-mono font-bold text-[var(--text-primary)] font-tabular">
                                {step.count}{' '}
                                <span className="font-sans font-normal text-[var(--text-secondary)]">
                                  {step.label}
                                </span>
                              </span>
                            </div>
                            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--border-hairline)]">
                              <div
                                style={{
                                  width: `${step.percent}%`,
                                  backgroundColor: step.highlight
                                    ? palette.cssVar
                                    : 'var(--text-secondary)',
                                }}
                                className="h-full rounded-full"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Always-Visible Read Full Field Note Trigger (Opens Crisp Modal Sheet) */}
                <div className="mt-4 border-t border-[var(--border-hairline)] pt-3.5">
                  <button
                    type="button"
                    id={`story-note-toggle-${chapter.id}`}
                    onClick={() => setNoteModalOpen(true)}
                    className="flex w-full cursor-pointer items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-primary)]/75 px-4 py-2.5 text-[12.5px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-main)]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BookOpen style={{ color: palette.cssVar }} className="h-3.5 w-3.5" />
                      <span>{content.storyline.openNoteLabel}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)] font-tabular">
                      {photoIdx + 1}/{chapter.photos.length}
                    </span>
                  </button>
                </div>
              </div>

              {/* RIGHT (7 cols): Full-Bleed Per-Photo Scroll Stage + Clickable Filmstrip */}
              <div className="studio-card flex flex-col justify-between overflow-hidden rounded-3xl p-3.5 sm:p-4 lg:col-span-7">
                {/* Main Full-Bleed Photo Frame (Zero gaps, zero clipping on laptops) */}
                <div className="group relative h-[260px] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#080B12] sm:h-[340px] lg:h-[clamp(290px,49vh,430px)]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={activeMedia.id}
                      src={activeMedia.src}
                      alt={language === 'de' ? activeMedia.titleDe : activeMedia.titleEn}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      onClick={() => onOpenLightbox(activeMedia, chapterMediaAssets)}
                      style={{ objectPosition: activeMedia.objectPosition ?? 'center' }}
                      className="h-full w-full cursor-pointer object-cover"
                    />
                  </AnimatePresence>

                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/25" />

                  {/* Frame Counter Pill */}
                  <div className="absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-md font-tabular">
                    {photoIdx + 1} / {chapter.photos.length} · {activePhotoEntry.tag.toUpperCase()}
                  </div>

                  {/* Lightbox Enlarge Trigger */}
                  <button
                    type="button"
                    aria-label={content.storyline.enlargeLabel}
                    onClick={() => onOpenLightbox(activeMedia, chapterMediaAssets)}
                    className="absolute right-3.5 top-3.5 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-110 hover:bg-white/20"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>

                  {/* Per-Photo Dynamic Caption Swapping on Every Scroll Tick */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-white">
                    <div className="font-mono text-[10px] text-white/75">
                      {activeMedia.location} · {activeMedia.date}
                    </div>
                    <div className="mt-0.5 text-[14.5px] font-semibold leading-snug text-white">
                      {activePhotoEntry.stepNote}
                    </div>
                  </div>
                </div>

                {/* Sleek Clickable Thumbnail Filmstrip */}
                <div
                  className={`mt-3 grid gap-2 ${
                    chapter.photos.length === 4 ? 'grid-cols-4' : 'grid-cols-3'
                  }`}
                >
                  {chapter.photos.map((photo, idx) => {
                    const thumb: MediaAsset = mediaCatalog[photo.mediaId];
                    const isSelected = idx === photoIdx;
                    const targetFlatIdx = (chapterStartScene[currentScene.chapterIndex] ?? 0) + idx;

                    return (
                      <button
                        key={photo.mediaId}
                        type="button"
                        onClick={() => jumpToScene(targetFlatIdx)}
                        style={isSelected ? { borderColor: palette.cssVar } : undefined}
                        className={`group relative cursor-pointer overflow-hidden rounded-xl border-2 text-left transition-all ${
                          isSelected
                            ? 'opacity-100 shadow-md'
                            : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <div className="h-12 w-full overflow-hidden bg-black/30 sm:h-14">
                          <img
                            src={thumb.src}
                            alt={photo.tag}
                            loading="lazy"
                            style={{ objectPosition: thumb.objectPosition ?? 'center' }}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </div>
                        <div className="truncate bg-[var(--bg-elevated)] px-2 py-1 font-mono text-[9.5px] font-medium text-[var(--text-primary)]">
                          {photo.tag}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Subtle Global Scene Progress Bar (1..14) */}
            <div className="mt-3.5 hidden items-center justify-between gap-4 lg:flex">
              <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] text-[var(--text-muted)]">
                <ChevronDown style={{ color: palette.cssVar }} className="h-3.5 w-3.5" />
                <span>{content.storyline.scrollHint}</span>
              </div>

              <div className="flex items-center gap-1">
                {scenes.map((sc) => (
                  <button
                    key={sc.sceneIndex}
                    type="button"
                    aria-label={`Jump to scene ${sc.sceneIndex + 1}`}
                    onClick={() => jumpToScene(sc.sceneIndex)}
                    style={{
                      backgroundColor:
                        sc.sceneIndex === activeSceneIdx
                          ? palette.cssVar
                          : sc.sceneIndex < activeSceneIdx
                            ? 'var(--text-secondary)'
                            : 'var(--border-strong)',
                      width: sc.sceneIndex === activeSceneIdx ? '22px' : '6px',
                    }}
                    className="h-1.5 cursor-pointer rounded-full transition-all duration-300"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Floating Modal Sheet for Full Field Note — Guaranteed Never Cut Off */}
        <AnimatePresence>
          {noteModalOpen && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={chapter.heading}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNoteModalOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-lg"
            >
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.95, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 10 }}
                transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                onClick={(e) => e.stopPropagation()}
                className="studio-card relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
                  <div>
                    <span
                      style={{ color: palette.cssVar }}
                      className="font-mono text-[10.5px] font-semibold tracking-[0.12em]"
                    >
                      {chapter.badge} · {chapter.timeframe}
                    </span>
                    <h3 className="mt-1 text-[26px] font-extrabold leading-tight text-[var(--text-primary)]">
                      {chapter.heading}
                    </h3>
                  </div>

                  <button
                    type="button"
                    id="story-note-modal-close"
                    onClick={() => setNoteModalOpen(false)}
                    aria-label={content.storyline.closeNoteLabel}
                    className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--accent-main)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-5 space-y-4 text-[15px] leading-[1.72] text-[var(--text-secondary)]">
                  {chapter.paragraphs.map((p, i) => (
                    <p key={i}>{renderLinkedParagraph(p)}</p>
                  ))}
                </div>

                <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-5">
                  {chapter.marginNotes.map((note) => (
                    <div
                      key={note.label}
                      style={{ borderColor: palette.cssVar }}
                      className="border-l-2 pl-4 font-mono text-[12px] leading-relaxed text-[var(--text-secondary)]"
                    >
                      <strong className="text-[var(--text-primary)]">{note.label}:</strong>{' '}
                      {note.text}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    );
  }
);
