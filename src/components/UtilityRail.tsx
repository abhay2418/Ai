import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { siteConfig } from '../config/siteConfig';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { mediaCatalog } from '../data/media';

const SECTION_IDS = ['route', 'proof', 'gallery', 'craft'] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function UtilityRail() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return;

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
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.45] }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopReset = () => {
      if (window.scrollY < 260) setActiveSection(null);
    };
    window.addEventListener('scroll', handleTopReset, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleTopReset);
    };
  }, []);

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'route', label: content.nav.story },
    { id: 'proof', label: content.nav.projects },
    { id: 'gallery', label: content.nav.gallery },
    { id: 'craft', label: content.nav.lab },
  ];

  const scrollToTarget = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[var(--bg-primary)]/82 backdrop-blur-xl">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-full focus:bg-[var(--text-primary)] focus:px-4 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-[var(--bg-primary)]"
      >
        {content.nav.skipToContent}
      </a>

      <div className="container-stage flex h-14 items-center justify-between gap-3">
        {/* Left: Compact Circular Avatar + Name (NO coordinates) */}
        <a
          href="#top"
          id="nav-brand-link"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection(null);
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
          }}
          className="group flex shrink-0 items-center gap-2.5 text-[var(--text-primary)] no-underline"
        >
          <img
            src={mediaCatalog.abhayAvatar.src}
            alt={siteConfig.name}
            className="h-8 w-8 rounded-full border border-[var(--border-strong)] object-cover transition-transform group-hover:scale-105"
          />
          <span className="text-[13.5px] font-bold tracking-[-0.015em] text-[var(--text-primary)]">
            {siteConfig.name}
          </span>
        </a>

        {/* Center: Floating Pill Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-1 backdrop-blur-md md:flex"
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
                className={`relative rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors ${
                  isActive
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-sm"
                  />
                )}
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right: EN/DE + Theme + Contact Pill */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex h-8 items-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-0.5"
          >
            <button
              type="button"
              id="lang-toggle-en"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              className={`h-full cursor-pointer rounded-full px-2.5 font-mono text-[10.5px] font-semibold transition-all ${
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
              className={`h-full cursor-pointer rounded-full px-2.5 font-mono text-[10.5px] font-semibold transition-all ${
                language === 'de'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-primary)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              DE
            </button>
          </div>

          <button
            type="button"
            id="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark' ? content.nav.toggleThemeLight : content.nav.toggleThemeDark
            }
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            {theme === 'dark' ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            id="nav-contact-btn"
            onClick={() => scrollToTarget('next-stop')}
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--text-primary)] px-3.5 text-[12px] font-semibold text-[var(--bg-primary)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>{content.nav.contact}</span>
          </button>

          <button
            type="button"
            id="mobile-menu-btn"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={content.nav.menuLabel}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Cohesive Duotone Cobalt Scroll Progress Hairline */}
      <div className="relative h-[2px] w-full overflow-hidden bg-transparent" aria-hidden="true">
        <motion.div
          style={{
            scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress,
            transformOrigin: 'left',
          }}
          className="h-full w-full bg-gradient-to-r from-[#1D4ED8] via-[#3B82F6] to-[#93C5FD]"
        />
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            aria-label="Mobile navigation"
            initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden border-t border-[var(--border-hairline)] bg-[var(--bg-elevated)] md:hidden"
          >
            <div className="container-stage grid grid-cols-2 gap-2 py-3">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToTarget(item.id)}
                  className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left text-[13px] font-semibold transition-colors ${
                    activeSection === item.id
                      ? 'border-[var(--accent-main)] bg-[var(--accent-main)]/15 text-[var(--text-primary)]'
                      : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
