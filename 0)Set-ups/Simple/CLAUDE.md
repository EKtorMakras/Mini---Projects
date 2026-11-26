# Standalone mini-project starter

Read @.claude/context/CODE_STYLE.md before editing.
Version 1.0.0: one independent full-page demo using HTML, native JavaScript modules
and CSS, with optional Sass. Keep this distinction from component collections.

The page has no runtime/build dependencies. Serve the directory over HTTP using a
static server. Node 24 is only needed for `node --test` / `pnpm check`; these commands
need no install. Do not introduce Vite, Vue or local tooling dependencies unless
project requirements justify them.

See README.md for optional shared Sass compilation. In CSS mode edit css/style.css;
in Sass mode edit style.scss and commit compiled css/style.css. Keep css/base.css
as the shared foundation. The root module script is deferred automatically.

Run `node scripts/check-simple.mjs` from the repository root for shared lint and
format checks, using the existing collection starter's installed tooling.
Preserve page-specific markup, selectors, assets and third-party attribution.
