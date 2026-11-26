# Code style for standalone mini projects

## Structure and scope

Use semantic HTML, native JavaScript modules and CSS/optional SCSS. One independent
demo fills the page; do not add collection grids, frameworks or bundler conventions
without a concrete requirement. Keep assets and module imports relative with explicit
file extensions. Browser modules do not resolve bare npm package names.

Put page markup in index.html, common CSS in css/base.css and page styles in
css/style.css. In Sass mode, style.scss produces css/style.css; retain the compiled
CSS for static hosting. Keep native browser asset URLs pointing to files that exist.

## Formatting and JavaScript

Follow the provided EditorConfig and Prettier config: two spaces, double quotes,
semicolons, LF, 120-character width and one HTML attribute per line. Prefer const,
descriptive camelCase names and named helper exports. Use modules rather than globals.
Initialize directly from the module entry; its execution is already deferred.

Scope queries and listeners to the relevant page elements. Handle missing optional
markup explicitly. Return cleanup from reusable listeners/timers, and handle rejected
promises. Use textContent for plain text; innerHTML is reserved for trusted templates.
sanitizeInput() only escapes text as HTML; it is not a general HTML sanitizer.

## HTML and CSS

Use meaningful headings, labels, buttons, alt text and document title/description.
Retain visible keyboard focus, including when adding a control reset. New animations
should respect prefers-reduced-motion. Preserve existing demo behavior and attribution.

Keep demo selectors descriptive and avoid unnecessary specificity or !important.
Use CSS custom properties for runtime values. For Sass use @use/@forward and built-in
sass modules rather than deprecated imports/global helpers. Add external fonts/icons
only when a demo actually uses them. Do not put a personal external service token
or account-specific script in the generic starter.

## Validation

Run node --test (or pnpm check) with Node 24; there are no packages to install here.
In this repository, node scripts/check-simple.mjs runs tests, ESLint and Prettier
using the existing shared collection tooling. Copied projects can use their editor's
formatter and run the tests independently. If Sass is enabled, recompile and commit
CSS after changes. Check HTTP module loading and interactions, and report when real
browser visual verification is unavailable.

Updating this starter does not update existing standalone projects. Review each
project's own entry and tooling before applying changes; some already have a builder.
