# Abhay Rajak — The Transit Log & Editorial Dossier

Personal website built in React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion using a pure typography and Swiss vector design system (zero stock photos, zero videos).

## Architecture

- `src/config/siteConfig.ts` — Single source of truth for external links, email, coordinates, and per-link `enabled` flags.
- `src/data/content.en.ts` / `src/data/content.de.ts` — Full English and German editorial dictionaries.
- `src/context/ThemeContext.tsx` — Editorial Light (default) / Matte Architectural Dark state persisted in `localStorage`.
- `src/context/LanguageContext.tsx` — EN / DE state persisted in `localStorage` and synced to `<html lang>`.
- `src/components/` — Modular Swiss editorial & transit components (`UtilityRail`, `SplitFlapBoard`, `DossierIdentityCard`, `RouteSpine`, `TransitChapter`, `TransitArtifact`, `ProofIndex`, `OffDutyStrip`, `NextStopTerminal`, `Footer`).

## Commands

```bash
npm install
npm run dev
npm run build
npm run lint
```

## Updating Links & CV

Edit `src/config/siteConfig.ts` to update URLs, email, or toggle any link via `enabled: true | false`. The CV PDF lives in `public/Abhay_Rajak_CV.pdf`.
