import { motion, useReducedMotion } from 'framer-motion';
import { Fragment, type ReactNode } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import type { ChapterContent } from '../types/content';
import { TransitArtifact } from './TransitArtifact';

interface TransitChapterProps {
  chapter: ChapterContent;
  isFirst: boolean;
}

/**
 * Enhances verified entity names in prose with clean editorial inline links
 * controlled centrally by siteConfig.ts.
 */
function renderLinkedParagraph(text: string): ReactNode {
  const linkTargets: { token: string; url: string; enabled: boolean }[] = [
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
  ].filter((item) => item.enabled);

  if (linkTargets.length === 0) return text;

  let segments: (string | ReactNode)[] = [text];

  for (const target of linkTargets) {
    let linkedOnce = false;
    const nextSegments: (string | ReactNode)[] = [];

    for (const seg of segments) {
      if (typeof seg !== 'string' || linkedOnce) {
        nextSegments.push(seg);
        continue;
      }

      const idx = seg.indexOf(target.token);
      if (idx === -1) {
        nextSegments.push(seg);
        continue;
      }

      linkedOnce = true;
      const before = seg.slice(0, idx);
      const after = seg.slice(idx + target.token.length);

      if (before) nextSegments.push(before);
      nextSegments.push(
        <a
          key={target.token}
          href={target.url}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[var(--text-primary)] underline decoration-[var(--border-hairline)] decoration-[1.5px] underline-offset-4 transition-colors hover:decoration-[var(--accent-red)]"
        >
          {target.token}
        </a>
      );
      if (after) nextSegments.push(after);
    }

    segments = nextSegments;
  }

  return segments.map((part, i) => <Fragment key={i}>{part}</Fragment>);
}

export function TransitChapter({ chapter, isFirst }: TransitChapterProps) {
  const { content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <motion.article
      id={chapter.id}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      className={`scroll-mt-24 ${isFirst ? 'pt-2' : 'border-t border-[var(--border-hairline)] pt-14 sm:pt-16'} pb-14 sm:pb-16`}
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-8">
        {/* Column 1 (2 cols): Transit Stamp */}
        <div className="lg:col-span-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 lg:flex-col lg:items-start lg:gap-y-2">
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 bg-[var(--accent-red)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-primary)]">
                {chapter.stopNumber}
              </span>
            </div>

            <span className="inline-block border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono text-[10.5px] font-medium tracking-[0.1em] text-[var(--text-primary)]">
              {chapter.routeCode}
            </span>

            <div className="w-full pt-1 lg:pt-2">
              <div className="font-mono text-[11px] text-[var(--text-secondary)]">
                {chapter.locationLabel}
              </div>
              <div className="mt-0.5 font-mono text-[10px] tracking-[0.06em] text-[var(--text-muted)] font-tabular">
                {chapter.coordinates}
              </div>
              <div className="mt-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[var(--text-muted)]">
                {chapter.timeframe}
              </div>
            </div>
          </div>
        </div>

        {/* Column 2 (7 cols): Editorial Story + Swiss Artifact */}
        <div className="lg:col-span-7">
          <h3 className="font-editorial text-[32px] leading-[1.1] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[38px]">
            {chapter.heading}
          </h3>

          <div className="mt-5 max-w-[64ch] space-y-4 text-[15.5px] leading-[1.72] text-[var(--text-secondary)] sm:text-[16px]">
            {chapter.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{renderLinkedParagraph(paragraph)}</p>
            ))}
          </div>

          <TransitArtifact variant={chapter.artifactVariant} />
        </div>

        {/* Column 3 (3 cols): Honest Margin Notes / Marginalia */}
        <aside
          aria-label={`${content.transitLog.marginPrefix} — ${chapter.stopNumber}`}
          className="lg:col-span-3 lg:pt-2"
        >
          <div className="space-y-5 border-l-2 border-[var(--border-hairline)] pl-4 lg:border-l-0 lg:pl-0">
            {chapter.marginNotes.map((note) => (
              <div
                key={note.label}
                className="lg:border-t lg:border-[var(--border-hairline)] lg:pt-3"
              >
                <div className="flex items-center gap-2 font-mono text-[9.5px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                  <span
                    className="inline-block h-1.5 w-1.5 shrink-0 bg-[var(--accent-red)]"
                    aria-hidden="true"
                  />
                  <span>
                    {content.transitLog.marginPrefix} // {note.label}
                  </span>
                </div>
                <p className="mt-2 font-mono text-[11.5px] leading-[1.65] text-[var(--text-secondary)]">
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </motion.article>
  );
}
