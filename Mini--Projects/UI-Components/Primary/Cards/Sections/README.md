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

## Sass layout (2026-11-30)

`src/sass/Abstracts/` holds the global Sass (`_abstracts.scss` = tokens only, `_index.scss`
emits the global CSS). Demo styles live in `src/sass/Projects/<category>/_<demo>.scss`, one
partial per demo. The compiled CSS is byte-identical to the previous layout.
