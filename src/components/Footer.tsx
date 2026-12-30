import { ArrowUp } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { content } = useLanguage();

  return (
    <footer className="border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] py-8">
      <div className="container-dossier flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-[var(--text-muted)]">
          <span className="font-medium text-[var(--text-primary)]">
            {siteConfig.name.toUpperCase()} · {siteConfig.dossierCode}
          </span>
          <span aria-hidden="true">/</span>
          <span>{content.footer.location}</span>
        </div>

        <p className="font-mono text-[10.5px] tracking-[0.04em] text-[var(--text-muted)]">
          {content.footer.colophon}
        </p>

        <div className="flex items-center gap-4">
          <button
            type="button"
            id="footer-back-to-top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex cursor-pointer items-center gap-1.5 border border-[var(--border-hairline)] px-2.5 py-1 font-mono text-[10.5px] tracking-[0.1em] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)]"
          >
            <ArrowUp className="h-3 w-3" />
            <span>{content.footer.backToTop}</span>
          </button>
          <span className="font-mono text-[11px] text-[var(--text-muted)] font-tabular">
            2026
          </span>
        </div>
      </div>
    </footer>
  );
}
