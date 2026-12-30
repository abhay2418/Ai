import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

const SECTION_IDS = ['route', 'proof', 'craft', 'next-stop'] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function UtilityRail() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, content } = useLanguage();
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-28% 0px -55% 0px',
        threshold: [0.05, 0.2, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleScrollTopReset = () => {
      if (window.scrollY < 240) {
        setActiveSection(null);
      }
    };
    window.addEventListener('scroll', handleScrollTopReset, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScrollTopReset);
    };
  }, []);

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'route', label: content.nav.route },
    { id: 'proof', label: content.nav.proof },
    { id: 'craft', label: content.nav.craft },
    { id: 'next-stop', label: content.nav.next },
  ];

  const scrollToTarget = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 h-14 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:bg-[var(--text-primary)] focus:px-3 focus:py-1.5 focus:font-mono focus:text-xs focus:text-[var(--bg-primary)]"
      >
        {content.nav.skipToContent}
      </a>

      <div className="container-dossier flex h-full items-center justify-between gap-2 sm:gap-4">
        {/* Left: Identity + live coordinates */}
        <a
          href="#top"
          id="nav-brand-link"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="group flex shrink-0 items-center gap-2 text-[var(--text-primary)] no-underline sm:gap-2.5"
        >
          <span className="whitespace-nowrap font-sans text-[11px] font-semibold uppercase tracking-[0.13em] sm:text-[12px] sm:tracking-[0.16em]">
            {siteConfig.name}
          </span>
          <span
            className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--status-live)]"
            aria-hidden="true"
          />
          <span className="hidden whitespace-nowrap font-mono text-[11px] tracking-[0.06em] text-[var(--text-muted)] sm:inline">
            {siteConfig.railCoordsShort}
          </span>
        </a>

        {/* Center: Monospace route anchors (Desktop) */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex lg:gap-8"
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToTarget(item.id);
                }}
                className={`relative py-1 font-mono text-[11px] tracking-[0.1em] transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[17px] h-[2px] transition-opacity ${
                    isActive ? 'bg-[var(--accent-red)] opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Segmented EN/DE toggle, Theme toggle, Contact button */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* Segmented EN / DE control */}
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex h-8 items-center border border-[var(--border-hairline)] bg-[var(--bg-primary)] p-[2px]"
          >
            <button
              type="button"
              id="lang-toggle-en"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`h-full px-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] transition-colors cursor-pointer sm:px-2 sm:text-[11px] ${
                language === 'en'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              id="lang-toggle-de"
              onClick={() => setLanguage('de')}
              aria-pressed={language === 'de'}
              className={`h-full px-1.5 font-mono text-[10.5px] font-medium tracking-[0.06em] transition-colors cursor-pointer sm:px-2 sm:text-[11px] ${
                language === 'de'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              DE
            </button>
          </div>

          {/* Minimal Light / Dark toggle */}
          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'light' ? content.nav.toggleThemeDark : content.nav.toggleThemeLight
            }
            title={
              theme === 'light' ? content.nav.toggleThemeDark : content.nav.toggleThemeLight
            }
            className="inline-flex h-8 w-8 items-center justify-center border border-[var(--border-hairline)] text-[var(--text-secondary)] transition-colors hover:border-[var(--text-primary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            {theme === 'light' ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
          </button>

          {/* Subtle architectural Contact button */}
          <button
            type="button"
            id="nav-contact-btn"
            onClick={() => scrollToTarget('next-stop')}
            className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 font-mono text-[10.5px] font-medium tracking-[0.06em] text-[var(--text-primary)] transition-colors hover:border-[var(--text-primary)] hover:bg-[var(--text-primary)] hover:text-[var(--bg-primary)] cursor-pointer sm:px-3 sm:text-[11px] sm:tracking-[0.08em]"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 bg-[var(--accent-red)]"
              aria-hidden="true"
            />
            <span>{content.nav.contact}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
