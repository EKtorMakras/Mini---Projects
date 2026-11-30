# JS Mini Projects

Every vanilla JS mini project, one folder each, grouped by category folder.

```sh
nvm use
pnpm install
pnpm dev     # http://localhost:3000 — gallery of all projects
pnpm check   # lint + prettier for the gallery files only
```

- The gallery (`index.html`, `src/`, `vite.config.js`) lists every project automatically: a project is the first folder with an `index.html`; deeper pages belong to it.
- Categories come from the folders (`3)API_Projects/1)General` → "API Projects / General"); titles from the project folder name.
- Every project page gets a floating bar (Topics palette with `Ctrl K`, prev/next inside the category, home). Projects themselves are not modified.
- Projects marked "own package.json" have their own tooling: run them from their folder for full functionality.
- Dev server only: the projects are heterogeneous, so there is no combined build.
