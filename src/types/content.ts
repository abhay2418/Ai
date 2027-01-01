import type { SiteLinkKey } from '../config/siteConfig';
import type { MediaId } from '../data/media';

export type Language = 'en' | 'de';

export type DuotoneShade = 's1' | 's2' | 's3' | 's4';

export type ProofCategory = 'all' | 'systems' | 'track' | 'education';

export interface HeroDeckCard {
  id: string;
  mediaId: MediaId;
  stopCode: string;
  station: string;
  status: string;
  shade: DuotoneShade;
  badge: string;
  caption: string;
  chapterIndex: number;
}

export interface MarginNote {
  label: string;
  text: string;
}

export interface ChapterSignal {
  metric: string;
  label: string;
}

export interface StoryChapter {
  id: string;
  stopNumber: string;
  shortCode: string;
  routeCode: string;
  locationLabel: string;
  timeframe: string;
  shade: DuotoneShade;
  badge: string;
  heading: string;
  takeaway: string;
  signals: ChapterSignal[];
  photos: {
    mediaId: MediaId;
    tag: string;
    stepNote: string;
  }[];
  paragraphs: string[];
  marginNotes: MarginNote[];
  funnelSteps?: { count: string; label: string; percent: number; highlight?: boolean }[];
  prepTracks?: { label: string; status: string; percent: number; accent?: boolean }[];
}

export interface ShowcaseSlide {
  id: string;
  variant: 'voice-to-map' | 'tether' | 'study-hub' | 'saf-holland';
  tag: string;
  title: string;
  award: string;
  summary: string;
  shade: DuotoneShade;
  stack: string[];
  photos: { mediaId: MediaId; label: string }[];
  linkKey?: SiteLinkKey;
  linkLabel?: string;
}

export interface ProofRowItem {
  id: string;
  year: string;
  title: string;
  type: string;
  category: Exclude<ProofCategory, 'all'>;
  outcome: string;
  summary: string;
  roleNote?: string;
  stack: string[];
  linkKey?: SiteLinkKey;
  linkLabel?: string;
}

export interface DossierQueryItem {
  id: string;
  chip: string;
  keywords: string[];
  tag: string;
  headline: string;
  answer: string;
  metric: string;
  targetId?: string;
  linkKey?: SiteLinkKey;
  linkLabel?: string;
}

export interface SiteContent {
  meta: {
    pageTitle: string;
  };
  nav: {
    story: string;
    projects: string;
    gallery: string;
    lab: string;
    contact: string;
    menuLabel: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    skipToContent: string;
  };
  hero: {
    statusPill: string;
    headlineStart: string;
    headlineAccent: string;
    headlineEnd: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    deckHint: string;
    nextCardLabel: string;
    openChapterLabel: string;
    kpis: {
      value: string;
      label: string;
      shade: DuotoneShade;
      linkKey?: SiteLinkKey;
    }[];
    deckCards: HeroDeckCard[];
  };
  storyline: {
    eyebrow: string;
    title: string;
    scrollHint: string;
    openNoteLabel: string;
    closeNoteLabel: string;
    enlargeLabel: string;
    chapters: StoryChapter[];
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pauseLabel: string;
    playLabel: string;
    slides: ShowcaseSlide[];
    ledgerTitle: string;
    filters: { id: ProofCategory; label: string }[];
    columns: {
      year: string;
      title: string;
      type: string;
      outcome: string;
    };
    summaryLabel: string;
    stackLabel: string;
    roleLabel: string;
    openLinkLabel: string;
    rows: ProofRowItem[];
  };
  gallery: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: 'all' | 'hackathons' | 'jena' | 'industry' | 'paris'; label: string }[];
  };
  lab: {
    eyebrow: string;
    title: string;
    subtitle: string;
    matheFox: {
      tag: string;
      title: string;
      caption: string;
      attribution: string;
      tabAnalytics: string;
      tabGraph: string;
      analyticsMetric: string;
      modes: {
        id: 'analysis' | 'vektoren' | 'stochastik';
        num: string;
        label: string;
        formula: string;
      }[];
      cta: string;
    };
    editing: {
      tag: string;
      title: string;
      caption: string;
      playLabel: string;
      pauseLabel: string;
      gradeModes: {
        id: 'log' | 'rec709' | 'cinema';
        label: string;
        note: string;
      }[];
      clips: {
        label: string;
        start: number;
        end: number;
      }[];
      footerMeta: string;
    };
  };
  nextStop: {
    stationTag: string;
    localTimeLabel: string;
    headline: string;
    body: string;
    contactLabel: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    linksLabel: string;
  };
  dossierQuery: {
    fabLabel: string;
    header: string;
    subtitle: string;
    searchPlaceholder: string;
    emptyState: string;
    jumpLabel: string;
    closeLabel: string;
    items: DossierQueryItem[];
  };
  footer: {
    location: string;
    colophon: string;
    backToTop: string;
  };
}
