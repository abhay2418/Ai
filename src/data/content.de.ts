import type { SiteContent } from '../types/content';

export const contentDe: SiteContent = {
  meta: {
    pageTitle: 'Abhay Rajak — Streckenbuch & Dossier',
    dossierHeader: 'DOSSIER NR. 01 // APPLIED AI & DATA SCIENCE // INDIEN → DEUTSCHLAND',
  },
  nav: {
    route: '01 STRECKE',
    proof: '02 BELEGE',
    craft: '03 NEBENSPUR',
    next: '04 WEITER',
    contact: 'Kontakt',
    toggleThemeLight: 'Zu Editorial Light wechseln',
    toggleThemeDark: 'Zu Matte Dark wechseln',
    skipToContent: 'Zum Hauptinhalt springen',
  },
  hero: {
    headline: 'Schritt für Schritt — aus einer Kleinstadt in Westbengalen zu Applied AI in Deutschland.',
    intro:
      'Dualer Student für Data Science & Künstliche Intelligenz an der DHBW Mosbach und bei SAF-HOLLAND. Ohne Abkürzungen und ohne Agentur-Drehbuch — stattdessen klare Schritte durch neue Sprachen, deutsche Hochschulen und 48-Stunden-Hackathons in Europa.',
    keyFacts: [
      {
        label: 'AKTUELL',
        value: 'Dualer Student · SAF-HOLLAND',
        linkKey: 'safHolland',
      },
      {
        label: 'STUDIUM',
        value: 'B.Sc. Data Science & KI · DHBW Mosbach',
      },
      {
        label: 'SIGNAL',
        value: "Bester Absolvent Jena '26 · Top-5 EDTH Paris",
      },
    ],
    board: {
      colRoute: 'HALT',
      colStation: 'START → STATION',
      colStatus: 'STATUS',
      advanceHint: 'KLICKEN ZUM WEITERSCHALTEN',
      jumpHint: 'STATION WÄHLEN',
      stops: [
        {
          id: 'purulia',
          routeCode: '01',
          station: 'PURULIA, IN',
          status: 'FUNDAMENT',
          pillLabel: '01 PURULIA',
          targetId: 'stop-01',
        },
        {
          id: 'jena',
          routeCode: '02',
          station: 'JENA, DE',
          status: 'JAHRGANGSBESTER',
          pillLabel: '02 JENA',
          targetId: 'stop-02',
        },
        {
          id: 'mosbach',
          routeCode: '03',
          station: 'MOSBACH, DE',
          status: 'DUALES STUDIUM',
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
          status: 'UNTERWEGS',
          pillLabel: '06 NÄCHSTER HALT',
          targetId: 'next-stop',
        },
      ],
    },
    identityCard: {
      header: 'PERSONENDOSSIER // AR-26',
      statusLabel: 'AKTIV',
      schematicCaption: 'STRECKENSCHEMA // 2024 — HEUTE',
      nodes: [
        { code: 'PRR', city: 'Purulia, IN', note: 'Schulzeit, IITM & Deutsch B1' },
        { code: 'JNA', city: 'Jena, DE', note: 'Studienkolleg · Jahrgangsbester' },
        { code: 'MOS', city: 'Mosbach, DE', note: 'DHBW × SAF-HOLLAND Duales Studium', active: true },
        { code: 'KAE', city: 'Karlsruhe, DE', note: 'Hack Ops · Best Use of AI' },
        { code: 'PAR', city: 'Paris, FR', note: 'EDTH · Top-5 Jury-Finalist' },
      ],
      nextNodeLabel: 'WEITER',
      metadata: [
        { label: 'STANDORT', value: 'Mosbach / Bessenbach, DE' },
        { label: 'FACHRICHTUNG', value: 'Data Science & KI' },
        { label: 'SPRACHEN', value: 'EN · DE (C1) · HI' },
        { label: 'HERKUNFT', value: 'Purulia, Westbengalen' },
      ],
      footerCode: 'GEPRÜFTER EINTRAG // 49.35° N, 9.14° E',
    },
  },
  transitLog: {
    sectionLabel: '01 // STRECKENBUCH',
    sectionTitle: 'Vier Stationen, ohne Hochglanz dokumentiert.',
    sectionLead:
      'Jeder Halt steht für einen konkreten Sprung bei Umfeld, Sprache oder technischem Anspruch — ergänzt durch ehrliche Randnotizen.',
    spineLabel: 'STRECKENFORTSCHRITT',
    marginPrefix: 'RANDNOTIZ',
    chapters: [
      {
        id: 'stop-01',
        stopNumber: 'HALT 01',
        routeCode: 'PRR → MAA',
        locationLabel: 'Purulia, Westbengalen',
        coordinates: '23.33° N, 86.36° E',
        timeframe: 'BIS DEZ 2024',
        heading: 'Anfangen, wo niemand über Deutschland spricht',
        paragraphs: [
          'Ich bin in Purulia aufgewachsen — einer Kleinstadt in Westbengalen, in der ich meine gesamte Schulzeit vom Kindergarten bis zur 12. Klasse verbracht habe. Ein Studium in Deutschland war dort kaum ein Thema. Es gab weder fertige Kontakte noch Agentur-Vorlagen: Vom Studienkolleg bis zum Visum musste jeder Schritt selbst recherchiert und aufgebaut werden.',
          'Im März 2024 schrieb ich mich am IIT Madras ein, um ein belastbares mathematisches und informatisches Fundament zu legen. Zwei Monate später, im Mai/Juni 2024, begann ich bei null mit Deutsch — lief auf beiden Spuren parallel und bestand die B1-Prüfung nach rund sechs Monaten im Dezember 2024.',
        ],
        artifactVariant: 'prep-timeline',
        marginNotes: [
          {
            label: 'ZEITRAUM',
            text: 'Von 0 auf Deutsch B1 in rund 6 Monaten (Mai/Jun bis Dez 2024), parallel zum IIT-Madras-Studium.',
          },
          {
            label: 'KONTEXT',
            text: 'Kleinstadt-Schulbildung, selbst recherchierter Hochschul- und Visumsweg, keine Agentur.',
          },
        ],
      },
      {
        id: 'stop-02',
        stopNumber: 'HALT 02',
        routeCode: 'JNA',
        locationLabel: 'Jena, Thüringen',
        coordinates: '50.93° N, 11.59° E',
        timeframe: 'MÄR 2025 — JAN 2026',
        heading: 'Erster Winter allein, Fachdeutsch ab dem ersten Tag',
        paragraphs: [
          'Ende März 2025 (22.–24. März) kam ich in Jena an — wenige Tage vor Beginn des Studienkollegs am 1. April an der Ernst-Abbe-Hochschule Jena. Zum ersten Mal lebte ich allein in einem neuen Land, mit einem prüfungsorientierten B1-Zertifikat im Gepäck und direkt im Vollzeitunterricht für Mathematik, Physik und Informatik auf Deutsch.',
          'Zwischen Lehrbuch-Dialogen und technischer Hochschulphysik auf Deutsch liegt eine steile Kurve. Da half nur tägliche Disziplin ohne Ausreden. Am Ende des T-Kurses bestand ich die Feststellungsprüfung (FSP) und wurde am 9. Januar 2026 als Best Student of the Year ausgezeichnet.',
        ],
        artifactVariant: 'jena-citation',
        marginNotes: [
          {
            label: 'REALITÄTSCHECK',
            text: 'Ein B1-Prüfungszertifikat bereitet niemanden auf Universitätsphysik auf Deutsch vor. Entweder man passt sich schnell an — oder verliert den Anschluss.',
          },
          {
            label: 'ERGEBNIS',
            text: 'Best Student of the Year — FSP-Zeugnisvergabe am 9. Januar 2026 (EAH Jena / ISZ Thüringen).',
          },
        ],
      },
      {
        id: 'stop-03',
        stopNumber: 'HALT 03',
        routeCode: 'MOS / BES',
        locationLabel: 'Mosbach & Bessenbach',
        coordinates: '49.35° N, 9.14° E',
        timeframe: '2026 — HEUTE',
        heading: '50+ Bewerbungen, tägliche Absagen — und die bewusste Fachwahl',
        paragraphs: [
          'Einen Platz im Dualen Studium zu bekommen war bisher der härteste Abschnitt. Über mehr als sechs Monate verschickte ich über 50 Bewerbungen — in direkter Konkurrenz zu Muttersprachlern auf deren eigener Sprache. Morgens Absagen zu lesen gehörte zum Alltag; jeder Monat wurde stattdessen genutzt, um mein Deutsch zu schärfen und eigene Projekte, das erste Jahr am IITM sowie eine Empfehlung des Studienkollegs für sich sprechen zu lassen.',
          'Aus dieser Phase entstanden 20–25 Vorstellungsgespräche — darunter mehrere Zweitrunden — und vier konkrete Vertragsangebote. Bewusst entschied ich mich für die DHBW Mosbach in Kombination mit SAF-HOLLAND, weil dort der spezialisierte Studiengang Data Science & Künstliche Intelligenz angeboten wird statt allgemeiner Informatik.',
          'Heute teile ich meine Zeit zwischen dem Data-Science-&-KI-Studium in Mosbach und praxisnaher Arbeit zu Prozessautomatisierung und Applied AI bei SAF-HOLLAND in Bessenbach. Parallel entstand der DHBW Study Hub — eine interaktive Full-Stack-Lernplattform für Mitstudierende mit React 19, TypeScript, visuellen Simulatoren und KI-Tutor.',
        ],
        artifactVariant: 'application-funnel',
        marginNotes: [
          {
            label: 'DIE QUOTEN',
            text: '50+ Bewerbungen → 20–25 Gespräche → 4 Zusagen → 1 Wahl (Spezialisierter DS-&-KI-Track).',
          },
          {
            label: 'EHRLICHE BILANZ',
            text: 'Die Sprache war die einzige echte Hürde. Jeder Monat voller Absagen wurde ein weiterer Monat zum Bauen von Projekten und zum Feilen am Deutsch.',
          },
        ],
      },
      {
        id: 'stop-04',
        stopNumber: 'HALT 04',
        routeCode: 'KAE → PAR',
        locationLabel: 'Karlsruhe & Paris',
        coordinates: '48.86° N, 2.35° E',
        timeframe: 'NOV 2026',
        heading: 'Schnell lernen unter einer 48-Stunden-Uhr',
        paragraphs: [
          'In die europäische Hackathon-Szene bin ich eingestiegen, um mein Umsetzungstempo unter realem Zeitdruck mit erfahrenen Teams zu messen. Den ersten Sprint nahm ich als reine Kalibrierung: verstehen, was nach 48 Stunden wirklich live auf der Bühne läuft — und was in Folien stecken bleibt.',
          'Am 14.–15. November 2026 in Karlsruhe (Hack Ops) bauten und pitchten wir Tether, ein düsteres futuristisches Webgame mit generativem Echtzeit-KI-Audio über ElevenLabs, und gewannen den Preis für Best Use of AI Tools.',
          'Sieben Tage später, vom 19.–22. November, ging es per Zug weiter nach Paris zum European Defence Tech Hackathon (EDTH). Dort entstand Voice-to-Map — eine taktische Echtzeit-Webanwendung, die gesprochene Lageberichte per Speech-to-Text und Mistral-LLM-Intent-Erkennung live als MGRS-Koordinaten auf OpenStreetMap einträgt — ausgezeichnet als Top-5 Jury-Finalist.',
        ],
        artifactVariant: 'sprint-stubs',
        marginNotes: [
          {
            label: 'ENTWICKLUNG',
            text: 'Sprint 1: Abläufe gelernt. Sprint 2 (Karlsruhe): Best Use of AI Tools gewonnen. Sprint 3 (Paris, 7 Tage später): Top-5 Jury-Finalist.',
          },
          {
            label: 'WARUM HACKATHONS',
            text: '48 Stunden streichen jede Theorie zusammen. Am Ende läuft die Demo live auf der Bühne — oder eben nicht.',
          },
        ],
      },
    ],
    artifacts: {
      prepTimeline: {
        header: 'STRECKENTAFEL 01 // VORBEREITUNG 2024 IM PARALLELTAKT',
        subtitle: 'GLEICHZEITIGER AUFBAU VON MATHEMATIK & SPRACHE',
        trackParallelLabel: 'PARALLELSCHIENE: IIT MADRAS + DEUTSCH 0→B1',
        milestones: [
          {
            date: 'MÄR 2024',
            title: 'Start IIT Madras',
            detail: 'BS Data Science Grundlagen',
          },
          {
            date: 'MAI/JUN 2024',
            title: 'Deutsch A1',
            detail: 'Einstieg bei null',
          },
          {
            date: 'DEZ 2024',
            title: 'B1 bestanden (~6 Mon.)',
            detail: 'Parallel zum IITM-Studium',
            highlight: true,
          },
        ],
      },
      jenaCitation: {
        classification: 'FSP-EINTRAG // EAH JENA · ISZ THÜRINGEN',
        institution: 'Ernst-Abbe-Hochschule Jena',
        awardTitle: 'Best Student of the Year',
        dateStamp: '09.01.2026',
        subtitle: 'Technischer T-Kurs vollständig auf Deutsch absolviert',
        meta: [
          { label: 'KURS', value: 'T-Kurs (Mathe, Physik, Informatik)' },
          { label: 'FSP-NOTE', value: '2,0' },
          { label: 'ZEITRAUM', value: 'APR 2025 — JAN 2026' },
        ],
      },
      applicationFunnel: {
        header: 'STRECKENTAFEL 03 // BEWERBUNGSBILANZ DUALES STUDIUM',
        subtitle: '6+ MONATE IM DEUTSCHEN BEWERBUNGSPROZESS',
        steps: [
          {
            count: '50+',
            label: 'Bewerbungen',
            detail: '6+ Monate · Deutschlandweit',
            percent: 100,
          },
          {
            count: '20–25',
            label: 'Gespräche',
            detail: 'Inkl. mehrerer Zweitrunden',
            percent: 46,
          },
          {
            count: '04',
            label: 'Zusagen',
            detail: 'Informatik- & DS-Angebote',
            percent: 14,
          },
          {
            count: '01',
            label: 'Gewählte Spur',
            detail: 'DHBW Mosbach × SAF-HOLLAND (Data Science & KI)',
            percent: 6,
            highlight: true,
          },
        ],
        shippedLabel: 'LIVE-PROJEKT // FÜR MITSTUDIERENDE GEBAUT',
        shippedTitle: 'DHBW Study Hub',
        shippedMeta: '17 Module · 9 Interaktive Simulatoren · KI-Tutor',
      },
      sprintStubs: {
        header: 'STRECKENTAFEL 04 // NOVEMBER 2026 SPRINT-FAHRKARTEN',
        stubs: [
          {
            routeHeader: 'KAE // 14.–15. NOV 2026',
            event: 'Hack Ops Karlsruhe',
            projectLabel: 'PROJEKT',
            project: 'Tether',
            techNote: 'Düsteres Webgame · Generatives Echtzeit-Audio via ElevenLabs',
            badge: 'BEST USE OF AI TOOLS',
          },
          {
            routeHeader: 'PAR // 19.–22. NOV 2026',
            event: 'EDTH Paris',
            projectLabel: 'PROJEKT',
            project: 'Voice-to-Map',
            techNote: 'Speech-to-Text → Mistral LLM → Live OSM / MGRS-Karte',
            badge: 'TOP-5 JURY-FINALIST',
          },
        ],
      },
    },
  },
  proofIndex: {
    sectionLabel: '02 // BELEGE & PROJEKTVERZEICHNIS',
    sectionTitle: 'Der 15-Sekunden-Überblick.',
    sectionLead:
      'Für Gründer, Hackathon-Organisatoren und Auswahlkommissionen, die zuerst Fakten prüfen wollen. Jede Zeile öffnet das technische Kurz-Dossier.',
    columns: {
      year: 'JAHR',
      title: 'TITEL',
      type: 'KATEGORIE',
      outcome: 'ERGEBNIS / KENNZAHL',
      expand: 'DOSSIER',
    },
    summaryLabel: 'KURZBERICHT',
    stackLabel: 'STACK & WERKZEUGE',
    roleLabel: 'ROLLE & EINORDNUNG',
    openLinkLabel: 'Live-Link öffnen',
    rows: [
      {
        id: 'dhbw-study-hub',
        year: '2026',
        title: 'DHBW Study Hub',
        type: 'Full-Stack-Produkt',
        outcome: '17 Module, 9 interaktive Simulatoren, KI-Tutor',
        summary:
          'Entwickelte und veröffentlichte eine strukturierte Prüfungsvorbereitungs-Plattform für DHBW-Studierende. Verbindet 9 selbst gebaute interaktive visuelle Simulatoren mit einem integrierten KI-Tutor, um Vorlesungsstoff greifbar zu machen.',
        stack: ['React 19', 'TypeScript', 'Interaktive Simulatoren', 'KI-Tutor', 'Vercel'],
        linkKey: 'studyHub',
        linkLabel: 'dhbw-study-hub.vercel.app',
      },
      {
        id: 'voice-to-map',
        year: '2026',
        title: 'Voice-to-Map (EDTH Paris)',
        type: 'Defence-Tech-Sprint',
        outcome: 'Top-5 Jury-Finalist · Echtzeit-STT + LLM + MGRS',
        summary:
          'Auf dem Demo Day des European Defence Tech Hackathon in Paris (19.–22. Nov 2026) gebaut und präsentiert. Übersetzt gesprochene Einsatzmeldungen mithilfe von Speech-to-Text und Mistral-LLM-Intent-Erkennung in Echtzeit in MGRS-Koordinaten auf OpenStreetMap.',
        stack: ['Speech-to-Text', 'Mistral LLM', 'OpenStreetMap', 'MGRS', 'Web-App'],
      },
      {
        id: 'tether',
        year: '2026',
        title: 'Tether (Hack Ops Karlsruhe)',
        type: 'KI-Game-Sprint',
        outcome: 'Best Use of AI Tools · Generatives Echtzeit-Audio',
        summary:
          'Im 48-Stunden-Sprint bei Hack Ops in Karlsruhe (14.–15. Nov 2026) im Team entwickelt und gepitcht. Verbindet ein düsteres Browser-Spiel mit dynamisch generiertem KI-Audio über ElevenLabs — ausgezeichnet mit dem Best Use of AI Tools Award.',
        stack: ['Webgame', 'ElevenLabs Audio', 'Generative KI', '48h-Sprint'],
      },
      {
        id: 'saf-holland',
        year: '2026',
        title: 'SAF-HOLLAND · Duales Studium',
        type: 'Industrie / Applied AI',
        outcome: 'Dualer Student Data Science & KI · Bessenbach',
        summary:
          'Dualer Student bei der SAF-HOLLAND Group in Verbindung mit dem B.Sc. Data Science & Künstliche Intelligenz an der DHBW Mosbach. Entwicklung interner Automatisierungslösungen mit Microsoft Power Apps und Power Automate sowie Unterstützung bei Digitalisierungs- und Applied-AI-Projekten.',
        stack: ['Data Science & KI', 'Power Apps', 'Power Automate', 'Power BI', 'Python'],
        linkKey: 'safHolland',
        linkLabel: 'safholland.com',
      },
      {
        id: 'studienkolleg-jena',
        year: '2026',
        title: 'Studienkolleg Jena (FSP)',
        type: 'Akademischer Meilenstein',
        outcome: 'Best Student of the Year · 09.01.2026',
        summary:
          'Technischen T-Kurs (Mathematik, Physik und Informatik) vollständig auf Deutsch an der Ernst-Abbe-Hochschule Jena / Internationales Studienzentrum Thüringen abgeschlossen (Abschlussnote: 2,0). Ausgezeichnet als Best Student of the Year am 9. Januar 2026.',
        stack: ['T-Kurs', 'Fachdeutsch (C1)', 'Mathematik', 'Physik', 'Informatik'],
      },
      {
        id: 'mathefox',
        year: '2025–',
        title: 'MatheFoxOfficial',
        type: 'Mathematik-Vermittlung',
        outcome: 'Abitur-Mathematik-Videos & Shorts auf YouTube',
        summary:
          'Mitarbeit an einem YouTube-Kanal für deutsche Abitur-Mathematik, der komplexe Themen klar und visuell aufbereitet. Fokus auf verständliche Schritt-für-Schritt-Erklärungen und kurze Videoformate.',
        roleNote:
          'Hauptverantwortlich geleitet von einer Lehrkraft aus dem Studienkolleg Jena; mein Beitrag lag in der Unterstützung bei Videos, Inhalten und YouTube Shorts.',
        stack: ['Videoproduktion', 'YouTube Shorts', 'Abitur-Mathematik', 'Visuelle Erklärungen'],
        linkKey: 'youtube',
        linkLabel: 'youtube.com/@MatheFoxOfficial',
      },
    ],
  },
  offDuty: {
    sectionLabel: '03 // NEBENSPUR — ABSEITS DES HAUPTGLEISES',
    sectionTitle: 'Was neben Vorlesungen und Sprints den Blick schärft.',
    sectionLead:
      'Zwei Ausgleiche mit demselben Prinzip: komplexe Dinge sauber strukturieren und Überflüssiges weglassen.',
    matheFox: {
      tag: 'NEBENSPUR A // VERMITTLUNG',
      title: 'MatheFoxOfficial',
      body: 'Gemeinsam mit einer Lehrkraft aus dem Studienkolleg Jena, die den Kanal leitet, habe ich bei Videos, Inhalten und Shorts rund um deutsche Abitur-Mathematik unterstützt — mit dem Ziel, genau die Hürden beim Mathelernen in einer Fremdsprache visuell aufzulösen.',
      footerMeta: 'ROLLE: VIDEO- & SHORTS-MITARBEIT · THEMA: ABITUR-MATHEMATIK',
      cta: 'Kanal ansehen',
    },
    editing: {
      tag: 'NEBENSPUR B // SCHNITT & RHYTHMUS',
      title: 'Visuelles Erzählen & Schnitt (DaVinci Resolve)',
      body: 'Auf Fahrten durch Straßburg, Paris und quer durch Deutschland halte ich kurze Eindrücke fest und schneide daraus knappe Sequenzen in DaVinci Resolve. Guter Schnitt trainiert denselben Reflex wie gutes Engineering: Alles streichen, was keine Sekunde trägt.',
      timelineHeader: 'ZEITLEISTE // DAVINCI RESOLVE · 24 FPS',
      tracks: [
        { code: 'V1', label: 'STRASSBURG → PARIS SCHNITT' },
        { code: 'COLOR', label: 'REC.709 · GRADE NODE 03' },
        { code: 'AUDIO', label: 'AMBIENT BAHN-SYNC · -14 LUFS' },
      ],
      footerMeta: 'WERKZEUG: DAVINCI RESOLVE · ORTE: STRASSBURG · PARIS · DEUTSCHLAND',
    },
  },
  nextStop: {
    stationTag: 'HALT ∞ // NÄCHSTER HALT // STATUS: UNTERWEGS',
    headline: 'Noch unterwegs. Die nächsten Kapitel entstehen gerade.',
    body: 'Immer offen für intensive europäische Hackathons, konkrete Applied-AI-Probleme, Forschungsgespräche und Menschen, die echte Systeme bauen.',
    contactLabel: 'DIREKTER DRAHT',
    copyEmail: 'E-MAIL KOPIEREN',
    copiedEmail: 'KOPIERT',
    sendEmail: 'DIREKT SCHREIBEN',
    linksLabel: 'VERIFIZIERTE KANÄLE',
  },
  footer: {
    location: 'Mosbach / Bessenbach, Deutschland',
    colophon: 'Streckenbuch & Dossier · Pure Typografie & Schweizer Vektor-Edition',
    backToTop: 'NACH OBEN',
  },
};
