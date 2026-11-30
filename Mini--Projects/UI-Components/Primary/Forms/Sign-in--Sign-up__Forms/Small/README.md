## Tooling (collection starter 1.0.0)

Migrated on 2026-10-10 to Node 24.x, pnpm 10.34.6 and Vite 8.
Run commands from this directory:

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm preview
```

`pnpm check` checks JavaScript/JSON, formatting and the production build.
Use `pnpm lint:fix` / `pnpm format` to apply fixes. Deploy the contents of `dist/`.
The project's own demonstrations, selectors and assets are retained.
Follow the repository [code style](../../../../../../.claude/context/CODE_STYLE.md) and root `CLAUDE.md`.

## Web components version (starter 2.0.0, 2026-11-30)

Every demo is a light-DOM custom element in `src/components/<category>/<tag>/` with its own
HTML, SCSS and JS; `index.html` keeps the `.project` tile and title. `src/app.js` loads the
global Sass and `components/index.js`. Demo JavaScript lives in the class's `setup()` and
queries inside the element; the base class in `components/base/` belongs to this project only.
Component SCSS uses only `@/sass/Abstracts/abstracts` (tokens). `tests/components.test.js`
checks tags, placement and that rule. Compiled CSS rules match the previous build.
