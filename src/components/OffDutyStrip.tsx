import { ArrowUpRight } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

const TOTAL_SECONDS = 15;
const FPS = 24;

function formatTimecode(ratio: number): string {
  const clamped = Math.max(0, Math.min(1, ratio));
  const totalFrames = Math.round(clamped * TOTAL_SECONDS * FPS);
  const seconds = Math.floor(totalFrames / FPS);
  const frames = totalFrames % FPS;
  return `00:00:${String(seconds).padStart(2, '0')}:${String(frames).padStart(2, '0')}`;
}

export function OffDutyStrip() {
  const { content } = useLanguage();
  const section = content.offDuty;
  const youtubeLink = siteConfig.links.youtube;

  // Interactive playhead position on the DaVinci Resolve vector timeline (0..1)
  const [playheadRatio, setPlayheadRatio] = useState(0.58);

  const handleScrub = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return;
    const ratio = (e.clientX - rect.left) / rect.width;
    setPlayheadRatio(Math.max(0.03, Math.min(0.97, ratio)));
  };

  return (
    <section
      id="craft"
      aria-labelledby="craft-heading"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="container-dossier">
        {/* Section Header */}
        <div className="grid grid-cols-1 gap-4 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
              <span className="h-1.5 w-1.5 bg-[var(--accent-red)]" aria-hidden="true" />
              <span>{section.sectionLabel}</span>
            </div>
            <h2
              id="craft-heading"
              className="font-editorial mt-3 text-[36px] leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[44px]"
            >
              {section.sectionTitle}
            </h2>
          </div>
          <p className="max-w-[50ch] text-[15px] leading-[1.65] text-[var(--text-secondary)] lg:col-span-5 lg:justify-self-end">
            {section.sectionLead}
          </p>
        </div>

        {/* Two Editorial Hairline Boxes */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: MatheFoxOfficial */}
          <article className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                  {section.matheFox.tag}
                </span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--text-muted)]">
                  YOUTUBE // DE
                </span>
              </div>

              <h3 className="font-editorial mt-4 text-[32px] leading-[1.1] text-[var(--text-primary)] sm:text-[36px]">
                {section.matheFox.title}
              </h3>

              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                {section.matheFox.body}
              </p>

              {/* Pure typographic curriculum notation strip (zero media) */}
              <div className="mt-6 grid grid-cols-3 border border-[var(--border-hairline)] bg-[var(--bg-primary)] font-mono text-[11px]">
                <div className="border-r border-[var(--border-hairline)] px-3 py-2.5">
                  <div className="text-[9.5px] text-[var(--text-muted)]">01</div>
                  <div className="mt-0.5 text-[var(--text-primary)]">Analysis</div>
                </div>
                <div className="border-r border-[var(--border-hairline)] px-3 py-2.5">
                  <div className="text-[9.5px] text-[var(--text-muted)]">02</div>
                  <div className="mt-0.5 text-[var(--text-primary)]">Vektoren</div>
                </div>
                <div className="px-3 py-2.5">
                  <div className="text-[9.5px] text-[var(--text-muted)]">03</div>
                  <div className="mt-0.5 text-[var(--text-primary)]">Stochastik</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-6 py-3.5 sm:px-8">
              <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)]">
                {section.matheFox.footerMeta}
              </span>

              {youtubeLink.enabled && (
                <a
                  id="offduty-mathefox-link"
                  href={youtubeLink.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-red)]"
                >
                  <span>{section.matheFox.cta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>

          {/* Right Card: Visual Storytelling & Editing (DaVinci Resolve) */}
          <article className="flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                  {section.editing.tag}
                </span>
                <span className="font-mono text-[10px] tracking-[0.1em] text-[var(--accent-red)] font-tabular">
                  TC {formatTimecode(playheadRatio)}
                </span>
              </div>

              <h3 className="font-editorial mt-4 text-[32px] leading-[1.1] text-[var(--text-primary)] sm:text-[36px]">
                {section.editing.title}
              </h3>

              <p className="mt-4 max-w-[54ch] text-[15px] leading-[1.7] text-[var(--text-secondary)]">
                {section.editing.body}
              </p>

              {/* Nonlinear Editor (NLE) Timecode Graphic */}
              <div className="mt-6 border border-[var(--border-hairline)] bg-[var(--bg-primary)]">
                {/* Timeline header + timecode ruler */}
                <div className="flex items-center justify-between border-b border-[var(--border-hairline)] px-3 py-1.5 font-mono text-[9.5px] tracking-[0.1em] text-[var(--text-muted)]">
                  <span>{section.editing.timelineHeader}</span>
                  <span className="font-tabular">00:00:15:00</span>
                </div>

                {/* Interactive scrubbable timeline canvas */}
                <div
                  role="img"
                  aria-label="DaVinci Resolve nonlinear timeline graphic showing V1, Color, and Audio tracks from 00:00:00:00 to 00:00:15:00"
                  onMouseMove={handleScrub}
                  onClick={handleScrub}
                  className="relative cursor-ew-resize select-none px-3 pb-3 pt-2"
                >
                  {/* Ruler ticks */}
                  <div className="mb-2 flex items-end justify-between border-b border-[var(--border-hairline)] pb-1 font-mono text-[9px] text-[var(--text-muted)] font-tabular">
                    <span>00:00:00:00</span>
                    <span className="hidden sm:inline">00:00:05:00</span>
                    <span className="hidden sm:inline">00:00:10:00</span>
                    <span>00:00:15:00</span>
                  </div>

                  {/* Tracks: V1 / COLOR / AUDIO */}
                  <div className="space-y-1.5">
                    {/* Track 1: V1 */}
                    <div className="flex items-center gap-2">
                      <span className="w-11 shrink-0 font-mono text-[9.5px] font-medium text-[var(--text-muted)]">
                        {section.editing.tracks[0].code}
                      </span>
                      <div className="grid flex-1 grid-cols-12 gap-1">
                        <div className="col-span-5 truncate border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[9.5px] text-[var(--text-primary)]">
                          {section.editing.tracks[0].label}
                        </div>
                        <div className="col-span-4 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[9.5px] text-[var(--text-secondary)]">
                          PARIS · NIGHT
                        </div>
                        <div className="col-span-3 border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 font-mono text-[9.5px] text-[var(--text-muted)]">
                          OUTRO
                        </div>
                      </div>
                    </div>

                    {/* Track 2: COLOR */}
                    <div className="flex items-center gap-2">
                      <span className="w-11 shrink-0 font-mono text-[9.5px] font-medium text-[var(--text-muted)]">
                        {section.editing.tracks[1].code}
                      </span>
                      <div className="flex-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)]/70 px-2 py-1 font-mono text-[9.5px] text-[var(--text-secondary)]">
                        {section.editing.tracks[1].label}
                      </div>
                    </div>

                    {/* Track 3: AUDIO */}
                    <div className="flex items-center gap-2">
                      <span className="w-11 shrink-0 font-mono text-[9.5px] font-medium text-[var(--text-muted)]">
                        {section.editing.tracks[2].code}
                      </span>
                      <div className="flex flex-1 items-center justify-between gap-3 overflow-hidden border border-[var(--border-hairline)] bg-[var(--bg-surface)]/45 px-2 py-1 font-mono text-[9.5px] text-[var(--text-secondary)]">
                        <span className="shrink-0">{section.editing.tracks[2].label}</span>
                        {/* Crisp minimalist SVG waveform strip aligned beside the label */}
                        <svg
                          viewBox="0 0 120 12"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="h-3 min-w-[44px] flex-1 opacity-55"
                        >
                          <path
                            d="M0 6 L6 6 L10 3 L14 9 L18 4 L22 8 L28 6 L34 2 L38 10 L42 5 L48 7 L54 6 L60 3 L64 9 L70 4 L76 8 L82 6 L88 2 L92 10 L98 5 L104 7 L110 4 L116 7 L120 6"
                            fill="none"
                            stroke="var(--text-muted)"
                            strokeWidth="1"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Signal Red Playhead */}
                  <div
                    aria-hidden="true"
                    style={{ left: `${playheadRatio * 100}%` }}
                    className="pointer-events-none absolute bottom-1 top-1 z-20 -translate-x-1/2"
                  >
                    <div className="mx-auto h-2 w-2 rotate-45 bg-[var(--accent-red)]" />
                    <div className="mx-auto h-full w-[1.5px] bg-[var(--accent-red)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] px-6 py-3.5 sm:px-8">
              <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--text-muted)]">
                {section.editing.footerMeta}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
