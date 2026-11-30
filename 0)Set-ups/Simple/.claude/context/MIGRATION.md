# Standalone starter maintenance

The standalone starter is 0)Set-ups/Simple. The original used plain HTML, native
JavaScript modules, CSS and an empty optional SCSS entry. It had no Vue CLI, Vite,
package manifest or Node version requirement.

Version 1.0.0 keeps static hosting and adds dependency-free Node 24 helper/entry
checks, formatting defaults and standalone-specific guidance. Broken shared helpers
were corrected, keyboard focus restored, and unused external fonts/icon scripts and
an empty generated source map removed. Negative day offsets, invalid relative dates,
random-sort shuffling and leftover text nodes on clearing children were corrected.

There are two deliberate style modes: direct CSS, or optional shared Sass compilation
into committed CSS. No bundler or per-project dependencies are installed.

## Migrated descendants

All 10 projects with the Simple layout (`css/base.css`, `js/utils.js` and a flat
page-style entry) have been updated to the 1.0.0 maintenance setup. The multi-page
view-transition sidebar also inherits this layout, though it loads only style.css.
Each keeps its own demo source and runs without installed dependencies.

The exact scope is recorded in scripts/standalone-projects.json at the repository
root. Run `node scripts/check-standalones.mjs` there for the 10 descendants plus this
starter: helper/entry tests, shared lint/format checks and Sass/CSS parity.
Copies of the removed `Mini-Projects--big` starter and earlier classic-script demos
now use the static layout in `Mini--Projects/Js_mini-projects/CLAUDE.md` (2026-11-30).
Projects with independent tooling are separate.

Changes preserve existing page layout, assets and external resources. Shared helper
fixes and keyboard focus were applied. In Text-reveal-on-scroll, five incomplete
paragraph closing tags were repaired. Sass output and source maps were regenerated
for nine Sass projects; Dark-Mode-5--cool-icon-rotation remains CSS-only.

Validation: all 110 tests passed across the starter and 10 descendants, along with
lint, formatting and Sass/CSS parity. DOM emulation initialized all 12 descendant
HTML pages and exercised both theme toggles plus the custom cursor. No real-browser
visual verification was performed for popovers, scroll timelines or view transitions.

Projects:

- `Mini--Projects/Sections_Designs&Effects/1)Basic__Sections/Our-Team/Our-Teams-Section-1--Bubble-zoom`
- `Mini--Projects/Sections_Designs&Effects/2)Effects/Scroll_Effects/Parallax/Parralax-Effect-3b--mask-image`
- `Mini--Projects/Sections_Designs&Effects/2)Effects/Scroll_Effects/Parallax/Parralax-Effect-3a--text-mask-image`
- `Mini--Projects/Sections_Designs&Effects/2)Effects/Scroll_Effects/Reveal-On-Scroll/Text-reveal-on-scroll`
- `Mini--Projects/Animations/1)Generic-Animations/Big/Animating-Perspectives`
- `Mini--Projects/Generic_mini-projects/Big/Colorful-Cursor`
- `Mini--Projects/Js_mini-projects/Dark_Mode/Dark-Mode-6--Google-copy`
- `Mini--Projects/Js_mini-projects/Dark_Mode/Dark-Mode-5--cool-icon-rotation`
- `Mini--Projects/UI-Components/Primary/Menus/Sidebars/Sidebar3--html-popover`
- `Mini--Projects/UI-Components/Primary/Menus/Sidebars/Sidebar4--view-transitions`
