# LOCAL AGENT HANDOFF — ABHAY RAJAK PERSONAL WEBSITE

> Read this file first before inspecting code or editing. It contains the full verified context, current build state, and the exact next iteration Abhay wants so you don't waste tokens re-building v1 from scratch.

---

## 1. Concept & Non-Negotiable Rules

**Concept:** *"The Transit Log & Editorial Dossier"* (Pure Typography & Swiss Vector Edition) — fusing European railway signage / Swiss modernist grids (Josef Müller-Brockmann, Dieter Rams, Solari split-flap boards) with *Monocle*-grade editorial restraint.

**Strictly Banned:**
- NO photos, videos, stock URLs (Unsplash/Pexels), AI avatars, or empty gray placeholders.
- NO dark-blue/slate gradients, purple/cyan blobs, neon box-shadows, or frosted glassmorphism cards.
- NO generic Bento Grid skill boxes, circular progress bars, or decorative Lucide feature cards ("Fast Learner").
- NO heavy WebGL scenes, floating particles, hacker terminal clichés, or laggy scroll-hijacking.
- NO AI-cliché copy (*"delve," "passionate about leveraging," "seamless," "cutting-edge," "dynamic journey," "craftsmanship," "unlocking the future"*).
- NO `Lorem ipsum`, placeholder achievements, or fabricated metrics. Every fact below is verified.

**Exact Design Tokens (`src/index.css`):**
- **Editorial Light (Default):** `--bg-primary: #F5F3EE`, `--bg-surface: #ECE9E1`, `--bg-ink-bar: #141413`, `--text-primary: #141413`, `--text-secondary: #595751`, `--text-muted: #85827A`, `--border-hairline: #D9D5CB`, `--accent-red: #D62828`, `--status-live: #236B49`.
- **Matte Architectural Dark (Toggleable):** `--bg-primary: #121211`, `--bg-surface: #1B1B19`, `--bg-ink-bar: #0B0B0A`, `--text-primary: #F2F0EB`, `--text-secondary: #A19E96`, `--text-muted: #6E6B64`, `--border-hairline: #292825`, `--accent-red: #E53E3E`, `--status-live: #38A169`.
- **Fonts (`index.html`):** `Instrument Serif` (headings/display), `Plus Jakarta Sans` (UI/body), `IBM Plex Mono` (transit data, coordinates, split-flap, marginalia).

---

## 2. Verified Facts & Milestones (Source of Truth)

- **Identity:** Abhay Rajak — B.Sc. Data Science & Artificial Intelligence Dual Student at **DHBW Mosbach** (from `01.10.2026`) and **SAF-HOLLAND Group**, Bessenbach, Germany (from `01.08.2026`; internal automation with Microsoft Power Apps / Power Automate, business process digitalization, applied AI).
- **Contact & Links (`src/config/siteConfig.ts`):**
  - Email: `rajakabhay918@gmail.com`
  - Coordinates: `49.35° N, 9.14° E` (Mosbach / Bessenbach, DE)
  - LinkedIn: `https://linkedin.com/in/abhay-rajak-83432621a`
  - GitHub: `https://github.com/abhay2418`
  - YouTube: `https://youtube.com/@MatheFoxOfficial`
  - SAF-HOLLAND: `https://www.safholland.com`
  - DHBW Study Hub: `https://dhbw-study-hub.vercel.app`
  - CV PDF already staged at: `public/Abhay_Rajak_CV.pdf`
- **Languages:** Native Hindi, English, German (C1).
- **STOP 01 — Purulia, West Bengal (`PRR → MAA`, `23.33° N, 86.36° E`, Up to Dec 2024):**
  - Entire schooling (nursery–12th) in Purulia, West Bengal; self-researched German university/visa path with no agency blueprint.
  - Mar 2024: Enrolled in IIT Madras BS program. May/Jun 2024: Started German from zero → passed B1 in ~6 months (Dec 2024) alongside IITM.
- **STOP 02 — Jena, Thuringia (`JNA`, `50.93° N, 11.59° E`, Mar 2025 – Jan 2026):**
  - Arrived late Mar 2025 (Mar 22–24); Studienkolleg T-Kurs at Ernst-Abbe-Hochschule Jena / ISZ Thüringen (`01.04.2025 – 07.01.2026`, Final Grade: `2.0`), math/physics/CS entirely in German from day one.
  - Awarded **Best Student of the Year** on `09.01.2026`.
