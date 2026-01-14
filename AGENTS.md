# Repository Guidelines

## Project Structure & Module Organization
- `app/` holds the Next.js App Router entrypoints (`layout.tsx`, `page.tsx`) and global styles (`globals.css`).
- `components/` contains feature sections (e.g., `hero.tsx`, `features.tsx`) and `components/ui/` for reusable UI primitives.
- `hooks/` and `lib/` store shared React hooks and utilities (e.g., `lib/utils.ts`).
- `public/` contains static assets (images, icons, placeholders).
- `styles/` exists for additional CSS; prefer `app/globals.css` for theme tokens.

## Build, Test, and Development Commands
- `pnpm dev`: start the local dev server (Next.js).
- `pnpm build`: create a production build.
- `pnpm start`: run the production server after `pnpm build`.
- `pnpm lint`: run ESLint across the repo.

## Coding Style & Naming Conventions
- TypeScript + React (Next.js App Router); keep components functional and colocated under `components/`.
- Indentation: 2 spaces; prefer double quotes in TS/TSX to match existing files.
- Component files use kebab-case (e.g., `editor-demo.tsx`); component names are PascalCase.
- Styling uses Tailwind CSS and CSS variables defined in `app/globals.css`.

## Testing Guidelines
- No test framework or `test` script is currently configured.
- If tests are added, place them near the feature (`components/__tests__/...`) or in a top-level `tests/` directory and document the command in `package.json`.

## Commit & Pull Request Guidelines
- No Git history is available in this repository, so no commit convention can be inferred.
- Recommended: use short, imperative commit subjects (e.g., "Add hero CTA styles") and include context in the body when needed.
- PRs should include a concise description, linked issues (if any), and screenshots for UI changes.

## Configuration Notes
- Environment-specific settings belong in `.env.local` (not committed). If new env vars are required, document them in this file.
