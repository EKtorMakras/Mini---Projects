# Parralax-Effect-3a--text-mask-image

Standalone full-page demo, maintained against the **Simple starter 1.0.0**.
Existing markup, selectors, assets and demo behavior remain project-specific.

## Run and edit

Serve this directory with a static HTTP server (for example VS Code Live Server).
Open index.html over HTTP rather than file:// so native JavaScript modules load.
No Vite, Vue, bundling or dependency installation is required.

Page markup lives in the HTML entry/entries, initialization in js/main.js, shared
helpers in js/utils.js and shared resets in css/base.css.
`style.scss` is the page-style source; commit its compiled `css/style.css` and
source map. Use a shared compiler with `sass --watch style.scss:css/style.css`.
The repository checker recompiles in memory and checks the committed CSS.

## Checks

Use Node 24 (`nvm use`), then `node --test` or `pnpm check`. No `pnpm install` is
needed. Tests cover corrected helpers, JS syntax, entry assets and keyboard focus.

In this repository run `node scripts/check-standalones.mjs` from the root for the
registered Simple projects plus the starter. It also runs shared ESLint/Prettier
and checks Sass output, using the existing collection starter tools.
See CLAUDE.md and .claude/context/CODE_STYLE.md for code style.

## Migration

The Simple helper fixes, accessible keyboard focus and formatting defaults were
applied to this demo. Existing external fonts/icons and other resources are retained.
Native popovers, scroll animations and view transitions still depend on browser
support; the static workflow does not add polyfills.
