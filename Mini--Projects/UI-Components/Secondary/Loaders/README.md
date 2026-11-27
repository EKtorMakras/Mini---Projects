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
Follow the repository [code style](../../../../.claude/context/CODE_STYLE.md) and root `CLAUDE.md`.

## Web components version

Every demo is a custom element in `src/components/<category>/<demo-name>/` (HTML, SCSS and JS
together), following the same pattern as `Buttons__Part-2`. Categories follow the UI sections:
`text`, `circular`, `square`, `line`, `dot`, `loading-bar` and `creative`.
`index.html` keeps the `.project` wrapper, title and `<name>__bg` box; the element inside renders the demo.
`components/base/` contains `BaseComponent`: its constructor accepts the demo HTML, and on
connection it inserts the markup and calls the class's optional `setup()` method. The element has
`display: contents`, so the loader stays a flex child of its `__bg` box.
Only `circular-loader-8`, `dot-loader-4` (spans from `components/utils.js`) and `loading-bar-1`
have JS. `loading-bar-1` still listens on its whole `.project` card for hover.
Component SCSS must `@use "@/sass/Abstracts/abstracts"` (tokens only), never the whole
`Abstracts` folder, which would re-emit the global CSS in every component.
