import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function ProofIndex() {
  const { content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [openRowId, setOpenRowId] = useState<string | null>(null);

  const section = content.proofIndex;

  const toggleRow = (id: string) => {
    setOpenRowId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="proof"
      aria-labelledby="proof-heading"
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
              id="proof-heading"
              className="font-editorial mt-3 text-[36px] leading-[1.08] tracking-[-0.015em] text-[var(--text-primary)] sm:text-[46px]"
            >
              {section.sectionTitle}
            </h2>
          </div>
          <p className="max-w-[54ch] text-[15px] leading-[1.65] text-[var(--text-secondary)] lg:col-span-5 lg:justify-self-end">
            {section.sectionLead}
          </p>
        </div>

        {/* Swiss Departure Timetable Ledger */}
        <div className="border-y border-[var(--border-hairline)]">
          {/* Column Header Bar (Desktop) */}
          <div className="hidden grid-cols-12 items-center gap-4 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2.5 font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)] md:grid">
            <div className="col-span-1">{section.columns.year}</div>
            <div className="col-span-3">{section.columns.title}</div>
            <div className="col-span-2">{section.columns.type}</div>
            <div className="col-span-5">{section.columns.outcome}</div>
            <div className="col-span-1 text-right">{section.columns.expand}</div>
          </div>

          {/* Ledger Rows */}
          <div className="divide-y divide-[var(--border-hairline)]">
            {section.rows.map((row) => {
              const isOpen = openRowId === row.id;
              const externalLink = row.linkKey ? siteConfig.links[row.linkKey] : undefined;
              const showLink = Boolean(externalLink && externalLink.enabled);

              return (
                <div key={row.id} className="bg-[var(--bg-primary)]">
                  <button
                    type="button"
                    id={`proof-row-${row.id}`}
                    aria-expanded={isOpen}
                    aria-controls={`proof-drawer-${row.id}`}
                    onClick={() => toggleRow(row.id)}
                    className={`group grid w-full cursor-pointer grid-cols-12 items-center gap-x-3 gap-y-1.5 px-3 py-4 text-left transition-colors sm:px-4 sm:py-4.5 ${
                      isOpen
                        ? 'bg-[var(--bg-surface)]'
                        : 'hover:bg-[var(--bg-surface)]/70'
                    }`}
                  >
                    {/* Year */}
                    <div className="col-span-3 font-mono text-[12px] tracking-[0.06em] text-[var(--text-muted)] font-tabular md:col-span-1">
                      {row.year}
                    </div>

                    {/* Title */}
                    <div className="col-span-8 flex items-center gap-2 md:col-span-3">
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-[var(--accent-red)]'
                            : 'bg-transparent group-hover:bg-[var(--text-muted)]'
                        }`}
                      />
                      <span className="font-sans text-[15px] font-semibold text-[var(--text-primary)]">
                        {row.title}
                      </span>
                    </div>

                    {/* Mobile Expand Icon */}
                    <div className="col-span-1 flex justify-end md:hidden">
                      <span className="inline-flex h-6 w-6 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)]">
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>

                    {/* Type */}
                    <div className="col-span-12 pl-3.5 font-mono text-[11px] tracking-[0.04em] text-[var(--text-muted)] md:col-span-2 md:pl-0">
                      {row.type}
                    </div>

                    {/* Outcome */}
                    <div className="col-span-12 pl-3.5 font-sans text-[13.5px] text-[var(--text-secondary)] md:col-span-5 md:pl-0">
                      {row.outcome}
                    </div>

                    {/* Desktop Expand Icon */}
                    <div className="hidden justify-end md:col-span-1 md:flex">
                      <span
                        className={`inline-flex h-6 w-6 items-center justify-center border transition-colors ${
                          isOpen
                            ? 'border-[var(--accent-red)] bg-[var(--accent-red)] text-[#F5F3EE]'
                            : 'border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:border-[var(--text-primary)] group-hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                      </span>
                    </div>
                  </button>

                  {/* Expandable Field Dossier Drawer */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`proof-drawer-${row.id}`}
                        initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-surface)]"
                      >
                        <div className="grid grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
                          {/* Left: Engineering summary + honest attribution note */}
                          <div className="lg:col-span-7 lg:col-start-2">
                            <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                              {section.summaryLabel}
                            </div>
                            <p className="mt-2 max-w-[64ch] text-[14.5px] leading-[1.7] text-[var(--text-secondary)]">
                              {row.summary}
                            </p>

                            {row.roleNote && (
                              <div className="mt-4 border-l-2 border-[var(--accent-red)] pl-3.5">
                                <div className="font-mono text-[9.5px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                                  {section.roleLabel}
                                </div>
                                <p className="mt-1 font-mono text-[11.5px] leading-[1.6] text-[var(--text-secondary)]">
                                  {row.roleNote}
                                </p>
                              </div>
                            )}
                          </div>

                          {/* Right: Stack tags + verified link */}
                          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
                            <div>
                              <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                                {section.stackLabel}
                              </div>
                              <div className="mt-2.5 flex flex-wrap gap-1.5">
                                {row.stack.map((tag) => (
                                  <span
                                    key={tag}
                                    className="border border-[var(--border-hairline)] bg-[var(--bg-primary)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)]"
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {showLink && externalLink && (
                              <div>
                                <a
                                  href={externalLink.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 border border-[var(--text-primary)] bg-[var(--text-primary)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--bg-primary)] no-underline transition-colors hover:border-[var(--accent-red)] hover:bg-[var(--accent-red)] hover:text-[#F5F3EE]"
                                >
                                  <span>{row.linkLabel ?? section.openLinkLabel}</span>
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
    </section>
  );
}
