import assert from "node:assert/strict";
import test from "node:test";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const componentsDir = fileURLToPath(new URL("../src/components/", import.meta.url));
const indexHtml = await readFile(new URL("../index.html", import.meta.url), "utf8");

async function findComponentFolders() {
  const folders = [];

  for (const category of await readdir(componentsDir, { withFileTypes: true })) {
    if (!category.isDirectory() || category.name === "base") continue;

    const categoryDir = path.join(componentsDir, category.name);

    for (const entry of await readdir(categoryDir, { withFileTypes: true })) {
      if (entry.isDirectory()) folders.push({ tag: entry.name, dir: path.join(categoryDir, entry.name) });
    }
  }

  return folders;
}

async function findScssFiles(directory) {
  const files = [];

  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await findScssFiles(file)));
    else if (entry.name.endsWith(".scss")) files.push(file);
  }

  return files;
}

const folders = await findComponentFolders();

test("every component folder defines the custom element named after it", async () => {
  for (const { tag, dir } of folders) {
    const source = await readFile(path.join(dir, `${tag}.js`), "utf8");
    const defined = [...source.matchAll(/defineComponent\("([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(defined, [tag], `${tag}.js must define exactly <${tag}>`);
  }
});

test("every component is placed on the page", () => {
  for (const { tag } of folders) {
    assert.ok(indexHtml.includes(`<${tag}`), `index.html does not use <${tag}>`);
  }
});

test("component styles load tokens only, never the global Abstracts folder", async () => {
  for (const file of await findScssFiles(componentsDir)) {
    const source = await readFile(file, "utf8");
    const globalUse = /@use\s+"[^"]*\/Abstracts"/.test(source);
    assert.ok(!globalUse, `${path.relative(componentsDir, file)} re-emits the global CSS; use .../abstracts`);
  }
});
