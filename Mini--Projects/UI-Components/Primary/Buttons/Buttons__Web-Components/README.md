# Component collection starter

Vanilla JavaScript, SCSS and Vite for showcasing multiple small demos on one page
(buttons, loaders, cards, animations, etc.). Starter version: **1.0.0**.

## Choose the right starter

| Starter                     | Purpose                                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Mini-Projects--small-vite` | Component collections in a shared `.projects-container` grid, with Vite compiling SCSS and bundling assets. Use this for new collections. |
| `Mini-Projects--small`      | Earlier version of the collection starter, with generated CSS and no build tool.                                                          |
| `Simple`                    | An individual demo or full page, without the shared collection grid.                                                                      |
| `Mini-Projects--big`        | Larger layouts with their own component and grid structure.                                                                               |

Vite is the build tool: it compiles Sass, serves development modules with hot reload,
and builds static files. No separate Sass watcher or editor compilation extension is required.

## Start a project

Copy this directory into the new project directory, excluding `node_modules` and
`dist`. Change `name` in `package.json`, the page title and headings in `index.html`.
Run these commands **inside the copied directory**:

```sh
nvm install
nvm use
corepack enable
pnpm install --frozen-lockfile
pnpm dev
```

Use Node **24.x** (`.nvmrc`) and pnpm **10.34.6** (`packageManager`). If Corepack is
unavailable, install the pinned pnpm version through your usual Node tooling.
`engine-strict` prevents installation with an incompatible Node or pnpm major.
This template does not change the system-wide Node default.

## Commands

| Command                             | Purpose                                                           |
| ----------------------------------- | ----------------------------------------------------------------- |
| `pnpm dev`                          | Start the development server.                                     |
| `pnpm build`                        | Compile production files into `dist/`.                            |
| `pnpm preview`                      | Serve the production build locally after building.                |
| `pnpm lint` / `pnpm lint:fix`       | Check JavaScript/JSON or apply available fixes.                   |
| `pnpm format` / `pnpm format:check` | Format or check HTML, JS, SCSS, CSS, JSON and Markdown.           |
| `pnpm check`                        | Run helper tests, lint, formatting checks and a production build. |

Deploy the **contents of `dist/`**, not the source directory. The relative Vite
base (`./`) supports serving these collections from a subdirectory.

## Add a demo

1. Add a `.project` block inside `.projects-container` in `index.html`.
2. Add its styles to `src/sass/03-Projects/_projects.scss`, or create a partial
   and forward it from `src/sass/03-Projects/_index.scss`.
3. If it needs JavaScript, create a module in `src/js/projects/` and import it
   from `src/js/projects/index.js`.
4. Run `pnpm check` and inspect the page at desktop and mobile widths.

`src/js/main.js` loads the styles and demo modules. Shared JS helpers live in
`src/js/utils.js`; Sass tokens, functions and mixins live in `01-Abstracts`;
the collection layout lives in `02-Base/_project-styles.scss`.
Vite aliases `@` and `~` point to `src/` and the project root respectively.
Put bundled images in `src/assets/`, and files that need to be copied unchanged
in `public/`. JavaScript for demos should live in modules, rather than inline scripts.

## Tooling conventions

ESLint uses flat config and the relevant JavaScript rules from the Draxis
starting template: recommended rules, underscore-prefixed unused variable
exceptions, warnings for empty blocks and conditional assignments, and
console/debugger warnings when `NODE_ENV=production`.
Browser globals apply to source modules; Node globals apply to tooling files.
JSON/JSONC is checked through `eslint-plugin-jsonc`.

Prettier owns formatting, including CSS and SCSS, with two spaces, double quotes,
semicolons and LF line endings. `eslint-config-prettier` is applied last to avoid
conflicts. Vue/TypeScript rules and the legacy ESLint patch/plugins are not needed.
VS Code settings recommend ESLint and Prettier and use Prettier for SCSS as well.

## Keep existing projects current

Copied starters are independent snapshots. Updating this directory does not update
existing projects or make their working code unusable. See [migration notes](./.claude/context/MIGRATION.md)
for the initial inventory and migration procedure.

For routine updates, run `pnpm outdated`, review release notes, update dependencies
deliberately, and commit `pnpm-lock.yaml` together with `package.json` after checks.
Use `pnpm install --frozen-lockfile` to reproduce the committed dependency versions.
Major upgrades can require source/config changes, so do not blindly replace a
project's source files with starter files.

## AI instructions and code style

`CLAUDE.md` loads `.claude/context/CODE_STYLE.md` and describes the structure and validation commands.
Keep `CLAUDE.md` and the `.claude/` folder when copying this starter. Existing
collections inherit the root versions.
The guide adapts the Draxis conventions to vanilla JS, scoped demo selectors,
semantic HTML and Sass modules, without corporate dependencies or MCP setup.

From the repository root, run `node scripts/check-collections.mjs` to check all
collections plus the starter. Its `outdated` / `audit` arguments provide periodic
dependency checks. Install each project's dependencies first.

## Helper behavior

Run `pnpm test` for the JavaScript and Sass regression checks. `getAverage()`
returns `NaN` for an empty sample. `addGlobalEventListener()` handles nested targets,
passes the matching element as the second callback argument, and returns a cleanup
function. `copyToClipboard()` returns a promise that callers should await or catch.
`createElement()` supports space-separated classes and boolean HTML attributes;
ARIA/data values of `false` remain explicit values.

`colorTest()` uses the palette in `01-Abstracts/_colors.scss`: it returns a CSS
variable by default or the literal color with its third argument set to `true`.
Unknown palette keys raise a Sass error.
