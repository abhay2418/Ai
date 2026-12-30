import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import type { ArtifactVariant } from '../types/content';

/**
 * Modular media slot preserved for optional future assets without refactoring.
 * Intentionally unused in the Pure Typography & Swiss Vector Edition.
 */
export interface TransitArtifactMedia {
  src: string;
  alt: string;
  caption?: string;
}

interface TransitArtifactProps {
  variant: ArtifactVariant;
  media?: TransitArtifactMedia;
}

export function TransitArtifact({ variant, media }: TransitArtifactProps) {
  const { content } = useLanguage();
  const artifacts = content.transitLog.artifacts;

  // Preserved architectural hook for optional future media without altering current zero-media layout
  void media;

  if (variant === 'prep-timeline') {
    const data = artifacts.prepTimeline;
    return (
      <figure className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5 sm:px-5">
          <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--text-primary)]">
            {data.header}
          </span>
          <span className="font-mono text-[9.5px] tracking-[0.1em] text-[var(--text-muted)]">
            {data.subtitle}
          </span>
        </div>

        <div className="p-4 sm:p-6">
          {/* Parallel track architectural diagram */}
          <div className="mb-5 border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-3.5 py-3">
            <div className="mb-2.5 flex items-center justify-between font-mono text-[9.5px] tracking-[0.1em] text-[var(--text-muted)]">
              <span>{data.trackParallelLabel}</span>
              <span>2024</span>
            </div>

            <div className="space-y-2">
              {/* Track 1: IIT Madras */}
              <div className="flex items-center gap-3">
                <span className="w-16 shrink-0 font-mono text-[10px] text-[var(--text-secondary)]">
                  IITM BS
                </span>
                <div className="relative h-2 flex-1 bg-[var(--bg-surface)]">
                  <div className="absolute inset-y-0 left-0 right-0 bg-[var(--text-primary)]/80" />
                </div>
              </div>

              {/* Track 2: German A1 -> B1 */}
              <div className="flex items-center gap-3">
                <span className="w-16 shrink-0 font-mono text-[10px] text-[var(--accent-red)]">
                  DE 0→B1
                </span>
                <div className="relative h-2 flex-1 bg-[var(--bg-surface)]">
                  <div className="absolute inset-y-0 left-[26%] right-0 bg-[var(--accent-red)]" />
                </div>
              </div>
            </div>
          </div>

          {/* 3-Node Horizontal Architectural Timeline */}
          <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-4">
            {/* Connecting horizontal rail (desktop) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-2 right-2 top-[7px] hidden h-[1px] bg-[var(--border-hairline)] sm:block"
            />

            {data.milestones.map((item, idx) => (
              <div key={item.date} className="relative flex flex-row items-start gap-3 sm:flex-col sm:gap-2">
                {/* Station tick node */}
                <div className="relative z-10 mt-0.5 flex items-center sm:mt-0">
                  <span
                    className={`inline-block h-3.5 w-3.5 rounded-full border-2 ${
                      item.highlight
                        ? 'border-[var(--accent-red)] bg-[var(--accent-red)]'
                        : 'border-[var(--text-primary)] bg-[var(--bg-surface)]'
                    }`}
                  />
                  {idx < data.milestones.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="absolute left-[6px] top-4 h-8 w-[1px] bg-[var(--border-hairline)] sm:hidden"
                    />
                  )}
                </div>

                <div className="min-w-0">
                  <div
                    className={`font-mono text-[10px] tracking-[0.12em] ${
                      item.highlight ? 'font-medium text-[var(--accent-red)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.date}
                  </div>
                  <div className="mt-0.5 font-sans text-[14px] font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                    {item.detail}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </figure>
    );
  }

  if (variant === 'jena-citation') {
    const data = artifacts.jenaCitation;
    return (
      <figure className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5">
        {/* Inner academic citation plate */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-primary)]">
          {/* Top rule header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5 sm:px-6">
            <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--text-secondary)]">
              {data.classification}
            </span>
            <span className="border border-[var(--accent-red)] px-2 py-0.5 font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--accent-red)] font-tabular">
              {data.dateStamp}
            </span>
          </div>

          {/* Typographic centerpiece */}
          <div className="px-4 py-7 sm:px-6 sm:py-8">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {data.institution}
            </div>
            <div className="font-editorial mt-2 text-3xl italic leading-[1.08] tracking-[-0.01em] text-[var(--text-primary)] sm:text-4xl">
              &ldquo;{data.awardTitle}&rdquo;
            </div>
            <p className="mt-2.5 font-mono text-[11.5px] tracking-[0.04em] text-[var(--text-secondary)]">
              {data.subtitle}
            </p>
          </div>

          {/* Bottom 3-cell academic record ledger */}
          <div className="grid grid-cols-1 border-t border-[var(--border-hairline)] sm:grid-cols-3">
            {data.meta.map((cell, idx) => (
              <div
                key={cell.label}
                className={`px-4 py-3 sm:px-5 ${
                  idx < data.meta.length - 1
                    ? 'border-b border-[var(--border-hairline)] sm:border-b-0 sm:border-r'
                    : ''
                }`}
              >
                <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--text-muted)]">
                  {cell.label}
                </div>
                <div className="mt-0.5 font-mono text-[11.5px] font-medium text-[var(--text-primary)] font-tabular">
                  {cell.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </figure>
    );
  }

  if (variant === 'application-funnel') {
    const data = artifacts.applicationFunnel;
    const studyHub = siteConfig.links.studyHub;

    return (
      <figure className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-4 py-2.5 sm:px-5">
          <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--text-primary)]">
            {data.header}
          </span>
          <span className="font-mono text-[9.5px] tracking-[0.1em] text-[var(--text-muted)]">
            {data.subtitle}
          </span>
        </div>

        {/* Flat proportional funnel bars */}
        <div className="divide-y divide-[var(--border-hairline)] bg-[var(--bg-primary)]">
          {data.steps.map((step) => (
            <div key={step.label} className="px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-baseline gap-3">
                  <span
                    className={`w-12 shrink-0 font-mono text-[15px] font-medium font-tabular ${
                      step.highlight ? 'text-[var(--accent-red)]' : 'text-[var(--text-primary)]'
                    }`}
                  >
                    {step.count}
                  </span>
                  <span
                    className={`font-sans text-[13.5px] font-medium ${
                      step.highlight ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  {step.detail}
                </span>
              </div>

              {/* Clean architectural flat bar */}
              <div className="mt-2 h-[5px] w-full bg-[var(--bg-surface)]">
                <div
                  style={{ width: `${step.percent}%` }}
                  className={`h-full ${
                    step.highlight ? 'bg-[var(--accent-red)]' : 'bg-[var(--text-primary)]/75'
                  }`}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Inline live artifact bar for DHBW Study Hub */}
        {studyHub.enabled && (
          <a
            id="artifact-study-hub-link"
            href={studyHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5 text-left no-underline transition-colors hover:bg-[var(--bg-primary)] sm:px-5"
          >
            <div>
              <div className="flex items-center gap-2 font-mono text-[9.5px] tracking-[0.12em] text-[var(--text-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" aria-hidden="true" />
                <span>{data.shippedLabel}</span>
              </div>
              <div className="mt-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                <span className="font-sans text-[14px] font-semibold text-[var(--text-primary)]">
                  {data.shippedTitle}
                </span>
                <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                  {data.shippedMeta}
                </span>
              </div>
            </div>

            <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-red)]">
              <span>dhbw-study-hub.vercel.app</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        )}
      </figure>
    );
  }

  // variant === 'sprint-stubs'
  const data = artifacts.sprintStubs;
  return (
    <figure className="mt-8 border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      <div className="border-b border-[var(--border-hairline)] px-4 py-2.5 sm:px-5">
        <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--text-primary)]">
          {data.header}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:p-5">
        {data.stubs.map((stub) => (
          <div
            key={stub.routeHeader}
            className="relative flex flex-col justify-between border border-[var(--border-hairline)] bg-[var(--bg-primary)]"
          >
            {/* Upper ticket section */}
            <div className="px-4 py-3.5">
              <div className="font-mono text-[10px] font-medium tracking-[0.12em] text-[var(--text-muted)]">
                {stub.routeHeader}
              </div>
              <div className="mt-1 font-sans text-[14px] font-semibold text-[var(--text-primary)]">
                {stub.event}
              </div>
            </div>

            {/* Perforated ticket hairline divider with crisp semicircular cutouts */}
            <div className="relative flex items-center" aria-hidden="true">
              <span className="-ml-[1px] h-3 w-1.5 rounded-r-full border-y border-r border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
              <div className="mx-2 flex-1 border-t border-dashed border-[var(--border-hairline)]" />
              <span className="-mr-[1px] h-3 w-1.5 rounded-l-full border-y border-l border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
            </div>

            {/* Lower ticket body */}
            <div className="flex flex-1 flex-col justify-between px-4 pb-4 pt-3">
              <div>
                <div className="font-mono text-[9.5px] tracking-[0.14em] text-[var(--text-muted)]">
                  {stub.projectLabel}
                </div>
                <div className="font-editorial mt-0.5 text-[26px] italic leading-tight text-[var(--text-primary)]">
                  {stub.project}
                </div>
                <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  {stub.techNote}
                </p>
              </div>

              <div className="mt-4 pt-1">
                <span className="inline-block border border-[var(--accent-red)] px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--accent-red)]">
                  {stub.badge}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}
