import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MessageSquare, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function DossierQueryDrawer() {
  const { content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const dq = content.dossierQuery;

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(dq.items[0].id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const normalized = query.trim().toLowerCase();
  const filteredItems = normalized
    ? dq.items.filter(
        (item) =>
          item.chip.toLowerCase().includes(normalized) ||
          item.headline.toLowerCase().includes(normalized) ||
          item.answer.toLowerCase().includes(normalized) ||
          item.keywords.some((kw) => kw.toLowerCase().includes(normalized))
      )
    : dq.items;

  const activeItem =
    filteredItems.find((i) => i.id === selectedId) ?? filteredItems[0] ?? null;
  const activeLink = activeItem?.linkKey ? siteConfig.links[activeItem.linkKey] : undefined;

  const jumpTo = (targetId: string) => {
    setIsOpen(false);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <button
        type="button"
        id="dossier-query-trigger"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="dossier-query-panel"
        aria-label={dq.header}
        className="fixed bottom-4 right-4 z-40 inline-flex h-11 w-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--text-primary)] text-[var(--bg-primary)] shadow-2xl transition-transform hover:scale-105 active:scale-95 sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:px-4 sm:py-2.5"
      >
        <MessageSquare className="h-4 w-4" />
        <span className="hidden text-[12.5px] font-semibold sm:inline">{dq.fabLabel}</span>
        <span className="hidden rounded-full bg-[var(--bg-primary)]/15 px-1.5 py-0.5 font-mono text-[9.5px] sm:inline">
          ⌘K
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            id="dossier-query-panel"
            role="dialog"
            aria-label={dq.header}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="studio-card fixed bottom-18 right-4 z-50 w-[calc(100vw-2rem)] max-w-[430px] overflow-hidden rounded-3xl sm:right-5"
          >
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] px-5 py-3.5">
              <div>
                <div className="flex items-center gap-2 text-[14px] font-bold text-[var(--text-primary)]">
                  <span className="h-2 w-2 rounded-full bg-[var(--accent-soft)] animate-live-pulse" />
                  <span>{dq.header}</span>
                </div>
                <p className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">{dq.subtitle}</p>
              </div>

              <button
                type="button"
                id="dossier-query-close"
                onClick={() => setIsOpen(false)}
                aria-label={dq.closeLabel}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[var(--border-hairline)] px-5 py-3">
              <div className="flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-primary)]/80 px-3.5 py-2">
                <Search className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={dq.searchPlaceholder}
                  className="w-full bg-transparent text-[12.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="cursor-pointer font-mono text-[10px] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  >
                    CLR
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 border-b border-[var(--border-hairline)] px-5 py-3">
              {filteredItems.map((item) => {
                const isSelected = activeItem?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`cursor-pointer rounded-full border px-3 py-1 text-[11.5px] font-medium transition-all ${
                      isSelected
                        ? 'border-[var(--accent-main)] bg-[var(--accent-main)] text-white'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-primary)]/60 text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.chip}
                  </button>
                );
              })}
            </div>

            <div className="p-5">
              {activeItem ? (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold">
                    <span className="text-[var(--text-muted)]">{activeItem.tag}</span>
                    <span className="text-[var(--accent-soft)]">{activeItem.metric}</span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-extrabold leading-tight text-[var(--text-primary)]">
                    {activeItem.headline}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.62] text-[var(--text-secondary)]">
                    {activeItem.answer}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-3.5">
                    {activeItem.targetId && (
                      <button
                        type="button"
                        onClick={() => jumpTo(activeItem.targetId!)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-[11.5px] font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-main)]"
                      >
                        <ArrowDownRight className="h-3.5 w-3.5 text-[var(--accent-soft)]" />
                        <span>{dq.jumpLabel}</span>
                      </button>
                    )}

                    {activeLink?.enabled && (
                      <a
                        href={activeLink.url}
                        target="_blank"
                        rel={activeLink.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-3.5 py-1.5 text-[11.5px] font-semibold text-[var(--bg-primary)] no-underline transition-transform hover:scale-[1.03]"
                      >
                        <span>{activeItem.linkLabel ?? activeLink.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <p className="py-3 text-[12.5px] text-[var(--text-muted)]">{dq.emptyState}</p>
              )}
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
