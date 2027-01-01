import { useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Maximize2, Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { mediaCatalog, type MediaAsset } from '../data/media';

const TOTAL_SECONDS = 15;
const FPS = 24;

function formatTimecode(ratio: number): string {
  const clamped = Math.max(0, Math.min(1, ratio));
  const totalFrames = Math.round(clamped * TOTAL_SECONDS * FPS);
  const seconds = Math.floor(totalFrames / FPS);
  const frames = totalFrames % FPS;
  return `01:00:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

function binomial(n: number, k: number, p: number): number {
  let comb = 1;
  for (let i = 1; i <= k; i++) {
    comb = (comb * (n - i + 1)) / i;
  }
  return comb * Math.pow(p, k) * Math.pow(1 - p, n - k);
}

interface CreativeLabProps {
  onOpenLightbox: (asset: MediaAsset, group?: MediaAsset[]) => void;
}

export function CreativeLab({ onOpenLightbox }: CreativeLabProps) {
  const { language, content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const lab = content.lab;
  const youtubeLink = siteConfig.links.youtube;

  /* --- MatheFox defaults to showing the real YouTube Studio views analytics image --- */
  const [mathTab, setMathTab] = useState<'analytics' | 'graph'>('analytics');
  const [mathMode, setMathMode] = useState<'analysis' | 'vektoren' | 'stochastik'>('analysis');
  const [mathParam, setMathParam] = useState(54);

  /* --- DaVinci Resolve Live Grading Deck (Abhay's real DaVinci Studio 19 frame) --- */
  const [playheadRatio, setPlayheadRatio] = useState(0.38);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gradeMode, setGradeMode] = useState<'log' | 'rec709' | 'cinema'>('cinema');
  const rafRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastFrameRef.current = null;
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current !== null) {
        const dt = (now - lastFrameRef.current) / 1000;
        setPlayheadRatio((prev) => {
          const next = prev + dt / TOTAL_SECONDS;
          return next >= 0.98 ? 0.02 : next;
        });
      }
      lastFrameRef.current = now;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying, prefersReducedMotion]);

  const handleScrub = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    setPlayheadRatio(Math.max(0.02, Math.min(0.98, ratio)));
  };

  /* --- Math Plotter Coordinates --- */
  const activeMathSpec =
    lab.matheFox.modes.find((m) => m.id === mathMode) ?? lab.matheFox.modes[0];
  const probeX = -2.6 + (mathParam / 100) * 5.2;
  const probeY = 0.25 * Math.pow(probeX, 3) - 1.5 * probeX;
  const probeSlope = 0.75 * Math.pow(probeX, 2) - 1.5;
  const mapX = (x: number) => 160 + x * 44;
  const mapY = (y: number) => 66 - y * 16;

  const cubicPoints = Array.from({ length: 49 }, (_, i) => {
    const x = -3 + (i / 48) * 6;
    const y = 0.25 * Math.pow(x, 3) - 1.5 * x;
    return `${mapX(x).toFixed(1)},${mapY(y).toFixed(1)}`;
  }).join(' ');

  const angleDeg = Math.round(15 + (mathParam / 100) * 135);
  const angleRad = (angleDeg * Math.PI) / 180;
  const v2x = 160 + Math.cos(-angleRad) * 66;
  const v2y = 86 + Math.sin(-angleRad) * 66;

  const probP = Number((0.15 + (mathParam / 100) * 0.7).toFixed(2));
  const distBars = Array.from({ length: 9 }, (_, k) => binomial(8, k, probP));

  /* --- DaVinci Resolve Active Clip & LUT --- */
  const activeClip =
    lab.editing.clips.find((c) => playheadRatio >= c.start && playheadRatio <= c.end) ??
    lab.editing.clips[0];
  const davinciAsset: MediaAsset = mediaCatalog.davinciStudio;
  const analyticsAsset: MediaAsset = mediaCatalog.mathefoxAnalytics;
  const lutClass =
    gradeMode === 'log' ? 'lut-log' : gradeMode === 'rec709' ? 'lut-rec709' : 'lut-cinema';

  return (
    <section
      id="craft"
      aria-labelledby="lab-heading"
      className="scroll-mt-14 border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="container-stage">
        <div className="flex flex-col justify-between gap-4 pb-10 lg:flex-row lg:items-end">
          <div>
            <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-soft)]">
              {lab.eyebrow}
            </span>
            <h2
              id="lab-heading"
              className="mt-2 text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[46px]"
            >
              {lab.title}
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-[var(--text-secondary)]">
            {lab.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* ==============================================================
              LAB CARD A: MATHEFOX (@mathefoxx) — REAL VIEWS ANALYTICS DEFAULT
             ============================================================== */}
          <article className="studio-card flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--accent-main)]/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--accent-soft)]">
                  {lab.matheFox.tag}
                </span>

                <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/75 p-0.5">
                  <button
                    type="button"
                    id="math-tab-analytics"
                    onClick={() => setMathTab('analytics')}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      mathTab === 'analytics'
                        ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lab.matheFox.tabAnalytics}
                  </button>
                  <button
                    type="button"
                    id="math-tab-graph"
                    onClick={() => setMathTab('graph')}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                      mathTab === 'graph'
                        ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {lab.matheFox.tabGraph}
                  </button>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[28px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
                  {lab.matheFox.title}
                </h3>
                <span className="font-mono text-[11.5px] font-semibold text-[var(--accent-soft)] font-tabular">
                  {lab.matheFox.analyticsMetric}
                </span>
              </div>

              <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                {lab.matheFox.caption}
              </p>

              {mathTab === 'analytics' ? (
                /* Real YouTube Studio Channel Views Analytics Visual */
                <div className="group relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0A0D14]">
                  <img
                    src={analyticsAsset.src}
                    alt={language === 'de' ? analyticsAsset.titleDe : analyticsAsset.titleEn}
                    onClick={() => onOpenLightbox(analyticsAsset, [analyticsAsset])}
                    style={{ objectPosition: analyticsAsset.objectPosition ?? 'center' }}
                    className="h-full w-full cursor-pointer object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                  <button
                    type="button"
                    aria-label="Enlarge YouTube analytics"
                    onClick={() => onOpenLightbox(analyticsAsset, [analyticsAsset])}
                    className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-transform hover:scale-110"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                  </button>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-white">
                    <span className="font-mono text-[10px] text-[#93C5FD]">
                      YOUTUBE STUDIO · KANALANALYSEN
                    </span>
                    <div className="text-[13.5px] font-semibold">
                      {language === 'de' ? analyticsAsset.titleDe : analyticsAsset.titleEn}
                    </div>
                  </div>
                </div>
              ) : (
                /* Optional Interactive Abitur Math Plotter */
                <div className="mt-4">
                  <div className="grid grid-cols-3 gap-1.5">
                    {lab.matheFox.modes.map((m) => (
                      <button
                        key={m.id}
                        id={`math-mode-${m.id}`}
                        type="button"
                        onClick={() => setMathMode(m.id)}
                        className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-[12px] font-semibold transition-all ${
                          m.id === mathMode
                            ? 'border-[var(--accent-main)] bg-[var(--accent-main)]/15 text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <span className="mr-1 font-mono text-[10px] text-[var(--accent-soft)]">
                          {m.num}
                        </span>
                        <span>{m.label}</span>
                      </button>
                    ))}
                  </div>

                  <div className="precision-grid mt-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/85 p-4">
                    <div className="mb-2 flex items-center justify-between font-mono text-[10.5px]">
                      <span className="font-semibold text-[var(--accent-soft)]">
                        {activeMathSpec.formula}
                      </span>
                      <span className="text-[var(--text-muted)] font-tabular">
                        {mathMode === 'analysis'
                          ? `x = ${probeX.toFixed(1)} · f'(x) = ${probeSlope.toFixed(1)}`
                          : mathMode === 'vektoren'
                            ? `θ = ${angleDeg}° · cos = ${Math.cos(angleRad).toFixed(2)}`
                            : `p = ${probP.toFixed(2)} · E[X] = ${(8 * probP).toFixed(1)}`}
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 320 132"
                      className="h-[132px] w-full overflow-visible"
                      role="img"
                      aria-label={`Interactive Abitur math graph for ${activeMathSpec.label}`}
                    >
                      {mathMode === 'analysis' && (
                        <>
                          <line x1="12" y1="66" x2="308" y2="66" stroke="var(--border-strong)" strokeWidth="1" />
                          <line x1="160" y1="8" x2="160" y2="124" stroke="var(--border-strong)" strokeWidth="1" />
                          <polyline
                            points={cubicPoints}
                            fill="none"
                            stroke="var(--tone-3)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                          <line
                            x1={mapX(probeX - 0.8)}
                            y1={mapY(probeY - probeSlope * 0.8)}
                            x2={mapX(probeX + 0.8)}
                            y2={mapY(probeY + probeSlope * 0.8)}
                            stroke="var(--tone-1)"
                            strokeWidth="1.75"
                            strokeDasharray="4 3"
                          />
                          <circle cx={mapX(probeX)} cy={mapY(probeY)} r="6" fill="var(--tone-1)" />
                        </>
                      )}

                      {mathMode === 'vektoren' && (
                        <>
                          <line x1="36" y1="86" x2="284" y2="86" stroke="var(--border-strong)" strokeWidth="1" />
                          <line x1="160" y1="12" x2="160" y2="116" stroke="var(--border-strong)" strokeWidth="1" />
                          <line x1="160" y1="86" x2="236" y2="86" stroke="var(--tone-3)" strokeWidth="2.5" />
                          <circle cx="236" cy="86" r="4" fill="var(--tone-3)" />
                          <line x1="160" y1="86" x2={v2x} y2={v2y} stroke="var(--tone-1)" strokeWidth="2.5" />
                          <circle cx={v2x} cy={v2y} r="4.5" fill="var(--tone-1)" />
                        </>
                      )}

                      {mathMode === 'stochastik' && (
                        <>
                          <line x1="20" y1="110" x2="300" y2="110" stroke="var(--border-strong)" strokeWidth="1" />
                          {distBars.map((prob, k) => {
                            const barH = Math.max(4, prob * 265);
                            const barX = 28 + k * 30;
                            const isMode = prob === Math.max(...distBars);
                            return (
                              <g key={k}>
                                <rect
                                  x={barX}
                                  y={110 - barH}
                                  width="20"
                                  height={barH}
                                  rx="4"
                                  fill={isMode ? 'var(--tone-1)' : 'var(--tone-3)'}
                                  opacity={isMode ? 1 : 0.72}
                                />
                                <text
                                  x={barX + 10}
                                  y="124"
                                  textAnchor="middle"
                                  fill="var(--text-muted)"
                                  fontFamily="var(--font-mono)"
                                  fontSize="9"
                                >
                                  {k}
                                </text>
                              </g>
                            );
                          })}
                        </>
                      )}
                    </svg>

                    <div className="mt-2 flex items-center gap-3 border-t border-[var(--border-hairline)] pt-3">
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">SLIDE</span>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={mathParam}
                        onChange={(e) => setMathParam(Number(e.target.value))}
                        aria-label="Adjust math parameter"
                        className="studio-slider flex-1"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
              <span className="font-mono text-[10.5px] text-[var(--text-muted)]">
                {lab.matheFox.attribution}
              </span>
              {youtubeLink.enabled && (
                <a
                  id="offduty-mathefox-link"
                  href={youtubeLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-3.5 py-1.5 text-[11.5px] font-semibold text-[var(--bg-primary)] no-underline transition-transform hover:scale-[1.03]"
                >
                  <span>{lab.matheFox.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>

          {/* ==============================================================
              LAB CARD B: DAVINCI RESOLVE STUDIO — ABHAY'S REAL NODE GRAPH IMAGE
             ============================================================== */}
          <article className="studio-card flex flex-col justify-between overflow-hidden rounded-3xl p-5 sm:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[var(--border-strong)] bg-[var(--accent-main)]/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.1em] text-[var(--accent-soft)]">
                  {lab.editing.tag}
                </span>
                <span className="font-mono text-[11.5px] font-semibold text-[var(--accent-soft)] font-tabular">
                  TC {formatTimecode(playheadRatio)}
                </span>
              </div>

              <h3 className="mt-4 text-[28px] font-extrabold tracking-[-0.025em] text-[var(--text-primary)]">
                {lab.editing.title}
              </h3>
              <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
                {lab.editing.caption}
              </p>

              {/* Abhay's Uploaded DaVinci Resolve Studio 19 Image with Live LUT Switching */}
              <div className="group relative mt-4 aspect-[16/9.2] w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-black">
                <img
                  src={davinciAsset.src}
                  alt={language === 'de' ? davinciAsset.titleDe : davinciAsset.titleEn}
                  onClick={() => onOpenLightbox(davinciAsset, [davinciAsset])}
                  className={`h-full w-full cursor-pointer object-cover transition-all duration-300 ${lutClass}`}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  <span className="rounded-full border border-white/20 bg-black/70 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-white backdrop-blur-md">
                    {activeClip.label}
                  </span>
                  <span className="rounded-full border border-[#60A5FA]/50 bg-[#2563EB]/40 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-white backdrop-blur-md">
                    {gradeMode.toUpperCase()}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Enlarge DaVinci Resolve workspace"
                  onClick={() => onOpenLightbox(davinciAsset, [davinciAsset])}
                  className="absolute right-3 top-3 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/65 text-white backdrop-blur-md transition-transform hover:scale-110"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Transport + Live Grade Mode Controls */}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  id="nle-play-pause"
                  onClick={() => setIsPlaying((p) => !p)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[11px] font-semibold transition-all ${
                    isPlaying
                      ? 'bg-[var(--accent-main)] text-white'
                      : 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  }`}
                >
                  {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                  <span>{isPlaying ? lab.editing.pauseLabel : lab.editing.playLabel} · 24 FPS</span>
                </button>

                <div className="flex gap-1">
                  {lab.editing.gradeModes.map((g) => (
                    <button
                      key={g.id}
                      id={`grade-mode-${g.id}`}
                      type="button"
                      onClick={() => setGradeMode(g.id)}
                      className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] font-semibold transition-colors ${
                        gradeMode === g.id
                          ? 'border-[var(--accent-main)] bg-[var(--accent-main)] text-white'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrubbable Clip Timeline */}
              <div
                role="img"
                aria-label="Playable DaVinci Resolve clip timeline"
                onClick={handleScrub}
                onMouseMove={(e) => {
                  if (e.buttons === 1) handleScrub(e);
                }}
                className="relative mt-3 cursor-ew-resize select-none rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/85 px-3 py-3"
              >
                <div className="grid grid-cols-3 gap-1.5">
                  {lab.editing.clips.map((clip) => {
                    const isActive = clip.label === activeClip.label;
                    return (
                      <div
                        key={clip.label}
                        className={`truncate rounded-lg border px-2.5 py-2 font-mono text-[10px] font-semibold transition-colors ${
                          isActive
                            ? 'border-[var(--accent-main)] bg-[var(--accent-main)]/15 text-[var(--text-primary)]'
                            : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                        }`}
                      >
                        {clip.label}
                      </div>
                    );
                  })}
                </div>

                {/* Duotone Cobalt Playhead */}
                <div
                  aria-hidden="true"
                  style={{ left: `${playheadRatio * 100}%` }}
                  className="pointer-events-none absolute bottom-1 top-1 z-20 -translate-x-1/2"
                >
                  <div className="mx-auto h-2.5 w-2.5 rounded-full bg-[var(--accent-soft)] shadow-md" />
                  <div className="mx-auto h-full w-[2px] bg-[var(--accent-soft)]" />
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-[var(--border-hairline)] pt-4 font-mono text-[10.5px] text-[var(--text-muted)]">
              {lab.editing.footerMeta}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
