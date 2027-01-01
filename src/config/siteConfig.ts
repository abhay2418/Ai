export interface ExternalLinkItem {
  label: string;
  url: string;
  enabled: boolean;
  /** Optional localized German label override */
  labelDe?: string;
}

/**
 * Single source of truth for all external links, contact info, and toggles.
 */
export const siteConfig = {
  name: 'Abhay Rajak',
  dossierCode: 'AR-26',
  email: 'rajakabhay918@gmail.com',
  links: {
    linkedin: {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/abhay-rajak-83432621a',
      enabled: true,
    },
    github: {
      label: 'GitHub',
      url: 'https://github.com/abhay2418',
      enabled: true,
    },
    youtube: {
      label: 'MatheFox',
      url: 'https://youtube.com/@mathefoxx',
      enabled: false,
    },
    cv: {
      label: 'CV (PDF)',
      labelDe: 'Lebenslauf (PDF)',
      url: '/Abhay_Rajak_CV.pdf',
      enabled: true,
    },
    safHolland: {
      label: 'SAF-HOLLAND',
      url: 'https://www.safholland.com',
      enabled: true,
    },
    studyHub: {
      label: 'DHBW Study Hub',
      url: 'https://dhbw-study-hub.vercel.app',
      enabled: true,
    },
    voiceToMap: {
      label: 'Voice-to-Map',
      url: 'https://edth-freeteam.onrender.com',
      enabled: true,
    },
  } satisfies Record<string, ExternalLinkItem>,
} as const;

export type SiteLinkKey = keyof typeof siteConfig.links;
