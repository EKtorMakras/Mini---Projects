## Tooling (collection starter 1.0.0)

Migrated on 2026-10-10 to Node 24.x, pnpm 10.34.6 and Vite 8.
Run commands from this directory:

```sh
nvm use
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm preview
```

`pnpm check` checks JavaScript/JSON, formatting and the production build.
Use `pnpm lint:fix` / `pnpm format` to apply fixes. Deploy the contents of `dist/`.
The project's own demonstrations, selectors and assets are retained.
Follow the repository [code style](../../../../../.claude/context/CODE_STYLE.md) and root `CLAUDE.md`.

## Web components version

Every demo from `Buttons__Part-1` is a custom element in `src/components/<category>/<button-name>/`
(HTML, SCSS and JS together). Categories follow the UI sections: `generic`, `creative`,
`fill-on-hover`, `ripple`, `arrow`, `pulsing`, `border`, `neon`, `gradient` and `3d`.
Shaking belongs to `generic`; wavy and glassmorphism belong to `creative`.
`components/base/` contains an external `BaseButton` class. Its constructor accepts the demo HTML;
on connection it inserts the markup and copies the label into `[data-label]` elements.
Every demo declares its own named class outside `defineButton`, extends `BaseButton` and calls
`super(markup)` in its constructor. `defineButton(tagName, ElementClass)` only registers that class.
Each tag needs a distinct class because the custom-element registry cannot reuse a constructor.
Every template uses a native `<button type="button">`. Set button attributes directly in its HTML.
Only `fill-on-hover-btn-11`, `ripple-btn-3` and `glassmorphism-btn-2` need event handlers;
these classes keep their pointer calculations and listeners in a `setup(button)` method.
There is no template cache, attribute synchronization or shared pointer helper.
Labels are `<b>` elements; repeated decorative labels have `aria-hidden="true"`.
Component SCSS must `@use "@/sass/Abstracts/abstracts"` (tokens only), never the
whole `Abstracts` folder, which would re-emit the global CSS in every component.

Custom element names need a hyphen, but no `x-` prefix. The `3d` demos use
`<three-d-btn-1>` and `<three-d-btn-2>` so their tag names start with a letter.
