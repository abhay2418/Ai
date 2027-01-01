import { MotionConfig } from 'framer-motion';
import { useCallback, useRef, useState } from 'react';
import { CreativeLab } from './components/CreativeLab';
import { DossierQueryDrawer } from './components/DossierQueryDrawer';
import { Footer } from './components/Footer';
import { HeroStage } from './components/HeroStage';
import { MediaLightbox } from './components/MediaLightbox';
import { NextStopTerminal } from './components/NextStopTerminal';
import { PhotoGallery } from './components/PhotoGallery';
import { ProofShowcase } from './components/ProofShowcase';
import { StorylineStage, type StorylineStageHandle } from './components/StorylineStage';
import { UtilityRail } from './components/UtilityRail';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { uniqueGalleryMedia, type MediaAsset } from './data/media';

function StorylineApp() {
  const storylineRef = useRef<StorylineStageHandle | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    items: MediaAsset[];
    index: number | null;
  }>({ items: uniqueGalleryMedia, index: null });

  const handleJumpToChapter = useCallback((index: number) => {
    storylineRef.current?.jumpToChapter(index);
  }, []);

  const handleOpenLightbox = useCallback((asset: MediaAsset, group?: MediaAsset[]) => {
    const list = group && group.length > 0 ? group : uniqueGalleryMedia;
    const foundIdx = list.findIndex((item) => item.id === asset.id);
    if (foundIdx >= 0) {
      setLightboxState({ items: list, index: foundIdx });
    } else {
      setLightboxState({ items: [asset, ...list], index: 0 });
    }
  }, []);

  return (
    <div id="top" className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      <UtilityRail />

      <main id="main-content">
        <HeroStage
          onJumpToChapter={handleJumpToChapter}
          onOpenLightbox={(asset) => handleOpenLightbox(asset, [asset])}
        />

        <StorylineStage ref={storylineRef} onOpenLightbox={handleOpenLightbox} />

        <ProofShowcase onOpenLightbox={handleOpenLightbox} />

        <PhotoGallery onOpenLightbox={handleOpenLightbox} />

        <CreativeLab onOpenLightbox={handleOpenLightbox} />

        <NextStopTerminal />
      </main>

      <Footer />

      <DossierQueryDrawer />

      <MediaLightbox
        items={lightboxState.items}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChangeIndex={(nextIndex) => setLightboxState((prev) => ({ ...prev, index: nextIndex }))}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <StorylineApp />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
