import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const simple = process.argv[2] ? path.resolve(process.argv[2]) : path.join(root, "0)Set-ups/Simple");
const tooling = new URL("../0)Set-ups/Mini-Projects--small-vite/", import.meta.url);
const tests = spawnSync(process.execPath, ["--test"], { cwd: simple, stdio: "inherit" });
if (tests.error) throw tests.error;
if (tests.status !== 0) process.exit(tests.status ?? 1);

let ESLint, prettier, globals, config;
try {
  ({ ESLint } = await import(new URL("node_modules/eslint/lib/api.js", tooling)));
  prettier = await import(new URL("node_modules/prettier/index.mjs", tooling));
  ({ default: globals } = await import(new URL("node_modules/globals/index.js", tooling)));
  ({ default: config } = await import(new URL("eslint.config.js", tooling)));
} catch (error) {
  console.error("Shared tooling unavailable. Install dependencies in 0)Set-ups/Mini-Projects--small-vite first.");
  console.error(error.message);
  process.exit(1);
}

const eslint = new ESLint({
  cwd: simple,
  overrideConfigFile: true,
  overrideConfig: [...config, { files: ["js/**/*.js"], languageOptions: { globals: globals.browser } }],
});
const results = await eslint.lintFiles(["js/**/*.js", "tests/**/*.js", "*.{json,cjs}"]);
const formatter = await eslint.loadFormatter("stylish");
const lintOutput = formatter.format(results);
if (lintOutput) console.log(lintOutput);
let failed = results.some((result) => result.errorCount > 0);

async function checkFormatting(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (["node_modules", ".git", "coverage"].includes(entry.name)) continue;
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      await checkFormatting(file);
    } else if (/\.(html|css|scss|js|mjs|cjs|json|md)$/.test(entry.name)) {
      const info = await prettier.getFileInfo(file, { ignorePath: path.join(simple, ".prettierignore") });
      if (info.ignored) continue;
      const options = await prettier.resolveConfig(file);
      if (!(await prettier.check(await readFile(file, "utf8"), { ...options, filepath: file }))) {
        console.error(`Formatting: ${path.relative(simple, file)}`);
        failed = true;
      }
    }
  }
}
await checkFormatting(simple);
if (failed) process.exit(1);
console.log("Standalone starter: tests, lint and formatting passed (no local dependencies).");