- **STOP 03 — Mosbach & Bessenbach (`MOS / BES`, `49.35° N, 9.14° E`, 2026 – Present):**
  - Duales Studium application funnel over 6+ months competing in German: `50+` applications → `20–25` interviews (incl. 2nd rounds) → `4` final offers → chose `1` (**DHBW Mosbach × SAF-HOLLAND** specifically for Data Science & AI instead of general Informatik).
  - Shipped **DHBW Study Hub** (`dhbw-study-hub.vercel.app`) — React 19 + TypeScript, 17 modules, 9 interactive simulators, AI tutor.
- **STOP 04 — Karlsruhe & Paris (`KAE → PAR`, `48.86° N, 2.35° E`, Nov 2026):**
  - Sprint 1: calibration.
  - Sprint 2 (`Nov 14–15, 2026`, Hack Ops Karlsruhe): Co-built & pitched *Tether* (dark futuristic web game with real-time generative AI audio powered by **ElevenLabs**) → **Best Use of AI Tools** award.
  - Sprint 3 (`Nov 19–22, 2026`, European Defence Tech Hackathon / EDTH Paris, 7 days later): Built & pitched *Voice-to-Map* (Speech-to-Text → **Mistral LLM** intent extraction → live OpenStreetMap / MGRS plotting) → **Top-5 Jury Finalist**.
- **Side Track — Off-Duty Craft:**
  - **MatheFoxOfficial:** Important honest attribution — led by one of Abhay's teachers from Studienkolleg Jena; Abhay helped produce videos, content, and YouTube Shorts for German Abitur math. Never claim he founded/runs it solo.
  - **Visual Storytelling & Editing (DaVinci Resolve):** Short-form travel sequences across Strasbourg, Paris, and Germany edited in DaVinci Resolve.
- **Final Station (`STOP ∞ // NÄCHSTER HALT`):** Evergreen "In Transit" closing — no hardcoded upcoming dates.

---

## 3. What Is Already Built & Working (v1 Baseline)

Tech stack already installed & building cleanly (`npm run build` passes with 0 TS errors, `npm run lint` passes with 0 errors):
- **React 19 + TypeScript + Vite 8 + Tailwind CSS v4 + Framer Motion + Lucide React**
- `src/config/siteConfig.ts` — centralized links + `enabled` toggles
- `src/types/content.ts`, `src/data/content.en.ts`, `src/data/content.de.ts` — full EN & idiomatic DE copy
- `src/context/ThemeContext.tsx`, `src/context/LanguageContext.tsx` — persisted light/dark & EN/DE state
- `src/components/`:
  - `UtilityRail.tsx` — sticky 56px bar, active nav tracking, EN/DE + theme toggle + Contact
  - `SplitFlapBoard.tsx` — mechanical Solari departure board + 6 station jump pills
  - `DossierIdentityCard.tsx` — Swiss rail pass card with interactive 5-node SVG schematic
  - `RouteSpine.tsx` — sticky scroll-synced Signal Red progress spine (`01–04`)
  - `TransitChapter.tsx` + `TransitArtifact.tsx` — 3-zone chapters, marginalia, 4 vector plates (`prep-timeline`, `jena-citation`, `application-funnel`, `sprint-stubs`) with unused optional `media` prop
  - `ProofIndex.tsx` — 6-row expandable Field Dossier ledger
  - `OffDutyStrip.tsx` — MatheFoxOfficial + interactive scrubbable DaVinci Resolve NLE timecode
  - `NextStopTerminal.tsx` + `Footer.tsx` — evergreen closing + one-click copy email

---

## 4. Exact Next Mission (User's Latest Feedback)

Abhay reviewed v1 and wants a **major visual & UX upgrade** before shipping:
1. **Current v1 feels "too basic" and too text-heavy.** Visitors skim psychologically in 5–8 seconds and do not read multi-paragraph blocks.
2. **Goal:** Cut visible prose sharply (~60–70% less text on screen), keep deeper context tucked into optional hover/click interactions, and dramatically elevate **visual punch, tactile interactivity, and kinetic UI craft** — while keeping the exact **Transit Log & Editorial Dossier** concept, exact Swiss palette, zero photos/stock media, and all verified facts intact.
3. **Inspiration site to inspect locally:** `https://adikaananda.my.id/`
   - Note: In the previous cloud VM, this site was gated by a 5-second browser verification check (`HTTP 403`) so the cloud agent couldn't see it.
   - **Action for local agent:** Study `https://adikaananda.my.id/` (or ask Abhay for screenshots if blocked) — **do NOT copy it**, only study its level of dynamic UI craft, animation pacing, interactive density, and visual-to-text ratio — then elevate this existing codebase (`src/`) to match or exceed that bar using Abhay's Swiss Railway / Dieter Rams / Editorial Dossier language.
