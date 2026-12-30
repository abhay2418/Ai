import { MotionConfig } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useRef } from 'react';
import { DossierIdentityCard } from './components/DossierIdentityCard';
import { Footer } from './components/Footer';
import { NextStopTerminal } from './components/NextStopTerminal';
import { OffDutyStrip } from './components/OffDutyStrip';
import { ProofIndex } from './components/ProofIndex';
import { RouteSpine } from './components/RouteSpine';
import { SplitFlapBoard } from './components/SplitFlapBoard';
import { TransitChapter } from './components/TransitChapter';
import { UtilityRail } from './components/UtilityRail';
import { siteConfig } from './config/siteConfig';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';

function DossierPage() {
  const { content } = useLanguage();
  const transitChaptersRef = useRef<HTMLDivElement | null>(null);

  return (
    <div id="top" className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <UtilityRail />

      <main id="main-content">
        {/* ================================================================
            HERO: THE DEPARTURE BOARD & EDITORIAL THESIS
           ================================================================ */}
        <section
          aria-label="Introduction and Departure Board"
          className="pb-16 pt-8 sm:pb-24 sm:pt-12"
        >
          <div className="container-dossier">
            {/* Top Meta Strip */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3 font-mono text-[10.5px] tracking-[0.12em] text-[var(--text-muted)]">
              <span>{content.meta.dossierHeader}</span>
              <span className="font-tabular">{siteConfig.baseCoordinates}</span>
            </div>

            {/* Signature Mechanical Split-Flap Departure Board */}
            <SplitFlapBoard />

            {/* Two-Column Editorial Hero Grid */}
            <div className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-10">
              {/* Left (7 cols): Serif Thesis + Intro + Key Facts Strip */}
              <div className="flex flex-col justify-between lg:col-span-7">
                <div>
                  <h1 className="font-editorial text-[42px] leading-[1.04] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[54px] lg:text-[60px]">
                    {content.hero.headline}
                  </h1>

                  <p className="mt-6 max-w-[60ch] text-[16px] leading-[1.72] text-[var(--text-secondary)] sm:text-[17px]">
                    {content.hero.intro}
                  </p>
                </div>

                {/* Compact 3-cell Architectural Key-Facts Strip */}
                <div className="mt-9 grid grid-cols-1 border border-[var(--border-hairline)] bg-[var(--bg-surface)] sm:grid-cols-3">
                  {content.hero.keyFacts.map((fact, idx) => {
                    const linkObj = fact.linkKey ? siteConfig.links[fact.linkKey] : undefined;
                    const isLinked = Boolean(linkObj && linkObj.enabled);

                    return (
                      <div
                        key={fact.label}
                        className={`p-4 ${
                          idx < content.hero.keyFacts.length - 1
                            ? 'border-b border-[var(--border-hairline)] sm:border-b-0 sm:border-r'
                            : ''
                        }`}
                      >
                        <div className="font-mono text-[9.5px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                          {fact.label}
                        </div>

                        {isLinked && linkObj ? (
                          <a
                            id={`hero-fact-${fact.label.toLowerCase()}`}
                            href={linkObj.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-1.5 inline-flex items-start gap-1 font-sans text-[13.5px] font-semibold leading-snug text-[var(--text-primary)] no-underline transition-colors hover:text-[var(--accent-red)]"
                          >
                            <span>{fact.value}</span>
                            <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-red)]" />
                          </a>
                        ) : (
                          <div className="mt-1.5 font-sans text-[13.5px] font-semibold leading-snug text-[var(--text-primary)]">
                            {fact.value}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right (5 cols): Swiss Transit Dossier Identity Card */}
              <div className="lg:col-span-5">
                <DossierIdentityCard />
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            01 // THE TRANSIT LOG & EDITORIAL DOSSIER
           ================================================================ */}
        <section
          id="route"
          aria-labelledby="route-heading"
          className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 sm:py-24"
        >
          <div className="container-dossier">
            {/* Section Header */}
            <div className="grid grid-cols-1 gap-4 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                  <span className="h-1.5 w-1.5 bg-[var(--accent-red)]" aria-hidden="true" />
                  <span>{content.transitLog.sectionLabel}</span>
                </div>
                <h2
                  id="route-heading"
                  className="font-editorial mt-3 text-[36px] leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[46px]"
                >
                  {content.transitLog.sectionTitle}
                </h2>
              </div>
              <p className="max-w-[54ch] text-[15px] leading-[1.65] text-[var(--text-secondary)] lg:col-span-5 lg:justify-self-end">
                {content.transitLog.sectionLead}
              </p>
            </div>

            {/* Scroll-synced Route Spine + 4 Asymmetric Chapters */}
            <div ref={transitChaptersRef} className="mt-12 flex items-stretch gap-8">
              <RouteSpine containerRef={transitChaptersRef} />

              <div className="min-w-0 flex-1 lg:border-l lg:border-[var(--border-hairline)] lg:pl-8">
                {content.transitLog.chapters.map((chapter, idx) => (
                  <TransitChapter key={chapter.id} chapter={chapter} isFirst={idx === 0} />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            02 // FAST-TRACK PROOF & ARTIFACTS INDEX
           ================================================================ */}
        <ProofIndex />

        {/* ================================================================
            03 // SIDE TRACK — OFF-DUTY CRAFT
           ================================================================ */}
        <OffDutyStrip />

        {/* ================================================================
            04 // EVERGREEN FINAL STATION: NÄCHSTER HALT
           ================================================================ */}
        <NextStopTerminal />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <DossierPage />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
