# Collection migration inventory

## Starter 2.0.0 (2026-11-30)

Every demo is a light-DOM web component (`src/components/<category>/<tag>/`), registered by
the project's own `components/base/base-component.js`. Global Sass moved to `src/sass/Abstracts/`
with a tokens-only `_abstracts.scss`; the starter's compiled CSS is byte-identical to 1.0.0.
New: `pnpm new <category> <tag>`, `tests/components.test.js`.

| Change                                    | Collections                                                                                                                                                          |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Converted to components                   | Progress Bars, Progress Steps, TypeWriter, Text Effects General, Social Menus, Menu Hover Effects, Icon Menus, Sign-in Forms (Small), Images Effects, Cards Part 1/2 |
| Already components                        | Buttons Part 1/2, Loaders (left as they were)                                                                                                                        |
| New                                       | Primary/Widgets (7 widgets from older standalone pages)                                                                                                              |
| Recreated from 2.0.0                      | Contact Forms, Newsletter Forms, Credit Cards, Testimonial Boxes, Timelines, Tooltips, Background Designs (empty placeholders)                                       |
| Sass layout aligned, one partial per demo | Tables, Pricing Panels, Animations Small, Text Animations, Generic Small, Search Bars, Border Effects, Cards Sections, Boxes & Shapes                                |
| Removed                                   | Buttons__Web-Components; the `Mini-Projects--small` and `Mini-Projects--big` starters                                                                                |

Checks: compiled CSS rules match the previous builds (plus the `display: contents` rule;
image URLs moved to `public/img/` where markup moved into components). Every converted page
was loaded in a browser: all tags defined and rendered, no console errors, images load,
interactive demos respond. Pixel-level visual comparison was not done.

Migration: 2026-10-10. All 32 collections below now use starter 1.0.0 tooling
(Node 24, pnpm 10, Vite 8, ESLint 10).

These are candidates based on `.projects-container` in the page markup. This
identifies the collection layout, not proof of which exact starter was copied.
Inspect each project before migration; individual/full-page demos use a separate
starter and should not be converted just because they have an `index.html`.

## Existing Vite collections

Both Buttons projects and Loaders were upgraded from Vite 4 / ESLint 8,
retaining their own sources and demo markup.

- `Mini--Projects/UI-Components/Primary/Buttons/Buttons__Part-1`
- `Mini--Projects/UI-Components/Primary/Buttons/Buttons__Part-2`
- `Mini--Projects/UI-Components/Secondary/Loaders`

## Collections migrated from static setup

- `Mini--Projects/Animations/1)Generic-Animations/Small`
- `Mini--Projects/Animations/Text-Animations`
- `Mini--Projects/Generic_mini-projects/Small`
- `Mini--Projects/Sections_Designs&Effects/1)Basic__Sections/Pricing_Panels`
- `Mini--Projects/UI-Components/Primary/Backgrounds/Background__Designs`
- `Mini--Projects/UI-Components/Primary/Backgrounds/Background__Effects`
- `Mini--Projects/UI-Components/Primary/Cards/Sections`
- `Mini--Projects/UI-Components/Primary/Cards/Small/Cards__Part-1`
- `Mini--Projects/UI-Components/Primary/Cards/Small/Cards__Part-2`
- `Mini--Projects/UI-Components/Primary/Forms/Contact__Forms`
- `Mini--Projects/UI-Components/Primary/Forms/Newsletter__Forms`
- `Mini--Projects/UI-Components/Primary/Forms/Sign-in--Sign-up__Forms/Small`
- `Mini--Projects/UI-Components/Primary/Images-Effects`
- `Mini--Projects/UI-Components/Primary/Menus/Icon-Menus`
- `Mini--Projects/UI-Components/Primary/Menus/Menu-Hover-Effects/Menu-Hover-Effects--Text`
- `Mini--Projects/UI-Components/Primary/Menus/Social_Menus`
- `Mini--Projects/UI-Components/Secondary/Border__Effects`
- `Mini--Projects/UI-Components/Secondary/Boxes__&__Shapes`
- `Mini--Projects/UI-Components/Secondary/Credit-Cards`
- `Mini--Projects/UI-Components/Secondary/Icon__Effects`
- `Mini--Projects/UI-Components/Secondary/Progress__Bars`
- `Mini--Projects/UI-Components/Secondary/Progress__Steps`
- `Mini--Projects/UI-Components/Secondary/Search-Bars__&__Inputs`
- `Mini--Projects/UI-Components/Secondary/Tables`
- `Mini--Projects/UI-Components/Secondary/Testimonial__Boxes`
- `Mini--Projects/UI-Components/Secondary/Text__Effects/General`
- `Mini--Projects/UI-Components/Secondary/Text__Effects/TypeWriter`
- `Mini--Projects/UI-Components/Secondary/Timelines`
- `Mini--Projects/UI-Components/Secondary/Tooltips`

