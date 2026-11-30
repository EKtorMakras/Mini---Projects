# Component collection project

Vanilla JavaScript, SCSS and Vite. Read @.claude/context/CODE_STYLE.md before editing.
This starter (2.0.0) showcases several small demos in one `.projects-container` grid.
Every demo is a light-DOM web component. `example-1` is a placeholder: replace it with
project-specific demos and update page headings/title and the package name.

## Structure

- `index.html`: collection sections; each `.bg` holds one demo tag.
- `src/app.js`: normalize, global Sass and `components/index.js`.
- `src/components/<category>/<tag>/`: one demo (`.html`, `.scss`, `.js`); `pnpm new <category> <tag>` creates it.
- `src/components/base/`: `BaseComponent` and `defineComponent`, local to this project.
- `src/sass/Abstracts/_abstracts.scss`: tokens only, the one module component SCSS may `@use`.
- `src/sass/Abstracts/`: the other partials emit the global CSS and the collection layout.
- `src/assets/`: bundled images; `public/`: files copied unchanged.

Keep every collection self-contained: copy the base class, never import it from another project.

## Commands

Node 24.x, pnpm 10.34.6. Run `nvm use` and `pnpm install --frozen-lockfile`.
`pnpm dev` starts Vite; `pnpm check` runs the tests, ESLint, Prettier checks and a production
build; `pnpm lint:fix` / `pnpm format` apply fixes; `pnpm preview` serves `dist/`.

Use scoped demo selectors and keep independent demos from affecting each other.
Preserve existing markup, interactions and attribution when updating a copied project.
Check production asset URLs as well as build success. Report any unavailable visual
or interaction verification; a passing build alone does not establish visual parity.
