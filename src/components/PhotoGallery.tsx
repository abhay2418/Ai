import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Maximize2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { uniqueGalleryMedia, type GalleryCategory, type MediaAsset } from '../data/media';

interface PhotoGalleryProps {
  onOpenLightbox: (asset: MediaAsset, group?: MediaAsset[]) => void;
}

export function PhotoGallery({ onOpenLightbox }: PhotoGalleryProps) {
  const { language, content } = useLanguage();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const g = content.gallery;

  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Smooth opposing horizontal scroll parallax across the compact motion ribbon
  const rowOneX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [28, -120]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [-120, 28]);

  const filtered =
    activeCategory === 'all'
      ? uniqueGalleryMedia
      : uniqueGalleryMedia.filter((item) => item.category === activeCategory);

  const splitPoint = Math.ceil(filtered.length / 2);
  const rowOne = filtered.slice(0, splitPoint);
  const rowTwo = filtered.slice(splitPoint);

  const renderCard = (item: MediaAsset) => {
    const title = language === 'de' ? item.titleDe : item.titleEn;
    return (
      <motion.button
        key={item.id}
        type="button"
        whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        onClick={() => onOpenLightbox(item, filtered)}
        className="group relative w-[205px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[#0B0E17] text-left shadow-md transition-colors hover:border-[var(--accent-main)] sm:w-[236px]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden">
          <img
            src={item.src}
            alt={title}
            loading="lazy"
            style={{ objectPosition: item.objectPosition ?? 'center' }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/30 to-transparent opacity-90 transition-opacity group-hover:opacity-100" />

        <span
          aria-hidden="true"
          className="absolute right-2.5 top-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100"
        >
          <Maximize2 className="h-3 w-3" />
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3 text-white">
          <div className="flex items-center justify-between gap-2 font-mono text-[9px] text-white/75">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-2.5 w-2.5 text-[#60A5FA]" />
              <span>{item.location}</span>
            </span>
            <span>{item.date}</span>
          </div>
          <div className="mt-0.5 line-clamp-1 text-[12px] font-semibold leading-snug text-white">
            {title}
          </div>
        </div>
      </motion.button>
    );
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="relative scroll-mt-14 overflow-hidden border-t border-[var(--border-hairline)] py-16 sm:py-20"
    >
      {/* Subtle Monotone Cobalt Atmospheric Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 45%, rgba(59, 130, 246, 0.14), transparent 70%)',
        }}
      />

      <div className="container-stage relative z-10">
        {/* Compact Header (NO Full Grid button — Motion Ribbon only) */}
        <div className="pb-6">
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--accent-soft)]">
            {g.eyebrow}
          </span>
          <h2
            id="gallery-heading"
            className="mt-2 text-[32px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)] sm:text-[42px]"
          >
            {g.title}
          </h2>
          <p className="mt-2 max-w-[50ch] text-[14.5px] text-[var(--text-secondary)]">
            {g.subtitle}
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-7 flex flex-wrap items-center gap-1.5">
          {g.filters.map((f) => {
            const isSelected = activeCategory === f.id;
            return (
              <button
                key={f.id}
                id={`gallery-filter-${f.id}`}
                type="button"
                onClick={() => setActiveCategory(f.id)}
                className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[11.5px] font-semibold transition-all ${
                  isSelected
                    ? 'border-[var(--text-primary)] bg-[var(--text-primary)] text-[var(--bg-primary)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {f.label}
              </button>
            );
          })}
          <span className="ml-auto hidden font-mono text-[10.5px] text-[var(--text-muted)] sm:inline font-tabular">
            {filtered.length} UNIQUE FRAMES
          </span>
        </div>
      </div>

      {/* Compact Motion Ribbon Only (12 Unique Smaller Frames across 2 Rows) */}
      <div className="relative z-10 space-y-3.5">
        <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <motion.div style={{ x: rowOneX }} className="flex w-max gap-3.5 px-5 sm:px-12">
            {rowOne.map((item) => renderCard(item))}
          </motion.div>
        </div>

        {rowTwo.length > 0 && (
          <div className="overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <motion.div style={{ x: rowTwoX }} className="flex w-max gap-3.5 px-5 sm:px-12">
              {rowTwo.map((item) => renderCard(item))}
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}
