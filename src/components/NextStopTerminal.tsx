import { ArrowUpRight, Check, Clock, Copy, Mail } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig, type ExternalLinkItem } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';

function formatBerlinTime(date: Date): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '--:--:--';
  }
}

export function NextStopTerminal() {
  const { language, content } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [berlinTime, setBerlinTime] = useState(() => formatBerlinTime(new Date()));

  const section = content.nextStop;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setBerlinTime(formatBerlinTime(new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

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
      className="scroll-mt-14 border-t border-[var(--border-hairline)] py-20 sm:py-24"
    >
      <div className="container-stage">
        <div className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-35 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(59, 130, 246, 0.45), rgba(37, 99, 235, 0.18), transparent 70%)',
            }}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--accent-main)]/15 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--accent-soft)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-soft)] animate-live-pulse" />
              <span>{section.stationTag}</span>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[11.5px] text-[var(--text-secondary)] font-tabular">
              <Clock className="h-3.5 w-3.5 text-[var(--accent-soft)]" />
              <span>{section.localTimeLabel}:</span>
              <strong className="font-semibold text-[var(--text-primary)]">{berlinTime} CET</strong>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-8 py-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <h2
                id="next-stop-heading"
                className="text-[36px] font-extrabold leading-[1.04] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[52px]"
              >
                {section.headline}
              </h2>
              <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.65] text-[var(--text-secondary)]">
                {section.body}
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/75 p-5 lg:col-span-5">
              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--text-muted)]">
                {section.contactLabel}
              </div>
              <div className="mt-1.5 break-all font-mono text-[15px] font-semibold text-[var(--text-primary)]">
                {siteConfig.email}
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-[12.5px] font-semibold transition-all ${
                    copied
                      ? 'bg-[var(--accent-main)] text-white'
                      : 'bg-[var(--text-primary)] text-[var(--bg-primary)] hover:scale-[1.03]'
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? section.copiedEmail : section.copyEmail}</span>
                </button>

                <a
                  id="mailto-email-link"
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-[12.5px] font-semibold text-[var(--text-primary)] no-underline transition-colors hover:border-[var(--accent-main)]"
                >
                  <Mail className="h-3.5 w-3.5 text-[var(--accent-soft)]" />
                  <span>{section.sendEmail}</span>
                </a>
              </div>
            </div>
          </div>

          <div className="relative z-10 border-t border-[var(--border-hairline)] pt-6">
            <div className="mb-3 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--text-muted)]">
              {section.linksLabel}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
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
                    className="group flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-primary)]/70 px-3.5 py-3 text-[12px] font-semibold text-[var(--text-primary)] no-underline transition-all hover:-translate-y-0.5 hover:border-[var(--accent-main)]"
                  >
                    <span className="truncate">{displayLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-soft)]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
