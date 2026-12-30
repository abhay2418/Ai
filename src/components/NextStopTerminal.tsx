import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { siteConfig, type ExternalLinkItem } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

export function NextStopTerminal() {
  const { language, content } = useLanguage();
  const [copied, setCopied] = useState(false);

  const section = content.nextStop;

  // Dynamically collect all enabled links from centralized siteConfig.ts
  const enabledLinks = (
    Object.entries(siteConfig.links) as [string, ExternalLinkItem][]
  ).filter(([, item]) => item.enabled);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = siteConfig.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section
      id="next-stop"
      aria-labelledby="next-stop-heading"
      className="scroll-mt-20 border-t border-[var(--border-hairline)] py-20 sm:py-28"
    >
      <div className="container-dossier">
        {/* Evergreen Transit Terminal Frame */}
        <div className="border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
          {/* Top Signal Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] px-6 py-3.5 sm:px-10">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.14em] text-[var(--text-primary)]">
              <span
                aria-hidden="true"
                className="animate-transit-pulse inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent-red)]"
              />
              <span>{section.stationTag}</span>
            </div>
            <span className="font-mono text-[10.5px] tracking-[0.1em] text-[var(--text-muted)] font-tabular">
              {siteConfig.baseCoordinates}
            </span>
          </div>

          {/* Editorial Closing Thesis */}
          <div className="px-6 py-10 sm:px-10 sm:py-14">
            <h2
              id="next-stop-heading"
              className="font-editorial max-w-[18ch] text-[40px] leading-[1.06] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[54px]"
            >
              {section.headline}
            </h2>
            <p className="mt-5 max-w-[58ch] text-[16px] leading-[1.7] text-[var(--text-secondary)]">
              {section.body}
            </p>
          </div>

          {/* Contact & Verified Channels Strip */}
          <div className="grid grid-cols-1 border-t border-[var(--border-hairline)] bg-[var(--bg-primary)] lg:grid-cols-12">
            {/* Direct Email + One-Click Copy */}
            <div className="border-b border-[var(--border-hairline)] p-6 sm:px-10 sm:py-7 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                {section.contactLabel}
              </div>

              <div className="mt-2.5 font-mono text-[15px] font-medium text-[var(--text-primary)] break-all">
                {siteConfig.email}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`inline-flex cursor-pointer items-center gap-2 border px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.1em] transition-colors ${
                    copied
                      ? 'border-[var(--status-live)] bg-[var(--status-live)] text-[#F5F3EE]'
                      : 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)] hover:border-[var(--accent-red)] hover:bg-[var(--accent-red)] hover:text-[#F5F3EE]'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? section.copiedEmail : section.copyEmail}</span>
                </button>

                <a
                  id="mailto-email-link"
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 border border-[var(--border-hairline)] px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.1em] text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--text-primary)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{section.sendEmail}</span>
                </a>
              </div>
            </div>

            {/* Dynamic Config-Driven Links Strip */}
            <div className="p-6 sm:px-10 sm:py-7 lg:col-span-7">
              <div className="font-mono text-[10px] font-medium tracking-[0.14em] text-[var(--text-muted)]">
                {section.linksLabel}
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
                {enabledLinks.map(([key, item]) => {
                  const displayLabel =
                    language === 'de' && item.labelDe ? item.labelDe : item.label;
                  const isExternal = item.url.startsWith('http');

                  return (
                    <a
                      key={key}
                      id={`channel-link-${key}`}
                      href={item.url}
                      target="_blank"
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      className="group flex items-center justify-between border border-[var(--border-hairline)] bg-[var(--bg-surface)]/55 px-3.5 py-2.5 font-mono text-[11.5px] font-medium text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                    >
                      <span className="truncate">{displayLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-red)]" />
                    </a>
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
