# Bookify Agent Guide

This file is the working guide for AI agents modifying this repository. Read it before making changes.

## Project overview

- Bookify is a React 19 + TypeScript landing page built with Vite.
- Styling uses Tailwind CSS v4 and the design tokens in `src/index.css`.
- Motion is implemented with `motion` via `motion/react`; icons use `react-icons/fa6`.
- The current data layer is mock-only. `src/services/bookifyService.ts` implements the typed contract in `src/types/bookify.ts`.
- There is no backend integration yet. Keep data access in services; do not put `fetch` calls in JSX.

## Project map

- `src/App.tsx`: composes the page sections.
- `src/components/layout/Header.tsx` and `Footer.tsx`: shared page layout.
- `src/components/HeroSection.tsx`: hero, animated metrics, and image collage.
- `src/components/SearchAndReviewsSection.tsx`: service search and review carousel.
- `src/components/CategoriesGrid.tsx`, `HowItWorks.tsx`, and `FaqSection.tsx`: the remaining landing-page sections.
- `src/components/FadeText.tsx` and `Reveal.tsx`: shared Framer Motion reveal helpers.
- `src/types/` and `src/services/`: typed data contracts and mock service implementation.
- `src/index.css`: Tailwind theme tokens, global styles, responsive layout, and shared visual effects.
- `index.html`: document metadata, favicon, and DM Sans/Inter font loading.
- `public/images/`: provided logo, favicon, and photography. Reference these with `/images/<filename>` paths; do not duplicate or rename assets without a reason.

Important existing assets include `bookify_logo.svg`, `bookify_favicon.svg`, `big_barber.webp`, `Primary_dentist.webp`, `Secondary_barber.webp`, `Secondary_dental.webp`, `Teacher.webp`, and `Women_phone.webp`.

## Change guidelines

1. Inspect the relevant files and `git status --short` before editing. Make small, focused changes and preserve existing user changes.
2. Keep the current component and service boundaries. Add data types to `src/types/` and data access to `src/services/`; keep presentational components free of API calls.
3. Use the existing Tailwind theme classes and CSS variables. Do not add raw hex colors to JSX or introduce a competing color palette.
4. Use `motion/react` for motion. Keep transitions subtle, avoid unnecessary delays, and respect reduced-motion preferences.
5. Preserve responsive behavior: the review carousel shows one card on mobile and two on desktop; its horizontal clipping must not cut off card shadows. The How It Works flow has responsive dotted connectors, and the footer wordmark parallax is attached to the wordmark text.
6. Avoid unrelated redesigns, dependency changes, generated files, or asset cleanup. Do not overwrite or restore files just to make the working tree clean.

## Development and validation

```powershell
npm run dev
npm run lint
npm run build
```

There is no test script in `package.json`; run lint and the production build for normal code changes, plus focused browser checks for visual or interactive changes. If Vite reports that another server already owns the project lock, do not terminate an unknown process. Use the existing server or start a separate local preview port with `--bypass-lock`.

## GitHub and commits

The configured remote is:

```text
origin  https://github.com/hamidbakhti007-dotcom/Bookify.git
```

The primary branch is `main`. Use the existing `origin`; do not create another repository or replace the remote. Authentication should use the machine's existing Git credential helper. Never put tokens, passwords, or other credentials in source files, command history, or this guide.

For each completed, coherent milestone, verify and push a small commit:

```powershell
git status --short
git remote -v
git fetch origin
npm run lint
npm run build
git add -- <only-the-files-for-this-change>
git diff --cached --check
git --no-pager diff --cached
git commit -m "fix: describe the change" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"
git push origin main
git status --short
```

- Stage explicit file paths; never use `git add .` or `git add -A`.
- Do not include unrelated or pre-existing changes in a commit.
- Do not amend commits, force-push, or rewrite shared history unless the user explicitly requests it.
- If the current branch is not `main`, the remote has diverged, or authentication fails, stop and report the situation rather than switching branches, discarding changes, or forcing a push.

## Known pre-existing worktree state

At the time this guide was added, these starter assets were already deleted locally and were not part of the landing-page changes:

- `src/assets/hero.png`
- `src/assets/react.svg`
- `src/assets/vite.svg`

Leave these deletions unstaged and untouched unless the user explicitly asks to restore or remove them.
