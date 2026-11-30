# Component collection starter

Vanilla JavaScript, SCSS and Vite for showcasing multiple small demos on one page
(buttons, loaders, cards, animations, etc.). Starter version: **2.0.0**.
Every demo is a light-DOM web component with its own HTML, SCSS and JS.

## Choose the right starter

| Starter                     | Purpose                                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| `Mini-Projects--small-vite` | Component collections in a shared `.projects-container` grid, with Vite compiling SCSS and bundling assets. Use this for new collections. |
| `Simple`                    | An individual demo or full page, without the shared collection grid.                                                                      |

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

1. Run `pnpm new <category> <tag>` (for example `pnpm new toggle toggle-btn-1`). It creates
   `src/components/<category>/<tag>/<tag>.{html,scss,js}`; the SCSS starts from the
   category's `_boilerplate.scss` when there is one.
2. Put the tag inside a `.project` block in `index.html`:
   `<div class="project toggleBtn1"><h2 class="project-title">toggleBtn1</h2><div class="bg"><toggle-btn-1></toggle-btn-1></div></div>`.
3. Write the demo markup in the `.html` file and its styles in the `.scss` file. If it needs
   JavaScript, add a `setup()` method to the class and query inside the element (`this.querySelector`).
4. Run `pnpm check` and inspect the page at desktop and mobile widths.

```
src/
├── app.js                  normalize + global Sass + every component
├── components/
│   ├── index.js            import.meta.glob("./*/*/*.js", { eager: true })
│   ├── base/               BaseComponent, defineComponent, display: contents
│   └── <category>/
│       ├── _boilerplate.scss
│       └── <tag>/<tag>.{html,scss,js}
├── sass/
│   ├── style.scss          @forward "Abstracts" (global CSS, emitted once)
│   └── Abstracts/          _abstracts.scss = tokens only; the rest emit the global CSS
├── utils.js                optional helpers; copy what a demo needs into its category
└── css/normalize.css
```

| Rule                                                                            | Why                                                                                   |
| ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Component SCSS uses `@use "@/sass/Abstracts/abstracts" as *;` only              | `Abstracts/` itself emits the global CSS; using it would repeat it in every component |
| JavaScript lives in `setup()` and queries inside the element                    | Demos never control each other                                                        |
| Light DOM, `display: contents` on the element                                   | The demo keeps the global tokens and stays a flex child of `.bg`                      |
| Helpers shared by one category live in that category (`toggle/toggle-utils.js`) | Each demo folder stays readable on its own                                            |
| Children of the tag move into `[data-label]`                                    | One demo can be reused with different text                                            |

`tests/components.test.js` checks that every folder defines the tag named after it, that every
tag is on the page and that no component stylesheet loads the global `Abstracts` folder.
Vite aliases `@` and `~` point to `src/` and the project root respectively.
Put bundled images in `src/assets/`, and files that need to be copied unchanged in `public/`.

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

Run `pnpm test` for the component, JavaScript and Sass regression checks. `getAverage()`
returns `NaN` for an empty sample. `addGlobalEventListener()` handles nested targets,
passes the matching element as the second callback argument, and returns a cleanup
function. `copyToClipboard()` returns a promise that callers should await or catch.
`createElement()` supports space-separated classes and boolean HTML attributes;
ARIA/data values of `false` remain explicit values.

`colorTest()` uses the palette in `Abstracts/_colors.scss`: it returns a CSS
variable by default or the literal color with its third argument set to `true`.
Unknown palette keys raise a Sass error.
