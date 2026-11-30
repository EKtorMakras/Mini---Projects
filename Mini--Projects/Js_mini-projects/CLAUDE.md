# CLAUDE.md — JS Mini Projects gallery

The files at this folder's root (`index.html`, `src/`, `vite.config.js`, `package.json`) are a dev-only gallery over the mini projects below them. They are not a collection starter and contain no `projects-container`, so `scripts/check-collections.mjs` ignores them.

- Do not edit projects to fit the gallery; the floating bar is injected by the `topic-bar` Vite plugin.
- Add a project by creating a folder with an `index.html` inside a category folder.
- `src/ui/` is a copy of the one in `Testing-Things/Css-Playground` (also in Js-Playground and Js-Challenges); keep them in sync.
- `pnpm check` lints/formats only the gallery files.

## Project layout (homogenization in progress)

Target layout for every project (close to `0)Set-ups/Simple`, static: no bundler needed to run):

```
<Project>/
  index.html      # lang, descriptive <title> (meta description optional), css links, <script src="./js/main.js" type="module"> in <head>
  style.scss      # Sass entry; extra partials in scss/_*.scss, used via @use/@forward (no @import, no global map-get)
  css/style.css   # compiled from style.scss and committed (no source map); vendor css (normalize) also in css/
  js/main.js      # entry module; other modules in js/
  assets/         # images, audio, fonts (CSS urls are relative to css/: url("../assets/x.jpg"))
  README.md       # optional
```

Converting a project:

1. `git mv` files into the layout (keeps history); fix asset paths in SCSS/JS/HTML.
2. Plain CSS becomes `style.scss` as-is (valid SCSS). Compile from this folder's root: `node_modules/.bin/sass <dir>/style.scss <dir>/css/style.css --no-source-map`, and compare with the old CSS.
3. Rewrite `index.html` head in the layout above; keep the body markup, CDN links and integrity attributes.
4. JS: `type="module"`; `var`/unneeded `let` → `const`. Before switching a classic script to a module, check for inline handlers (`onclick="fn()"`) and globals shared across several script files: expose them explicitly or keep them classic.
5. Format with the starter config: `node_modules/.bin/prettier --config "../../0)Set-ups/Simple/.prettierrc.cjs" --write <dir>/index.html <dir>/style.scss <dir>/scss <dir>/js`.
6. Check in the gallery: same look, interactions work, no 404s in the network tab.

Skip projects with their own `package.json` and those listed in `scripts/standalone-projects.json`: they have their own tooling.

Status: all 83 eligible projects use this layout. Skipped (own tooling): Dark-Mode-4, 5, 6 and CRUD_Apps/MicroPosts.

Kept as classic scripts (several files sharing globals, loaded in order): Libraries/Fetch-Methods-Library, Libraries/Xml-methods-Library, Github-Finder/githubfinder, Weather-App-1, CRUD_Apps/Book-List. Media/Video/Custom-video-player keeps its older reference copy in `custom-video-player/` untouched.

Known external failures (not caused by the layout): Products--single-product (course API blocks CORS from localhost), Task-List-4--no-form (a remote resource returns 403).
