# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal portfolio website for Sai Sravan Biyyapu (Senior Product Designer). Multi-page React SPA originally generated from a Figma design (Figma Make), deployed on Netlify at saisravan.netlify.app.

## Commands

- `npm run dev` — Dev server on port 3000 (auto-opens browser)
- `npm run build` — Production build to `build/`
- `npx tsc --noEmit` — Type-check (there is no test runner or linter).

## Architecture

- **Vite 6 + React 18 + TypeScript** (SWC plugin)
- **Tailwind CSS v4** via `@tailwindcss/vite`; base styles in `src/styles/globals.css`
- **Framer Motion** (imported as `motion/react`), **React Router v7**, **sonner** toasts
- `src/components/ui/` — only a few shadcn/Radix pieces remain (button, card, dialog)

### Routing and layout

`src/main.tsx` defines all routes inside `BrowserRouter`, wrapped in `<Layout>`. Every page except `/` is lazy-loaded with a `Suspense` fallback.

- `/` — home (`src/App.tsx`)
- `/work`, `/work/:id` — work listing and case-study detail (old `/projects` URLs 301 to these via `public/_redirects`). The Work page also shows experience, products designed and skills from the resume (`src/data/resume.ts`, mirroring `public/SaiSravan_CV.pdf`; keep them in sync) and a "Download resume" CTA
- `/experiments` and `/experiments/{carroms,marble-solitaire,terminal}` — mini-games/experiments; the index list lives in the `experiments` array in `src/pages/Experiments.tsx`
- `/playground`, `/playground/letter-rain` — **dev-only**: registered only when `import.meta.env.DEV`, so they don't exist in production builds (BottomNav shows the Playground link conditionally too)
- `/contact`

Adding a page means: add the lazy import + `<Route>` in `main.tsx`, and if it should appear in navigation, update `src/components/BottomNav.tsx` (active state is computed from `pathname` prefixes; each item has a Lucide outline icon at 1.5px for rest and a matching solid icon from `src/components/SolidNavIcons.tsx` for the selected state, so a new item needs both).

### Theming

Dark mode lives in `src/components/Layout.tsx`, not in pages. It exposes `useTheme()` → `{ darkMode, toggleDarkMode, theme }`, where `theme` is a JS object of hex colors (`bg`, `text`, `textSecondary`, `textMuted`, `cardBg`, `border`, `surface` for screenshot backdrops, plus the brand primary: `primary`, one orange `#ea580c` in both themes for fills, borders, icons and markers (≥3:1 everywhere, but under 4.5:1 on white, so not for small text), and `onPrimary` dark brown for text on an orange fill; `primary` is mirrored in the `--primary` CSS var for the shadcn `Button`). Page titles use the `.page-title` serif class from `globals.css`. Font sizes come from a 7-step type scale defined in `globals.css` (`@theme`): `text-display` (home headline, 32→40px), `text-title` 30, `text-heading` 20, `text-lead` 18 (project page summary only), `text-body` 16 (also page intros), `text-small` 14, `text-caption` 13. Main pages use only these role names, never `text-sm`/`text-xl` or px sizes; the games under `/experiments` keep their own sizes. Pages style colors inline from this object (`style={{ color: theme.text }}`) rather than via Tailwind color classes or CSS variables. Layout also:
- saves `localStorage['theme']` only when the visitor uses the toggle; otherwise it follows `prefers-color-scheme` live. An inline script in `index.html` applies `.dark` before first paint, using the same rule.
- animates the toggle with the View Transitions API from the click origin (`--theme-transition-x/y` CSS vars), skipped under `prefers-reduced-motion`
- holds **wireframe mode**, an easter egg: three taps on the home photo (`src/App.tsx`) swap `theme` for the `WIREFRAME` palette (white on blue only; blue so it never reads as the light or dark theme) and add `.wireframe-mode` from `globals.css`, which renders the site like Figma's outline mode (no fills; solid white text, hollow only for 30px+ titles; solid outlines on objects such as cards, buttons, images and `[data-wf-component]`, dashed ones on groups such as sections, lists and `[data-wf-group]`; crossed-out images; the home photo as a cyanotype), and render `WireframeOverlay` (rulers, a frame label, numbered annotations pinned to elements marked `data-wf="…"` with their text in `notesFor()`, spacing redlines between `data-wf` pairs from `specsFor()`, the name of each `data-wf-component` above it, a title block with a switch back to normal view, and hover measurements). New pages or components that should show up there need those attributes. It is never saved, so a reload ends it; it reuses the dark toggle's circle-reveal transition
- is what the profile photo follows (`src/components/ProfilePhoto.tsx`): `src/assets/profile.jpg` (lit) sits over `profile-dark.jpg` (the same shot, lights down; the two must line up pixel for pixel) and hides in dark mode. It changes inside the theme toggle's circle reveal with the rest of the page, so it reads as the room dimming. The home hero and the `NameTag` avatar share a `layoutId`, so leaving Home shrinks the big photo into the corner and coming back grows it (not under reduced motion; `isFirstLoad()` keeps the fade-in for the first load only)
- renders `NameTag` (`src/components/NameTag.tsx`): "Sai Sravan Biyyapu · Senior Product Designer" in the top-left of every main page (role hidden on phones), with the small photo plus a link home; on Home just the name as plain text, since the role sits on one line with the location under the headline; not shown in the games under `/experiments/…` or the playground. It's absolutely positioned, so pages start at `pt-24 sm:pt-28` to clear it
- renders `BottomNav`. The normal site uses the plain system cursor; pointer effects live only in wireframe mode (`PenTrail`). Components that track the pointer keep their per-frame state to themselves, and Layout memoizes `theme` and the context value, so mouse movement never re-renders pages; keep it that way.

