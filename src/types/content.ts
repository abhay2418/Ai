import type { SiteLinkKey } from '../config/siteConfig';

export type Language = 'en' | 'de';

export type ArtifactVariant =
  | 'prep-timeline'
  | 'jena-citation'
  | 'application-funnel'
  | 'sprint-stubs';

export interface SplitFlapStop {
  id: string;
  routeCode: string;
  station: string;
  status: string;
  pillLabel: string;
  targetId: string;
}

export interface MarginNote {
  label: string;
  text: string;
}

export interface ChapterContent {
  id: string;
  stopNumber: string;
  routeCode: string;
  locationLabel: string;
  coordinates: string;
  timeframe: string;
  heading: string;
  paragraphs: string[];
  artifactVariant: ArtifactVariant;
  marginNotes: MarginNote[];
}

export interface ProofRowItem {
  id: string;
  year: string;
  title: string;
  type: string;
  outcome: string;
  summary: string;
  roleNote?: string;
  stack: string[];
  linkKey?: SiteLinkKey;
  linkLabel?: string;
}

export interface RouteNodeItem {
  code: string;
  city: string;
  note: string;
  active?: boolean;
}

export interface ArtifactCopy {
  prepTimeline: {
    header: string;
    subtitle: string;
    trackParallelLabel: string;
    milestones: {
      date: string;
      title: string;
      detail: string;
      highlight?: boolean;
    }[];
  };
  jenaCitation: {
    classification: string;
    institution: string;
    awardTitle: string;
    dateStamp: string;
    subtitle: string;
    meta: { label: string; value: string }[];
  };
  applicationFunnel: {
    header: string;
    subtitle: string;
    steps: {
      count: string;
      label: string;
      detail: string;
      percent: number;
      highlight?: boolean;
    }[];
    shippedLabel: string;
    shippedTitle: string;
    shippedMeta: string;
  };
  sprintStubs: {
    header: string;
    stubs: {
      routeHeader: string;
      event: string;
      projectLabel: string;
      project: string;
      techNote: string;
      badge: string;
    }[];
  };
}

export interface SiteContent {
  meta: {
    pageTitle: string;
    dossierHeader: string;
  };
  nav: {
    route: string;
    proof: string;
    craft: string;
    next: string;
    contact: string;
    toggleThemeLight: string;
    toggleThemeDark: string;
    skipToContent: string;
  };
  hero: {
    headline: string;
    intro: string;
    keyFacts: {
      label: string;
      value: string;
      linkKey?: SiteLinkKey;
    }[];
    board: {
      colRoute: string;
      colStation: string;
      colStatus: string;
      advanceHint: string;
      jumpHint: string;
      stops: SplitFlapStop[];
    };
    identityCard: {
      header: string;
      statusLabel: string;
      schematicCaption: string;
      nodes: RouteNodeItem[];
      nextNodeLabel: string;
      metadata: {
        label: string;
        value: string;
      }[];
      footerCode: string;
    };
  };
  transitLog: {
    sectionLabel: string;
    sectionTitle: string;
    sectionLead: string;
    spineLabel: string;
    marginPrefix: string;
    chapters: ChapterContent[];
    artifacts: ArtifactCopy;
  };
  proofIndex: {
    sectionLabel: string;
    sectionTitle: string;
    sectionLead: string;
    columns: {
      year: string;
      title: string;
      type: string;
      outcome: string;
      expand: string;
    };
    summaryLabel: string;
    stackLabel: string;
    roleLabel: string;
    openLinkLabel: string;
    rows: ProofRowItem[];
  };
  offDuty: {
    sectionLabel: string;
    sectionTitle: string;
    sectionLead: string;
    matheFox: {
      tag: string;
      title: string;
      body: string;
      footerMeta: string;
      cta: string;
    };
    editing: {
      tag: string;
      title: string;
      body: string;
      timelineHeader: string;
      tracks: {
        code: string;
        label: string;
      }[];
      footerMeta: string;
    };
  };
  nextStop: {
    stationTag: string;
    headline: string;
    body: string;
    contactLabel: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    linksLabel: string;
  };
  footer: {
    location: string;
    colophon: string;
    backToTop: string;
  };
}
