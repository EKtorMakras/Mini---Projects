import { readdir, readFile, access } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join, relative } from "node:path";
import { spawn } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const command = process.argv[2] ?? "check";
if (!["check", "outdated", "audit"].includes(command)) {
  console.error("Usage: node scripts/check-collections.mjs [check|outdated|audit]");
  process.exit(1);
}

// Only collection pages belong to this starter; do not sweep in standalone or Vue demos.
async function findCollections(directory) {
  const projects = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (!entry.isDirectory() || ["node_modules", "dist", ".git", ".vscode"].includes(entry.name)) continue;
    const path = join(directory, entry.name);
    try {
      const html = await readFile(join(path, "index.html"), "utf8");
      if (html.includes("projects-container")) {
        projects.push(path);
        continue;
      }
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
    }
    projects.push(...(await findCollections(path)));
  }
  return projects;
}

function run(directory) {
  return new Promise((resolve, reject) => {
    const child = spawn("pnpm", [command], {
      cwd: directory,
      stdio: "inherit",
      shell: false,
    });
    child.on("error", reject);
    child.on("close", (code) => resolve(code ?? 1));
  });
}

const projects = [
  join(root, "0)Set-ups/Mini-Projects--small-vite"),
  ...(await findCollections(join(root, "Mini--Projects"))).sort(),
];
const failures = [];
for (const project of projects) {
  console.log(`\n${relative(root, project)}: ${command}`);
  try {
    await access(join(project, "package.json"));
    if ((await run(project)) !== 0) failures.push(relative(root, project));
  } catch (error) {
    console.error(error.message);
    failures.push(relative(root, project));
  }
}
console.log(`\n${projects.length - failures.length}/${projects.length} projects passed ${command}.`);
if (failures.length) {
  console.error("Projects needing attention:\n" + failures.join("\n"));
  process.exitCode = 1;
}