### Project / case-study content

`src/data/projects.ts` is the content source: `visibleProjects` (shown; also exported as `projects`) and `archivedProjects` (hidden). Each `Project` may have a `caseStudy` with sections of paragraphs + image paths. Images are served from `public/images/projects/<id>/` and referenced by absolute paths (`/images/...`). Company logos are in `public/images/company-logos/`.

### Buttons

Every primary action uses `PillButton` (`src/components/PillButton.tsx`): a neutral pill in `theme.text` on `theme.bg` with the brand orange only as the dot around its icon. Labels avoid sight-based verbs ("Work and resume", not "See"/"View").

### External links

Every text link that leaves the site uses `PreviewLink` (`src/components/PreviewLink.tsx`), which gives them one underline style, opens in a new tab and shows a hover preview card (title, description, address) on hover-capable devices. Card text lives in `src/data/linkPreviews.ts`, keyed by exact href; add an entry when adding a link.

### Page titles and SEO

Pages call `usePageTitle('<Page>')` (`src/hooks/usePageTitle.ts`) for the "<Page> – Sai Sravan Biyyapu" tab-title format; home calls it with no argument. Description, Open Graph, Twitter and JSON-LD tags are static in `index.html` (link-preview crawlers don't run JS); Favicons (`public/favicon*.png`, circular, made from the profile photo) are static in `index.html` too; `Layout.tsx` keeps the canonical link in sync with the current route.

### Experiments

Each experiment is a page in `src/pages/` with its pieces in a matching folder under `src/components/` (`marble-solitaire/`, `terminal/`, `carrom/`). The Carrom game is the largest:

### Carrom game

`src/pages/CarromGame.tsx` (page/state), `src/components/carrom/` (board, controls, modals; `imports/` holds Figma-exported SVG components), `src/utils/carrom-physics.ts` (physics), `src/utils/carrom-ai.ts` (AI opponent), `src/types/carrom.ts`. `carroms.md` at the repo root is a log of the Figma Make conversation describing the intended scoring rules (single game; 1 pt per coin pocketed by the current shooter, +2 for the queen, winner gets bonus for opponent's remaining coins).

### Vite aliases (preserve)

`vite.config.ts` maps `@` → `src/`, maps `figma:asset/*.png` imports to `src/assets/`, and aliases versioned package names (e.g. `lucide-react@0.487.0` → `lucide-react`) left over from the Figma export.

### Deployment

Netlify: `src/netlify.toml` (build `npm run build`, publish `build/`) plus `public/_redirects` for the SPA catch-all.
