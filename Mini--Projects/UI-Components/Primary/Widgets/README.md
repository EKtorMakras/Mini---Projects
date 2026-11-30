# Widgets

Interactive UI widgets as light-DOM web components, built from collection starter **2.0.0**.
Each one is a reusable version of an older standalone project, which stays in place.

| Tag                  | Based on                             | Content and attributes                                                                   |
| -------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------- |
| `<faq-accordion-1>`  | Accordions/FAQ-Section-1             | Children `<p data-question="...">answer</p>`; `single` keeps one open                    |
| `<tabs-1>`           | Tabs/Tabs-1                          | Children `<section data-tab="Label">`; `active="2"`; arrow keys, Home, End               |
| `<modal-1>`          | Pop-ups/Modals/Modal-2               | Children are the body; `button-label`, `heading`; native `<dialog>`                      |
| `<sidebar-1>`        | Sidebars/Sidebar2--overlay           | Children are the panel (a list of links); overlay click and Escape close it              |
| `<select-menu-1>`    | Select-Menus/Select-Menu-1           | Children `<option value>`; `placeholder`; `change` event, `value` property               |
| `<image-carousel-1>` | Images/Image-Carousel-2--autoslide   | Children `<img>`; `autoplay`, `interval`; pauses on hover/focus, off with reduced motion |
| `<theme-toggle-1>`   | Dark_Mode/Dark-mode-2--local-storage | Children are the label; `target` selector (default: its tile), `storage-key`             |

## Structure

Each widget lives in `src/components/<category>/<tag>/` (`.html`, `.scss`, `.js`).
`components/base/` holds this project's own `BaseComponent` and `uniqueId()` for ARIA ids.
Children written inside a tag are copied into the widget's `[data-label]` element, and
`setup()` turns them into the widget. See the starter README for the shared rules.

## Commands

Node 24.x, pnpm 10.34.6: `nvm use`, `pnpm install --frozen-lockfile`, `pnpm dev`,
`pnpm check` (tests, lint, formatting, build), `pnpm new <category> <tag>`.
Follow the repository [code style](../../../../.claude/context/CODE_STYLE.md) and root `CLAUDE.md`.
