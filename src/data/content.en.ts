import type { SiteContent } from '../types/content';

export const contentEn: SiteContent = {
  meta: {
    pageTitle: 'Abhay Rajak — The Transit Log & Editorial Dossier',
    dossierHeader: 'DOSSIER NO. 01 // APPLIED AI & DATA SCIENCE // INDIA → GERMANY',
  },
  nav: {
    route: '01 ROUTE',
    proof: '02 PROOF',
    craft: '03 CRAFT',
    next: '04 NEXT',
    contact: 'Contact',
    toggleThemeLight: 'Switch to Editorial Light theme',
    toggleThemeDark: 'Switch to Matte Dark theme',
    skipToContent: 'Skip to main content',
  },
  hero: {
    headline: 'Step by step, from a small town in West Bengal to building applied AI in Germany.',
    intro:
      'Data Science & AI Dual Student at DHBW Mosbach and SAF-HOLLAND. No shortcuts and no agency playbook—just steady upgrades across languages, German technical curricula, and 48-hour European hackathon sprints.',
    keyFacts: [
      {
        label: 'CURRENT',
        value: 'Dual Student · SAF-HOLLAND',
        linkKey: 'safHolland',
      },
      {
        label: 'ACADEMIC',
        value: 'B.Sc. Data Science & AI · DHBW Mosbach',
      },
      {
        label: 'SIGNAL',
        value: "Best Student Jena '26 · Top-5 EDTH Paris",
      },
    ],
    board: {
      colRoute: 'ROUTE',
      colStation: 'ORIGIN → STATION',
      colStatus: 'STATUS',
      advanceHint: 'CLICK BOARD TO CYCLE',
      jumpHint: 'SELECT STOP TO JUMP',
      stops: [
        {
          id: 'purulia',
          routeCode: '01',
          station: 'PURULIA, IN',
          status: 'FOUNDATION',
          pillLabel: '01 PURULIA',
          targetId: 'stop-01',
        },
        {
          id: 'jena',
          routeCode: '02',
          station: 'JENA, DE',
          status: 'BEST STUDENT',
          pillLabel: '02 JENA',
          targetId: 'stop-02',
        },
        {
          id: 'mosbach',
          routeCode: '03',
          station: 'MOSBACH, DE',
          status: 'DUAL TRACK',
          pillLabel: '03 MOSBACH',
          targetId: 'stop-03',
        },
        {
          id: 'karlsruhe',
          routeCode: '04',
          station: 'KARLSRUHE, DE',
          status: 'BEST AI AWARD',
          pillLabel: '04 KARLSRUHE',
          targetId: 'stop-04',
        },
        {
          id: 'paris',
          routeCode: '05',
          station: 'PARIS, FR',
          status: 'TOP-5 FINALIST',
          pillLabel: '05 PARIS',
          targetId: 'stop-04',
        },
        {
          id: 'next',
          routeCode: '06',
          station: 'NÄCHSTER HALT',
          status: 'IN TRANSIT',
          pillLabel: '06 NÄCHSTER HALT',
          targetId: 'next-stop',
        },
      ],
    },
    identityCard: {
      header: 'PASSENGER DOSSIER // AR-26',
      statusLabel: 'ACTIVE',
      schematicCaption: 'SCHEMATIC LINE // 2024 — PRESENT',
      nodes: [
        { code: 'PRR', city: 'Purulia, IN', note: 'Schooling, IITM & German B1' },
        { code: 'JNA', city: 'Jena, DE', note: 'Studienkolleg · Best Student' },
        { code: 'MOS', city: 'Mosbach, DE', note: 'DHBW × SAF-HOLLAND Dual Track', active: true },
        { code: 'KAE', city: 'Karlsruhe, DE', note: 'Hack Ops · Best Use of AI' },
        { code: 'PAR', city: 'Paris, FR', note: 'EDTH · Top-5 Jury Finalist' },
      ],
      nextNodeLabel: 'NEXT',
      metadata: [
        { label: 'BASE', value: 'Mosbach / Bessenbach, DE' },
        { label: 'TRACK', value: 'Data Science & AI' },
        { label: 'LANGUAGES', value: 'EN · DE (C1) · HI' },
        { label: 'ORIGIN', value: 'Purulia, West Bengal' },
      ],
      footerCode: 'VERIFIED RECORD // 49.35° N, 9.14° E',
    },
  },
  transitLog: {
    sectionLabel: '01 // THE TRANSIT LOG',
    sectionTitle: 'Four stops, documented without gloss.',
    sectionLead:
      'Every station below marks a concrete shift in environment, language, or technical bar—paired with the unedited notes beside it.',
    spineLabel: 'ROUTE PROGRESS',
    marginPrefix: 'MARGIN NOTE',
    chapters: [
      {
        id: 'stop-01',
        stopNumber: 'STOP 01',
        routeCode: 'PRR → MAA',
        locationLabel: 'Purulia, West Bengal',
        coordinates: '23.33° N, 86.36° E',
        timeframe: 'UP TO DEC 2024',
        heading: 'Starting Where Nobody Talks About Germany',
        paragraphs: [
          'I grew up and completed my entire schooling—from nursery through twelfth grade—in Purulia, a small town in West Bengal where studying in Germany is rarely part of the conversation. There was no established local pipeline or consultant blueprint; everything from university requirements to visa paperwork had to be researched and assembled piece by piece.',
          'In March 2024, I enrolled in the IIT Madras BS program to build a rigorous mathematical and programming foundation. Two months later, in May/June 2024, I started learning German from zero—running both tracks in parallel and passing the B1 exam in roughly six months by December 2024.',
        ],
        artifactVariant: 'prep-timeline',
        marginNotes: [
          {
            label: 'TIMELINE',
            text: '0 → B1 German in ~6 months (May/Jun to Dec 2024), studied alongside IIT Madras coursework.',
          },
          {
            label: 'CONTEXT',
            text: 'Small-town schooling, self-researched visa and university path, no agency blueprint.',
          },
        ],
      },
      {
        id: 'stop-02',
        stopNumber: 'STOP 02',
        routeCode: 'JNA',
        locationLabel: 'Jena, Thuringia',
        coordinates: '50.93° N, 11.59° E',
        timeframe: 'MAR 2025 — JAN 2026',
        heading: 'First Winter Alone, Technical German From Day One',
        paragraphs: [
          'I landed in Jena in late March 2025 (March 22–24), days before Studienkolleg began on April 1 at Ernst-Abbe-Hochschule Jena. It was my first time living alone in a new country, arriving with an exam-focused B1 certificate and immediately stepping into university-level mathematics, physics, and computer science taught exclusively in German.',
          'The gap between textbook dialogues and technical derivations in German was steep, so the only option was daily immersion and discipline. By the end of the T-Kurs, I completed the Feststellungsprüfung (FSP) and was awarded Best Student of the Year on January 9, 2026.',
        ],
        artifactVariant: 'jena-citation',
        marginNotes: [
          {
            label: 'REALITY CHECK',
            text: 'An exam B1 certificate does not prepare you for university physics in German. You adapt fast or fall behind.',
          },
          {
            label: 'RESULT',
            text: 'Best Student of the Year — FSP Ceremony, Jan 9, 2026 (EAH Jena / ISZ Thüringen).',
          },
        ],
      },
      {
        id: 'stop-03',
        stopNumber: 'STOP 03',
        routeCode: 'MOS / BES',
        locationLabel: 'Mosbach & Bessenbach',
        coordinates: '49.35° N, 9.14° E',
        timeframe: '2026 — PRESENT',
        heading: '50+ Applications, Daily Rejections, and Choosing the Specific Track',
        paragraphs: [
          'Securing a German Duales Studium was the hardest stretch of the entire route. Over more than six months, I sent out 50+ applications competing directly against native German speakers in their own language. Waking up to rejection emails became routine—so every month went back into tightening my German and letting real projects, IITM Year-1 completion, and a Studienkolleg recommendation carry the argument.',
          'That stretch converted into 20–25 interviews—including multiple second rounds—and four final offers. I deliberately chose DHBW Mosbach paired with SAF-HOLLAND because it offered a dedicated Data Science & Artificial Intelligence curriculum rather than general Informatik.',
          'Today I split my weeks between Data Science & AI studies in Mosbach and applied AI and process automation work at SAF-HOLLAND in Bessenbach. Alongside work and lectures, I shipped DHBW Study Hub—an interactive full-stack exam prep platform built for fellow students with React 19, TypeScript, visual simulators, and an AI tutor.',
        ],
        artifactVariant: 'application-funnel',
        marginNotes: [
          {
            label: 'THE FUNNEL',
            text: '50+ Applications → 20–25 Interviews → 4 Offers → 1 Choice (Dedicated DS & AI).',
          },
          {
            label: 'HONEST NOTE',
            text: 'Language was the only barrier. Every month of rejection became another month of shipping projects and tightening my German.',
          },
        ],
      },
      {
        id: 'stop-04',
        stopNumber: 'STOP 04',
        routeCode: 'KAE → PAR',
        locationLabel: 'Karlsruhe & Paris',
        coordinates: '48.86° N, 2.35° E',
        timeframe: 'NOV 2026',
        heading: 'Learning Fast Under a 48-Hour Clock',
        paragraphs: [
          'I entered the European hackathon circuit to test execution speed against experienced builders. I treated my first sprint as pure calibration—learning what actually holds up live on stage after 48 hours versus what dies inside pitch slides.',
          'On November 14–15, 2026 in Karlsruhe (Hack Ops), my team built and pitched Tether, a dark futuristic web game powered by real-time generative AI audio via ElevenLabs, winning the Best Use of AI Tools award.',
          'Seven days later, on November 19–22, I took the train to Paris for the European Defence Tech Hackathon (EDTH). There we built Voice-to-Map, a real-time tactical web app turning spoken field reports into MGRS coordinates on OpenStreetMap via Speech-to-Text and Mistral LLM intent extraction—finishing as a Top-5 Jury Finalist.',
        ],
        artifactVariant: 'sprint-stubs',
        marginNotes: [
          {
            label: 'PROGRESSION',
            text: 'Sprint 1: Learned the ropes. Sprint 2 (Karlsruhe): Won Best Use of AI Tools. Sprint 3 (Paris, 7 days later): Top-5 Jury Finalist.',
          },
          {
            label: 'WHY HACKATHONS',
            text: "48 hours strips away theory. Either the demo runs live on stage or it doesn't.",
          },
        ],
      },
    ],
    artifacts: {
      prepTimeline: {
        header: 'TRANSIT PLATE 01 // 2024 DUAL-TRACK PREPARATION',
        subtitle: 'CONCURRENT QUANTITATIVE & LANGUAGE RAMP',
        trackParallelLabel: 'PARALLEL TRACK: IIT MADRAS + GERMAN 0→B1',
        milestones: [
          {
            date: 'MAR 2024',
            title: 'IIT Madras Start',
            detail: 'BS Data Science foundation',
          },
          {
            date: 'MAY/JUN 2024',
            title: 'German A1',
            detail: 'Started from zero',
          },
          {
            date: 'DEC 2024',
            title: 'B1 Passed (~6 mo)',
            detail: 'Cleared alongside IITM',
            highlight: true,
          },
        ],
      },
      jenaCitation: {
        classification: 'FSP RECORD // EAH JENA · ISZ THÜRINGEN',
        institution: 'Ernst-Abbe-Hochschule Jena',
        awardTitle: 'Best Student of the Year',
        dateStamp: '09.01.2026',
        subtitle: 'Technical Curriculum Completed in German',
        meta: [
          { label: 'COURSE', value: 'T-Kurs (Math, Physics, CS)' },
          { label: 'FSP GRADE', value: '2.0' },
          { label: 'DURATION', value: 'APR 2025 — JAN 2026' },
        ],
      },
      applicationFunnel: {
        header: 'TRANSIT PLATE 03 // DUALES STUDIUM CONVERSION LEDGER',
        subtitle: '6+ MONTHS COMPETING IN GERMAN',
        steps: [
          {
            count: '50+',
            label: 'Applications',
            detail: '6+ Months · Across Germany',
            percent: 100,
          },
          {
            count: '20–25',
            label: 'Interviews',
            detail: 'Incl. multiple 2nd rounds',
            percent: 46,
          },
          {
            count: '04',
            label: 'Final Offers',
            detail: 'General CS & DS tracks',
            percent: 14,
          },
          {
            count: '01',
            label: 'Selected Track',
            detail: 'DHBW Mosbach × SAF-HOLLAND (Data Science & AI)',
            percent: 6,
            highlight: true,
          },
        ],
        shippedLabel: 'LIVE ARTIFACT // SHIPPED FOR PEERS',
        shippedTitle: 'DHBW Study Hub',
        shippedMeta: '17 Modules · 9 Interactive Simulators · AI Tutor',
      },
      sprintStubs: {
        header: 'TRANSIT PLATE 04 // NOVEMBER 2026 SPRINT BOARDING STUBS',
        stubs: [
          {
            routeHeader: 'KAE // NOV 14–15, 2026',
            event: 'Hack Ops Karlsruhe',
            projectLabel: 'PROJECT',
            project: 'Tether',
            techNote: 'Dark futuristic web game · Real-time ElevenLabs AI audio',
            badge: 'BEST USE OF AI TOOLS',
          },
          {
            routeHeader: 'PAR // NOV 19–22, 2026',
            event: 'EDTH Paris',
            projectLabel: 'PROJECT',
            project: 'Voice-to-Map',
            techNote: 'Speech-to-Text → Mistral LLM → Live OSM / MGRS plotting',
            badge: 'TOP-5 JURY FINALIST',
          },
        ],
      },
    },
  },
  proofIndex: {
    sectionLabel: '02 // PROOF & ARTIFACTS INDEX',
    sectionTitle: 'The 15-second verification ledger.',
    sectionLead:
      'Built for founders, hackathon organizers, and reviewers who want concrete evidence first. Select any row to inspect the technical dossier.',
    columns: {
      year: 'YEAR',
      title: 'TITLE',
      type: 'TYPE',
      outcome: 'OUTCOME / METRIC',
      expand: 'DOSSIER',
    },
    summaryLabel: 'FIELD SUMMARY',
    stackLabel: 'STACK & TOOLS',
    roleLabel: 'ROLE & ATTRIBUTION',
    openLinkLabel: 'Open Live Resource',
    rows: [
      {
        id: 'dhbw-study-hub',
        year: '2026',
        title: 'DHBW Study Hub',
        type: 'Full-Stack Product',
        outcome: '17 modules, 9 interactive simulators, AI tutor',
        summary:
          'Built and deployed a structured study and exam-preparation platform tailored to DHBW computer science and data science modules. Combines 9 custom interactive visual simulators with an integrated AI tutor to turn dense lecture scripts into testable intuition.',
        stack: ['React 19', 'TypeScript', 'Interactive Simulators', 'LLM Tutor', 'Vercel'],
        linkKey: 'studyHub',
        linkLabel: 'dhbw-study-hub.vercel.app',
      },
      {
        id: 'voice-to-map',
        year: '2026',
        title: 'Voice-to-Map (EDTH Paris)',
        type: 'Defence-Tech Sprint',
        outcome: 'Top-5 Jury Finalist · Real-time STT + LLM + MGRS',
        summary:
          'Built and pitched on Demo Day at the European Defence Tech Hackathon in Paris (Nov 19–22, 2026). Translates spoken field reports into structured MGRS coordinates plotted live on OpenStreetMap using Speech-to-Text and Mistral LLM intent recognition.',
        stack: ['Speech-to-Text', 'Mistral LLM', 'OpenStreetMap', 'MGRS', 'Web App'],
      },
      {
        id: 'tether',
        year: '2026',
        title: 'Tether (Hack Ops Karlsruhe)',
        type: 'AI Game Sprint',
        outcome: 'Best Use of AI Tools · Real-time generative AI audio',
        summary:
          'Co-built and pitched during the 48-hour Hack Ops sprint in Karlsruhe (Nov 14–15, 2026). Paired a dark futuristic browser game loop with real-time generative AI audio driven by ElevenLabs, earning the Best Use of AI Tools award.',
        stack: ['Web Game', 'ElevenLabs Audio', 'Generative AI', '48h Sprint'],
      },
      {
        id: 'saf-holland',
        year: '2026',
        title: 'SAF-HOLLAND · Dual Track',
        type: 'Industry / Applied AI',
        outcome: 'Data Science & AI Dual Student · Bessenbach',
        summary:
          'Dual Study Student at SAF-HOLLAND Group paired with B.Sc. Data Science & Artificial Intelligence at DHBW Mosbach. Developing internal workflow automation solutions with Microsoft Power Apps and Power Automate while supporting business process digitalization and applied AI initiatives.',
        stack: ['Data Science & AI', 'Power Apps', 'Power Automate', 'Power BI', 'Python'],
        linkKey: 'safHolland',
        linkLabel: 'safholland.com',
      },
      {
        id: 'studienkolleg-jena',
        year: '2026',
        title: 'Studienkolleg Jena (FSP)',
        type: 'Academic Milestone',
        outcome: 'Best Student of the Year · Jan 9, 2026',
        summary:
          'Completed the technical T-Kurs (mathematics, physics, and computer science) entirely in German at Ernst-Abbe-Hochschule Jena / Internationales Studienzentrum Thüringen (Final Grade: 2.0). Awarded Best Student of the Year at the January 9, 2026 FSP ceremony.',
        stack: ['T-Kurs', 'Technical German (C1)', 'Mathematics', 'Physics', 'Computer Science'],
      },
      {
        id: 'mathefox',
        year: '2025–',
        title: 'MatheFoxOfficial',
        type: 'Technical Education',
        outcome: 'German Abitur math lessons & shorts on YouTube',
        summary:
          'Supported a German Abitur mathematics YouTube channel aimed at explaining secondary and pre-university math clearly online. Focused on turning tough mathematical concepts learned in German into structured, digestible visual clips and short-form explanations.',
        roleNote:
          'Led by one of my teachers from Studienkolleg Jena; I contributed by helping produce videos, educational content, and YouTube Shorts.',
        stack: ['Video Production', 'YouTube Shorts', 'Abitur Mathematics', 'Visual Explanations'],
        linkKey: 'youtube',
        linkLabel: 'youtube.com/@MatheFoxOfficial',
      },
    ],
  },
  offDuty: {
    sectionLabel: '03 // SIDE TRACK — OFF-DUTY CRAFT',
    sectionTitle: 'What stays sharp outside lectures and sprints.',
    sectionLead:
      'Two habits that sharpen clarity: explaining math visually and pacing short sequences down to the frame.',
    matheFox: {
      tag: 'SIDE TRACK A // EDUCATION',
      title: 'MatheFoxOfficial',
      body: 'Alongside a teacher from Studienkolleg Jena who leads the channel, I helped produce videos, content, and shorts explaining German Abitur mathematics online—taking the friction of learning math in a second language and turning it into clearer visual steps.',
      footerMeta: 'ROLE: VIDEO & SHORTS CONTRIBUTOR · TOPIC: GERMAN ABITUR MATH',
      cta: 'Visit Channel',
    },
    editing: {
      tag: 'SIDE TRACK B // VISUAL PACING',
      title: 'Visual Storytelling & Editing (DaVinci Resolve)',
      body: 'I film short observations across European trips—Strasbourg, Paris, and rail stops across Germany—and cut them into tight short-form sequences in DaVinci Resolve. Editing trains the same instinct as engineering: cut everything that does not earn its second on screen.',
      timelineHeader: 'TIMELINE // DAVINCI RESOLVE · 24 FPS',
      tracks: [
        { code: 'V1', label: 'STRASBOURG → PARIS CUT' },
        { code: 'COLOR', label: 'REC.709 · GRADE NODE 03' },
        { code: 'AUDIO', label: 'AMBIENT RAIL SYNC · -14 LUFS' },
      ],
      footerMeta: 'TOOL: DAVINCI RESOLVE · LOCATIONS: STRASBOURG · PARIS · GERMANY',
    },
  },
  nextStop: {
    stationTag: 'STOP ∞ // NÄCHSTER HALT // STATUS: IN TRANSIT',
    headline: 'Still in motion. More chapters currently compiling.',
    body: 'Always open to high-intensity European hackathons, grounded applied AI problems, research conversations, and sharp people building real things.',
    contactLabel: 'DIRECT LINE',
    copyEmail: 'COPY EMAIL',
    copiedEmail: 'COPIED',
    sendEmail: 'WRITE DIRECTLY',
    linksLabel: 'VERIFIED CHANNELS',
  },
  footer: {
    location: 'Mosbach / Bessenbach, Germany',
    colophon: 'The Transit Log & Editorial Dossier · Pure Typography & Swiss Vector Edition',
    backToTop: 'TOP',
  },
};
