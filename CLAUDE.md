# Mini UI Projects

Personal HTML, JavaScript and SCSS experiments. Read @.claude/context/CODE_STYLE.md before editing.

## Boundaries

- `0)Set-ups/Mini-Projects--small-vite` is the current collection starter (multiple
  demos in a shared grid). Buttons, Loaders and similar collections use this pattern.
- `0)Set-ups/Mini-Projects--small` is the older collection starter without Vite.
- `Simple` is for individual/full-page demos; `Mini-Projects--big` is for larger layouts.
- Vue/framework experiments and custom libraries are separate from collection migrations.
- Read `0)Set-ups/Mini-Projects--small-vite/.claude/context/MIGRATION.md` for migration scope/status.

## Working on a collection

Run commands in its own directory; this repository is not a pnpm workspace.
Use `nvm use`, `pnpm install --frozen-lockfile`, `pnpm dev`, `pnpm check` and
`pnpm preview`. Use `pnpm audit` when upgrading dependencies.

Keep existing demos, styles, selectors, assets and third-party attribution intact.
Do not copy sample source over existing implementations. Inspect local instructions
before editing. Report check failures or missing visual verification truthfully.
The current starter version is 1.0.0; individual collection READMEs record migration.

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
Older big-starter copies and standalone projects with independent tooling are separate.
