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
Follow the repository [code style](../../../../../../.claude/context/CODE_STYLE.md) and root `CLAUDE.md`.
