# Code style for mini UI projects

## Scope and formatting

These projects use semantic HTML, vanilla JavaScript modules and SCSS/CSS.
Prefer small independent demos over framework, router or state-library abstractions.
Prettier owns formatting: two spaces, double quotes in JS, semicolons, LF endings,
120-character print width and one HTML attribute per line. ESLint owns code quality.
Run the project commands rather than adding competing formatter rules.

## Project structure

Collection demos share `.projects-container` and `.project` wrappers. Keep the
collection layout separate from each demo's styles and logic. A standalone/full-page
project has a different starter; do not introduce collection wrappers into it.

Each project is self-contained: never import code, styles or a base class from another
project. Copy what it needs instead.

Vite collections (starter 2.0.0) keep the HTML entry at the project root and load
`src/app.js`. Every demo is a light-DOM custom element in
`src/components/<category>/<tag>/` with its own `.html`, `.scss` and `.js`, registered
through the project's own `components/base/base-component.js`. Demo JavaScript lives in
the class's `setup()` and queries inside the element. Global Sass lives in
`src/sass/Abstracts/`; component SCSS uses only its tokens-only `_abstracts.scss`.
Collections that are not components keep demo styles in `src/sass/Projects/`, one
category folder with one `_<demo>.scss` per demo and an `_index.scss` forwarding them.
Existing projects may retain older module names to preserve imports and selectors.
Preserve filename casing and use explicit relative imports with extensions.

Put bundled assets in `src/assets/`. Use `new URL("./asset.png", import.meta.url)`
for dynamic JS assets so Vite can rewrite URLs. `public/` is for files copied without
processing. Existing root asset folders are allowed when referenced by Vite-managed
HTML or Sass. Never leave asset URLs pointing to source directories in a built page.

## JavaScript

Use `const` by default and `let` only for reassignment. Use named exports for shared
helpers, descriptive camelCase variables/functions and PascalCase classes. Choose
names that explain the demo and element (`toggleButton`, `menuContainer`), rather
than abbreviations or unexplained numbered variables in new code.

Scope DOM queries and event handlers to the demo container so demonstrations do
not accidentally control one another. Initialize after the DOM is available; module
scripts are deferred. Do not add unnecessary DOMContentLoaded wrappers. Check
optional elements before using them, and report missing required markup clearly.

Prefer `textContent` for plain text. Use `innerHTML` only for trusted template markup,
not unchecked user/API content. Use buttons for actions and anchors for navigation.
Keep `preventDefault()` local to demo actions that actually need it. Handle rejected
promises and provide cleanup when adding reusable timers, observers or listeners.

Console/debugger are allowed in local development and flagged by production lint.
Prefix intentionally unused arguments/variables with `_`; do not suppress entire
files to conceal application errors. Keep vendor code separate, preserve its license
and avoid reformatting or linting third-party bundles as application code.

## HTML and accessibility

Preserve demo IDs, classes, data attributes and section markers when migrating.
New demos should use a unique descriptive class prefix; use BEM-style elements and
modifiers within it. Keep existing selector conventions unless changing all related
HTML, JS and Sass together. Do not rename selectors just for consistency.

Use appropriate headings, labels, alt text and button types. Interactive controls
must work with the keyboard and retain a visible focus state. For new animations,
respect `prefers-reduced-motion`; avoid adding motion to essential interactions.

## SCSS and CSS

Use `@use`/`@forward` for Sass dependencies. Use built-in modules (`sass:math`,
`sass:color`, `sass:map`, `sass:list`, `sass:meta`, `sass:string`) and `math.div()`
instead of deprecated global functions and arithmetic slash division. CSS font
`@import url(...)` is distinct from deprecated Sass imports.

Prefer CSS custom properties for values changed at runtime or overridden per demo;
use Sass variables/maps for compile-time tokens and mixins for repeated behavior.
Keep demo styles within their class prefix and avoid leaking generic selectors into
other demos. Keep nesting readable and avoid unnecessary specificity or `!important`.
Use logical properties where they improve layouts. Preserve intentional pixel values
in visual experiments; do not blindly convert units or redesign during migration.

## Validation and maintenance

Use Node 24.x and pnpm 10 for the current collection starter. Commit package changes
with their lockfile. Install with `pnpm install --frozen-lockfile` for reproducibility.
Run `pnpm check` (lint, formatting check, production build) after changes. Use
`pnpm lint:fix` and `pnpm format` deliberately; check the resulting diff.

For tooling/Sass migrations, compare compiled CSS before/after as well as building.
Check asset paths and inspect dev and production pages at narrow/wide widths when
browser access is available. Exercise interactive controls and inspect runtime errors.
State explicitly when visual/runtime verification could not be performed.

Updating the starter does not update copied projects automatically. Record the
starter version in each collection README. Keep migrations focused on tooling,
compatibility and concrete broken paths; preserve demonstrations, attribution and
project-specific settings. Do not overwrite a project's source with starter samples.
