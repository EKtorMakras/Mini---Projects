# Standalone mini-project starter

Version 1.0.0. One independent demo occupies the page. Start here for a small
HTML/CSS/vanilla JavaScript experiment; use `Mini-Projects--small-vite` for a grid
of component demos.

## Run and edit

Copy this directory, update the title/description and add the demo inside
`main.container`. Use a local HTTP server such as VS Code Live Server, opened at
this directory, rather than opening `index.html` through `file://`: the browser
loads native JavaScript modules over HTTP.

- `index.html`: page markup and local stylesheet/module references.
- `css/base.css`: shared reset, layout and keyboard focus.
- `css/style.css`: page styles when writing plain CSS.
- `js/main.js`: entry and page initialization; modules are deferred automatically.
- `js/DOM.js`: shared DOM references when needed.
- `js/data.js`: optional page data/API configuration.
- `js/utils.js`: reusable helpers.
- `.claude/context/`: code style and maintenance notes.

The page needs no Node installation, bundler or dependency installation to run.
`package.json` only declares ES modules and dependency-free test commands.
For checks, use Node 24 (`nvm use`), then `node --test` or `pnpm check`.
There is no need to run `pnpm install` or create a `node_modules` directory here.

## Optional Sass

The starter works with plain CSS. If the demo needs Sass, use a shared Dart Sass
installation and run from this directory:

```sh
sass --watch style.scss:css/style.css --no-source-map
```

Alternatively, run the pinned compiler from pnpm's shared tool cache:

```sh
pnpm dlx sass@1.105.1 --watch style.scss:css/style.css --no-source-map
```

In Sass mode, edit `style.scss` and commit its compiled `css/style.css` so the page
can still be served as static files. Do not edit both versions independently.
Configure any editor Sass extension with the same input/output paths. The starter
itself does not require an extension or manage its installed compiler version.

## Checks and code style

`node --test` covers helper edge cases, module syntax and local entry asset paths.
Prettier/editor defaults are provided without installing formatter packages here.
Inside this repository, also run:

```sh
node scripts/check-simple.mjs
```

That command runs the tests, ESLint and Prettier using the tooling already installed
in the neighboring Vite collection starter. It adds no dependencies to this starter.
A copied project can run the Node tests independently and use its editor formatter.

`getAverage()` returns `NaN` for no numbers. Delegated events handle nested targets,
pass the matching element as a second callback argument and return cleanup.
Clipboard writes return a promise. `createElement()` accepts multiple class names
and boolean attributes while preserving explicit ARIA/data false values.
`arrShuffle()` shuffles in place; `deleteChildElements()` removes text nodes too.
`getNextDay()` supports negative integer offsets and cycles of 1–7 days.
Invalid relative-date inputs raise `RangeError`.

## When to use Vite

Keep this static workflow for small pages with local modules and CSS. Consider Vite
when the project needs npm package imports, processed assets, automatic Sass/HMR
or a bundled production output. Page count alone does not determine the choice.
Existing standalone projects require a separate review before migration; they have
not been overwritten with this starter.
