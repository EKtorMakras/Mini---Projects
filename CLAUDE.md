# Mini UI Projects

Personal HTML, JavaScript and SCSS experiments. Read @.claude/context/CODE_STYLE.md before editing.

## Boundaries

- `0)Set-ups/Mini-Projects--small-vite` (2.0.0) is the collection starter: multiple
  demos in a shared grid, every demo a light-DOM web component in `src/components/`.
- `0)Set-ups/Simple` is for individual/full-page demos. The older `small` and `big`
  starters were removed; their copies were migrated.
- Every project is self-contained: never share code, styles or a base class between projects.
- Vue/framework experiments and custom libraries are separate from collection migrations.
- `Mini--Projects/Js_mini-projects` has a dev-only gallery at its root (`pnpm dev` there); see its `CLAUDE.md`.
- Read `0)Set-ups/Mini-Projects--small-vite/.claude/context/MIGRATION.md` for migration scope/status.

## Working on a collection

Run commands in its own directory; this repository is not a pnpm workspace.
Use `nvm use`, `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm check` and
`pnpm preview`. Use `pnpm audit` when upgrading dependencies.

Keep existing demos, styles, selectors, assets and third-party attribution intact.
Do not copy sample source over existing implementations. Inspect local instructions
before editing. Report check failures or missing visual verification truthfully.
The current starter version is 2.0.0; individual collection READMEs record migration.
Component collections: Buttons Part 1/2, Loaders, Progress Bars, Progress Steps, TypeWriter,
Text Effects General, Social Menus, Menu Hover Effects, Icon Menus, Sign-in Forms (Small),
Images Effects, Cards Part 1/2 and Widgets. The others keep demo styles in `src/sass/Projects/`.

## Repository maintenance

Run `node scripts/check-collections.mjs [check|outdated|audit]` from the repository
root to check collections plus the current starter. Standalone/full-page projects
and framework experiments are excluded. Install each project's dependencies first.
Copies outside this repository need their own `CLAUDE.md` and `.claude/context/CODE_STYLE.md`,
available in the starter.

## Standalone Simple projects

The Simple starter and its 10 registered descendants use static HTTP serving and
native JS modules, with optional shared Sass compilation. They need no local packages.
Node 24 is only used for dependency-free tests. Run
`node scripts/check-standalones.mjs` from this root for tests, shared lint/format checks
and Sass/CSS parity. This reuses installed tooling from the collection starter.
`scripts/standalone-projects.json` records the scope; add new copies there when needed.
The other full-page projects use the same static layout as `Mini--Projects/Js_mini-projects`
(`index.html`, `style.scss` + `scss/`, compiled `css/style.css`, `js/main.js`, `assets/`);
its `CLAUDE.md` describes it. Projects with their own `package.json` keep their tooling.
