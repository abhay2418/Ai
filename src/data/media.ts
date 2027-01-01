export type GalleryCategory = 'all' | 'hackathons' | 'jena' | 'industry' | 'paris';

export interface MediaAsset {
  id: string;
  src: string;
  /** Optional full uncut high-res version exclusively for the full-screen Lightbox */
  lightboxSrc?: string;
  titleEn: string;
  titleDe: string;
  location: string;
  date: string;
  category: Exclude<GalleryCategory, 'all'>;
  /** Optional CSS object-position to keep key subject centered cleanly when filling frames */
  objectPosition?: string;
}

export const mediaCatalog = {
  /* --- Identity Avatar --- */
  abhayAvatar: {
    id: 'abhay-avatar',
    src: '/media/abhay-avatar.webp',
    titleEn: 'Abhay Rajak',
    titleDe: 'Abhay Rajak',
    location: 'Germany',
    date: '2026',
    category: 'industry',
  },

  /* --- Chapter 01: Purulia, IIT Madras & IIT Bombay --- */
  iitmCertificate: {
    id: 'iitm-certificate',
    src: '/media/iitm-certificate.webp',
    titleEn: 'IIT Madras — Foundational Level in Programming & Data Science',
    titleDe: 'IIT Madras — Foundational Level in Programming & Data Science',
    location: 'IIT Madras (BS)',
    date: '15.09.2025',
    category: 'jena',
    objectPosition: '50% 42%',
  },
  iitbGate: {
    id: 'iitb-gate',
    src: '/media/iitb-gate.webp',
    titleEn: 'IIT Bombay — Victor Menezes Convention Centre',
    titleDe: 'IIT Bombay — Victor Menezes Convention Centre',
    location: 'Mumbai, IN',
    date: '2024',
    category: 'jena',
    objectPosition: '50% 24%',
  },
  conferenceLecture: {
    id: 'conference-lecture',
    src: '/media/conference-lecture.webp',
    titleEn: 'Hands-On Python & Data Science Conference Session',
    titleDe: 'Python- & Data-Science-Konferenz-Session',
    location: 'India',
    date: 'OCT 2024',
    category: 'jena',
    objectPosition: '50% 55%',
  },
  puruliaGermanVocab: {
    id: 'purulia-german-vocab',
    src: '/media/purulia-german-vocab.webp',
    titleEn: 'Home Desk in Purulia — Daily Handwritten German Vocabulary',
    titleDe: 'Schreibtisch in Purulia — Handgeschriebene Deutsch-Vokabeln',
    location: 'Purulia, IN',
    date: '2024',
    category: 'jena',
    objectPosition: '50% 52%',
  },

  /* --- Chapter 02: Jena Studienkolleg --- */
  jenaUrkunde: {
    id: 'jena-urkunde',
    src: '/media/jena-urkunde-card.webp',
    lightboxSrc: '/media/jena-urkunde.webp',
    titleEn: 'Best Student of the Year — Official Urkunde (EAH Jena)',
    titleDe: 'Urkunde — Bester Studierender (EAH Jena)',
    location: 'Jena, DE',
    date: '09.01.2026',
    category: 'jena',
    objectPosition: '50% 48%',
  },
  jenaCeremony: {
    id: 'jena-ceremony',
    src: '/media/jena-ceremony.webp',
    titleEn: 'FSP Award Ceremony at Studienkolleg Jena',
    titleDe: 'FSP-Zeugnisvergabe am Studienkolleg Jena',
    location: 'Jena, DE',
    date: 'JAN 2026',
    category: 'jena',
    objectPosition: '50% 30%',
  },
  jenaHills: {
    id: 'jena-hills',
    src: '/media/jena-hills.webp',
    titleEn: 'Autumn over Jena Hills',
    titleDe: 'Herbst über den Jenaer Hügeln',
    location: 'Jena, DE',
    date: 'OCT 2025',
    category: 'jena',
  },

  /* --- Chapter 03: Mosbach & SAF-HOLLAND --- */
  safDesk: {
    id: 'saf-desk',
    src: '/media/saf-desk.webp',
    titleEn: 'SAF-HOLLAND Dual-Monitor Power Apps Workstation',
    titleDe: 'SAF-HOLLAND Power-Apps-Arbeitsplatz',
    location: 'Bessenbach, DE',
    date: 'AUG 2026',
    category: 'industry',
    objectPosition: '50% 50%',
  },
  sapBadge: {
    id: 'sap-badge',
    src: '/media/sap-badge.webp',
    titleEn: 'SAP Walldorf Visitor Pass — SAF-HOLLAND',
    titleDe: 'SAP Walldorf Ausweis — SAF-HOLLAND',
    location: 'Walldorf, DE',
    date: 'SEP 2026',
    category: 'industry',
    objectPosition: '50% 42%',
  },
  safLobby: {
    id: 'saf-lobby',
    src: '/media/saf-lobby.webp',
    titleEn: 'SAF-HOLLAND Group Headquarters Lobby',
    titleDe: 'SAF-HOLLAND Group Foyer',
    location: 'Bessenbach, DE',
    date: 'AUG 2026',
    category: 'industry',
  },

  /* --- Chapter 04: Karlsruhe & Paris --- */
  tetherScreen: {
    id: 'tether-screen',
    src: '/media/tether-screen.webp',
    titleEn: 'TETHER — Chapter One: The Loop (Live Game Screen)',
    titleDe: 'TETHER — Chapter One: The Loop (Live-Screen)',
    location: 'Karlsruhe, DE',
    date: 'NOV 2026',
    category: 'hackathons',
  },
  tetherWinners: {
    id: 'tether-winners',
    src: '/media/tether-winners.webp',
    titleEn: 'THE_BUGFATHERS — Best Use of ElevenLabs (Hack Ops)',
    titleDe: 'THE_BUGFATHERS — Best Use of ElevenLabs (Hack Ops)',
    location: 'Karlsruhe, DE',
    date: 'NOV 2026',
    category: 'hackathons',
    objectPosition: '50% 38%',
  },
  tetherPitch: {
    id: 'tether-pitch',
    src: '/media/tether-pitch.webp',
    titleEn: 'Pitching Tether Live at Hack Ops Karlsruhe',
    titleDe: 'Live-Pitch von Tether bei Hack Ops Karlsruhe',
    location: 'Karlsruhe, DE',
    date: 'NOV 2026',
    category: 'hackathons',
    objectPosition: '50% 36%',
  },
  edthTacticalUi: {
    id: 'edth-tactical-ui',
    src: '/media/edth-tactical-ui.webp',
    titleEn: 'Voice-to-Map — Live Paris Eiffel Tower MGRS Radar UI',
    titleDe: 'Voice-to-Map — Live Paris Eiffelturm MGRS-Radar-UI',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
  },
  edthVoiceSlide: {
    id: 'edth-voice-slide',
    src: '/media/edth-voice-slide.webp',
    titleEn: 'Voice-to-Map Stage Presentation at EDTH Paris',
    titleDe: 'Voice-to-Map Bühnenpräsentation beim EDTH Paris',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
  },
  edthDemoPitch: {
    id: 'edth-demo-pitch',
    src: '/media/edth-demo-pitch.webp',
    titleEn: 'EDTH Paris Top-5 Finalist Jury Pitch',
    titleDe: 'EDTH Paris Top-5 Finalisten-Pitch vor der Jury',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
    objectPosition: '50% 35%',
  },

  /* --- Creative Lab Assets --- */
  mathefoxAnalytics: {
    id: 'mathefox-analytics',
    src: '/media/mathefox-analytics.webp',
    titleEn: 'Abitur Math Channel — 14,381 Views in 28 Days (Past Contribution)',
    titleDe: 'Abitur-Mathe-Kanal — 14.381 Aufrufe in 28 Tagen (Frühere Mitarbeit)',
    location: 'YouTube DE',
    date: 'DEC 2025',
    category: 'jena',
    objectPosition: '50% 28%',
  },
  davinciStudio: {
    id: 'davinci-studio',
    src: '/media/davinci-studio.webp',
    titleEn: 'DaVinci Resolve Studio — PARIS_SUITS_REEL_FINAL Node Graph',
    titleDe: 'DaVinci Resolve Studio — PARIS_SUITS_REEL_FINAL Node-Graph',
    location: 'DaVinci Resolve 19',
    date: '2026',
    category: 'paris',
  },

  /* --- Unique Behind-the-Scenes Motion Ribbon Assets (ZERO overlap with sections above) --- */
  sapHackathonIndoor: {
    id: 'sap-hackathon-indoor',
    src: '/media/sap-hackathon-indoor.webp',
    titleEn: 'Hackathon@SAP Team',
    titleDe: 'Hackathon@SAP Team',
    location: 'Walldorf, DE',
    date: 'SEP 2025',
    category: 'hackathons',
  },
  sapExteriorGroup: {
    id: 'sap-exterior-group',
    src: '/media/sap-exterior-group.webp',
    titleEn: 'SAP Campus Building 7 Cohort',
    titleDe: 'SAP Campus Gebäude 7 Gruppe',
    location: 'Walldorf, DE',
    date: 'SEP 2025',
    category: 'industry',
  },
  wattStage: {
    id: 'watt-stage',
    src: '/media/watt-stage.webp',
    titleEn: 'WATT THE HACK — Energy & AI Stage',
    titleDe: 'WATT THE HACK — Energy & AI Bühne',
    location: 'Munich, DE',
    date: 'OCT 2026',
    category: 'hackathons',
  },
  wattAtrium: {
    id: 'watt-atrium',
    src: '/media/watt-atrium.webp',
    titleEn: 'WATT THE HACK — Builder Atrium',
    titleDe: 'WATT THE HACK — Builder-Atrium',
    location: 'Munich, DE',
    date: 'OCT 2026',
    category: 'hackathons',
  },
  candidMentoring: {
    id: 'candid-mentoring',
    src: '/media/candid-mentoring.webp',
    titleEn: 'Late-Night AI Agent Architecture Session',
    titleDe: 'Spätabendliche AI-Agent-Session',
    location: 'Germany',
    date: 'NOV 2026',
    category: 'hackathons',
  },
  edthTeamSelfie: {
    id: 'edth-team-selfie',
    src: '/media/edth-team-selfie.webp',
    titleEn: 'EDTH Paris Builder Team',
    titleDe: 'EDTH Paris Builder-Team',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
    objectPosition: '50% 25%',
  },
  edthStagePitch: {
    id: 'edth-stage-pitch',
    src: '/media/edth-stage-pitch.webp',
    titleEn: 'European Defence Tech Hackathon Stage',
    titleDe: 'European Defence Tech Hackathon Bühne',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
  },
  edthDroneSim: {
    id: 'edth-drone-sim',
    src: '/media/edth-drone-sim.webp',
    titleEn: 'Drone Controller & 3D Field Simulation',
    titleDe: 'Drohnen-Controller & 3D-Simulation',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
  },
  edthThermal: {
    id: 'edth-thermal',
    src: '/media/edth-thermal.webp',
    titleEn: 'Thermal IR Sensor Testing at EDTH',
    titleDe: 'Wärmebild-Sensortest beim EDTH',
    location: 'Paris, FR',
    date: 'NOV 2026',
    category: 'paris',
  },
  jentower: {
    id: 'jentower',
    src: '/media/jentower.webp',
    titleEn: 'JenTower — First Winter in Thuringia',
    titleDe: 'JenTower — Erster Winter in Thüringen',
    location: 'Jena, DE',
    date: 'FEB 2026',
    category: 'jena',
  },
  chalkboardVectors: {
    id: 'chalkboard-vectors',
    src: '/media/chalkboard-vectors.webp',
    titleEn: 'German Vector Geometry Chalkboard',
    titleDe: 'Vektorgeometrie an der Tafel (T-Kurs)',
    location: 'Jena, DE',
    date: 'NOV 2025',
    category: 'jena',
  },
  studyDesk: {
    id: 'study-desk',
    src: '/media/study-desk.webp',
    titleEn: 'Deep Work Study Setup',
    titleDe: 'Schreibtisch & Lern-Setup',
    location: 'Germany',
    date: 'MAY 2026',
    category: 'jena',
  },
} as const satisfies Record<string, MediaAsset>;

export type MediaId = keyof typeof mediaCatalog;

/**
 * Strictly 12 UNIQUE behind-the-scenes photos (6 per ribbon row).
 * Zero repetition with Hero, Storyline, Showcase, or Creative Lab.
 */
export const uniqueGalleryMedia: MediaAsset[] = [
  mediaCatalog.sapHackathonIndoor,
  mediaCatalog.wattAtrium,
  mediaCatalog.edthTeamSelfie,
  mediaCatalog.edthDroneSim,
  mediaCatalog.candidMentoring,
  mediaCatalog.jentower,
  mediaCatalog.wattStage,
  mediaCatalog.edthStagePitch,
  mediaCatalog.edthThermal,
  mediaCatalog.sapExteriorGroup,
  mediaCatalog.chalkboardVectors,
  mediaCatalog.studyDesk,
];
