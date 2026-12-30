export interface ExternalLinkItem {
  label: string;
  url: string;
  enabled: boolean;
  /** Optional localized German label override */
  labelDe?: string;
}

/**
 * Single source of truth for all external links, contact info, and toggles.
 * Flip any link's `enabled` flag to `false` to hide it cleanly across the site.
 */
export const siteConfig = {
  name: 'Abhay Rajak',
  dossierCode: 'AR-26',
  email: 'rajakabhay918@gmail.com',
  baseCoordinates: '49.35° N, 9.14° E',
  railCoordsShort: '49.35° N · DE',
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
      label: 'MatheFoxOfficial',
      url: 'https://youtube.com/@MatheFoxOfficial',
      enabled: true,
    },
    cv: {
      label: 'CV (PDF)',
      labelDe: 'Lebenslauf (PDF)',
      url: '/Abhay_Rajak_CV.pdf',
      enabled: true, // PDF staged in /public/Abhay_Rajak_CV.pdf — flip to false to hide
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
  } satisfies Record<string, ExternalLinkItem>,
} as const;

export type SiteLinkKey = keyof typeof siteConfig.links;
