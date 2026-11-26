# Component collection project

Vanilla JavaScript, SCSS and Vite. Read @.claude/context/CODE_STYLE.md before editing.
This starter (1.0.0) showcases several small demos in one `.projects-container` grid.
Its example demo is a placeholder: replace it with project-specific demos and update
page headings/title and the package name when creating a project.

## Structure

- `index.html`: collection sections and demo markup.
- `src/js/main.js`: CSS/SCSS imports and project module entry.
- `src/js/projects/`: demo logic; `index.js` imports each demo module.
- `src/js/utils.js`: shared JavaScript helpers.
- `src/sass/01-Abstracts/`: tokens, functions, mixins.
- `src/sass/02-Base/`: typography, resets and shared collection layout.
- `src/sass/03-Projects/`: demo styles.
- `src/assets/`: bundled images; `public/`: files copied unchanged.

## Commands

Node 24.x, pnpm 10.34.6. Run `nvm use` and `pnpm install --frozen-lockfile`.
`pnpm dev` starts Vite; `pnpm check` runs ESLint, Prettier checks and a production
build; `pnpm lint:fix` / `pnpm format` apply fixes; `pnpm preview` serves `dist/`.

Use scoped demo selectors and keep independent demos from affecting each other.
Preserve existing markup, interactions and attribution when updating a copied project.
Check production asset URLs as well as build success. Report any unavailable visual
or interaction verification; a passing build alone does not establish visual parity.
