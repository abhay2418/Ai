import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { MediaAsset } from '../data/media';

interface MediaLightboxProps {
  items: MediaAsset[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function MediaLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: MediaLightboxProps) {
  const { language } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const current = isOpen ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={language === 'de' ? current.titleDe : current.titleEn}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-xl sm:p-8"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0A0D14] shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 text-white">
              <div className="flex min-w-0 items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10.5px] text-white/80">
                  <MapPin className="h-3 w-3 text-[#60A5FA]" />
                  <span>{current.location}</span>
                </span>
                <span className="font-mono text-[11px] text-white/50">{current.date}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono text-[11px] text-white/50 font-tabular">
                  {activeIndex + 1} / {items.length}
                </span>
                <button
                  type="button"
                  id="lightbox-close-btn"
                  onClick={onClose}
                  aria-label="Close lightbox"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/50 p-3 sm:p-6">
              <img
                src={current.lightboxSrc ?? current.src}
                alt={language === 'de' ? current.titleDe : current.titleEn}
                className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
              />

              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
                    className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/20 sm:left-5"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
                    className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/20 sm:right-5"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="border-t border-white/10 px-5 py-3.5 text-center text-[14px] font-medium text-white/90">
              {language === 'de' ? current.titleDe : current.titleEn}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
