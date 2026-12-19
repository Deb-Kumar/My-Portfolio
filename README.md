# Dev Kumar — AI & Full-Stack Engineering Portfolio

Interactive React 19 + TypeScript + Tailwind CSS v4 + Vite portfolio featuring a three-stage intro sequence (`WelcomeStage` -> macOS `TerminalStage` -> Monochrome Multi-Language `RevealStage`), Framer Motion UI transitions, GSAP ScrollTrigger + Lenis smooth scrolling, and a showcase of verified AI/ML, Full-Stack Web, and Mobile projects.

## Tech Stack

- **Frontend**: React 19, TypeScript (`strict: true`), Vite 8
- **UI & Icons**: Tailwind CSS v4 (`@tailwindcss/vite`), Lucide React
- **Animations & Scroll**: Framer Motion (`motion`, `AnimatePresence`, `layoutId`), GSAP + `@gsap/react` (`ScrollTrigger`), Lenis smooth scrolling
- **3D Intro Backdrop**: Lazy-loaded Three.js cyan neural particle graph with pointer parallax behind `WelcomeStage` and `TerminalStage`

## Architecture

- **Intro Experience (`src/components/IntroExperience/`)**:
  1. `WelcomeStage` — Full-width single-line gradient sweep (`WELCOME TO MY WORLD`) synced to progress with Lucide milestone icons (`Rocket`, `Lightbulb`, `Globe`).
  2. `TerminalStage` — macOS Terminal preloader (`~2.8s`) with active-line dimming (`$ git init && git add .` -> `localhost:5173 -> Ready`) fading cleanly to `#000000`.
  3. `RevealStage` — High-contrast `#141414` monochrome preloader cycling across Bengali, Telugu, Hindi, and `DEV KUMAR PORTFOLIO` with an upward `0.8s` curtain-wipe reveal into the portfolio.
  - Plays once per browser session (`sessionStorage`), supports `Escape` shortcut to skip, `prefers-reduced-motion` accessibility, and navbar **Replay Intro**.
- **Portfolio Site (`src/components/Portfolio/`, `src/data/portfolioData.ts`)**:
  - Two-Beat "Speaking Portrait" Hero (`#E9E9E9` studio light monochrome surface, centered-to-right portrait video choreography with sound/replay pill, obsidian editorial typography, and adaptive light/dark fixed navbar)
  - About / System Profile (`// 01 SYSTEM_PROFILE`) with pointer-tracked spotlight cards
  - Core Execution Root Map (`#experience`) with GSAP-drawn pipeline connector
  - Filterable Technical Stack with smooth Framer Motion layout reflow
  - Filterable Featured Engineering Projects with an accessible, animated Architecture & Verification modal
  - Academic & QA Credentials
  - Interactive Dispatch Contact section with line-highlighted `payload_preview.json` & clipboard copy

## Commands

```bash
npm install
npm run dev      # Start Vite dev server on http://localhost:5173
npm run lint     # Run Oxlint static checks
npm run build    # Type-check with tsc -b and bundle with Vite
npm run preview  # Preview production bundle locally
```