## Procedure per project

1. Record the existing appearance and interactions; preserve project-specific
   content, scripts, SCSS, assets and attribution.
2. For Vite collections, port the starter's tooling files and merge any existing
   aliases or build options. Remove `.eslintrc.*` and `.eslintignore` when switching
   to flat config; transfer any project-specific rules deliberately.
3. For collections without Vite, move source files into `src/`, make the HTML entry
   load `src/js/main.js` as a module, and import the CSS/SCSS from that module. Remove
   links to generated CSS only once the SCSS build reproduces the original styles.
4. Check filename casing (some legacy folders use `Js`), imports, Sass modules and
   asset URLs. Port the project's own scripts; do not overwrite them with examples.
5. Install using Node 24 and the pinned pnpm version; generate the project's lockfile.
6. Run `pnpm check`, then verify the dev server and production preview at mobile and
   desktop widths. Test every interactive demo and check for missing assets/errors.
7. Record the starter version in the project's README. Migrate projects in small
   batches so regressions can be reviewed independently.

A periodic inventory and dependency check is sufficient for this repository for
now. A shared tooling package could reduce duplication later, but it would not
propagate changes to copied HTML, Sass or demo modules automatically.

## Migration details

- Legacy JS/Sass/CSS moved into `src/`; each collection retains its demos and
  assets. Existing root asset directories are processed by Vite. Generated CSS
  and source maps were removed; Vite builds CSS from Sass.
- Deprecated Sass imports, global functions, arithmetic division and color
  functions were migrated. Compiler warnings were addressed, not silenced.
- Eight collections had missing tablet breakpoint keys. Their responsive rules
  now use the existing 800px/1000px tokens. This corrects responsive behavior.
- Progress Bars had an invalid nested `@property`; its descriptors are now at
  top level. Social Menus had an unmatched closing script tag; it was removed.
  Its existing VanillaTilt bundle is preserved and imported from `src/js/vendor/`.
- Progress Steps was missing its Sass entry, abstract modules, several base modules
  and normalize stylesheet. Missing foundations were recovered from the matching
  Cards/Sections collection, retaining project-specific styles. Compared with its
  checked-in generated CSS, output differs in formatting, focus-rule order and
  modern Sass color serialization.
- Compiled CSS matched for 22 collections after normalizing whitespace and asset
  URL rewrites. For eight collections, only repaired responsive queries differ;
  Progress Bars differs only in the repaired `@property`. Progress Steps was compared
  with the original generated CSS because its original Sass was incomplete.
- Buttons Part 2 now imports its switch audio through Vite, replacing a source-only
  `/src/assets/` URL that would fail after deployment.
- Existing collections inherit root `CLAUDE.md`/`.claude/context/CODE_STYLE.md`; each starter ships
  copies for future projects. Corporate Vue dependencies and MCP setup were excluded.

Browser visual and interaction checks remain a manual follow-up: browser access was
not available for automated inspection. Build/CSS/path checks do not establish
runtime or visual parity for every demonstration.

## Completed automated checks

- `pnpm check` passed in all 32 collections and the current starter, with no lint
  warnings or Sass compiler warnings.
- All collection lockfiles and common tooling configs match the starter. A registry
  audit of that shared dependency tree reported no known vulnerabilities.
- Every local HTML/CSS asset URL in the 32 production outputs resolves to a file.
- Production bundles initialized successfully in DOM emulation for all 32 pages.
  Selected interaction assertions passed for Buttons Part 2, Sliding Forms, Social
  Menus/VanillaTilt, Progress Bars, Progress Steps and Search Inputs. These tests
  do not simulate layout, rendering, actual audio playback or external font services.

For periodic checks, run `node scripts/check-collections.mjs` from the repository
root. It checks all collection pages plus the starter, with per-project failures.
Use its `outdated` or `audit` argument for dependency reviews.
