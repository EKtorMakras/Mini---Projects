// Gallery for every JS mini project in this folder (dev server only; projects keep their own setup).
// A project = the first folder (going down) that has an index.html; deeper pages belong to it.
import { defineConfig } from "vite";
import { existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";

const ROOT = import.meta.dirname;
const IGNORED_DIRS = new Set([
    "node_modules",
    "dist",
    "src",
    ".git",
    ".vscode",
]);
const VIRTUAL_ID = "virtual:topics";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

const toPosix = (path) => path.split(sep).join("/");

// "3)API_Projects" → "API Projects", "Dark-Mode-6--Google-copy" → "Dark Mode 6 — Google copy"
function prettifyName(name) {
    return name
        .replace(/^\d+\)\s*/, "")
        .replace(/--/g, " — ")
        .replace(/[-_]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function findProjectDirs(dir) {
    const found = [];
    for (const name of readdirSync(dir)) {
        if (IGNORED_DIRS.has(name) || name.startsWith(".")) continue;

        const fullPath = join(dir, name);
        if (!statSync(fullPath).isDirectory()) continue;

        if (existsSync(join(fullPath, "index.html"))) found.push(fullPath);
        else found.push(...findProjectDirs(fullPath));
    }
    return found;
}

function readProject(projectDir) {
    const path = toPosix(relative(ROOT, projectDir));
    const segments = path.split("/");
    // Projects with their own package.json need their own install/dev command to work fully.
    const isStandalone = existsSync(join(projectDir, "package.json"));

    return {
        path: `${path}/`,
        category:
            segments.slice(0, -1).map(prettifyName).join(" / ") || "Other",
        title: prettifyName(segments.at(-1)),
        slug: segments.at(-1),
        tags: [],
        status: isStandalone ? "own package.json" : "",
    };
}

function getProjects() {
    return findProjectDirs(ROOT).map(readProject);
}

function projectsPlugin() {
    return {
        name: "mini-projects-index",
        resolveId: (id) => (id === VIRTUAL_ID ? RESOLVED_ID : null),
        load: (id) =>
            id === RESOLVED_ID
                ? `export default ${JSON.stringify(getProjects())};`
                : null,
        configureServer(server) {
            const refresh = (file) => {
                if (!file.endsWith(`${sep}index.html`) && !file.endsWith(sep))
                    return;

                const module = server.moduleGraph.getModuleById(RESOLVED_ID);
                if (module) server.moduleGraph.invalidateModule(module);
                server.ws.send({ type: "full-reload" });
            };
            server.watcher.on("add", refresh);
            server.watcher.on("unlink", refresh);
        },
    };
}

// Adds the floating navigation (src/ui/topic-bar.js) to every project page, so projects stay untouched.
function topicBarPlugin() {
    const homePage = resolve(ROOT, "index.html");
    const isProjectPage = (file) =>
        file !== homePage && !file.includes(`${sep}node_modules${sep}`);

    return {
        name: "topic-bar",
        transformIndexHtml: {
            order: "pre",
            handler(html, context) {
                if (!isProjectPage(resolve(context.filename))) return html;
                return [
                    {
                        tag: "script",
                        attrs: { type: "module", src: "/src/ui/topic-bar.js" },
                        injectTo: "body",
                    },
                ];
            },
        },
    };
}

export default defineConfig({
    base: "./",
    plugins: [projectsPlugin(), topicBarPlugin()],
    server: {
        watch: { ignored: ["**/node_modules/**", "**/dist/**"] },
    },
});
