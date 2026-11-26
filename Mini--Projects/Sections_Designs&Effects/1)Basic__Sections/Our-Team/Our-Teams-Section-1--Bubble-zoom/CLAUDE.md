# Standalone mini project

Read @.claude/context/CODE_STYLE.md before editing.
This project uses the Simple starter (1.0.0), with its own demo markup/styles/logic.
Serve this directory over HTTP. Node 24 is only needed for `node --test` / `pnpm check`;
there are no packages to install and no bundler. See README.md for CSS/Sass mode.

Run `node scripts/check-standalones.mjs` from the repository root for shared lint,
formatting, helper/entry tests and Sass/CSS parity checks. It uses the existing
collection starter tooling, without installing dependencies in this project.
Preserve local selectors, assets, external resources and demo behavior. Do not copy
starter sample markup or reset styles over this project's implementation.
