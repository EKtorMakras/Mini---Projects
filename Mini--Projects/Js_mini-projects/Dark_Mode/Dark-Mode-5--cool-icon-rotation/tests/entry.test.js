import assert from "node:assert/strict";
import test from "node:test";
import { readFile, access, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = new URL("../", import.meta.url);
const isLocal = (resource) => !/^(?:#|\/\/|[a-z][a-z\d+.-]*:)/i.test(resource);

test("every HTML page loads existing local assets and modules", async () => {
  const files = (await readdir(root)).filter((file) => file.endsWith(".html"));
  assert.ok(files.includes("index.html"));
  for (const file of files) {
    const html = await readFile(new URL(file, root), "utf8");
    assert.match(html, /<script[^>]*type=["']module["']/);
    const resources = [...html.matchAll(/(?:src|href)=["']([^"']+)["']/g)];
    for (const [, resource] of resources) {
      if (isLocal(resource)) await access(new URL(resource.replaceAll("&amp;", "&"), new URL(file, root)));
    }
  }
});

test("JavaScript modules parse without a build step", async () => {
  for (const file of await readdir(new URL("js/", root))) {
    if (!file.endsWith(".js")) continue;
    const parsed = spawnSync(process.execPath, ["--check", fileURLToPath(new URL(`js/${file}`, root))], {
      encoding: "utf8",
    });
    assert.equal(parsed.status, 0, `${file}: ${parsed.stderr}`);
  }
});

test("loaded styles retain visible keyboard focus and resolve local assets", async () => {
  const html = await readFile(new URL("index.html", root), "utf8");
  const resources = [...html.matchAll(/href=["']([^"']+\.css(?:\?[^"']*)?)["']/g)];
  let styles = "";
  for (const [, resource] of resources) {
    if (!isLocal(resource)) continue;
    const url = new URL(resource, root);
    const css = await readFile(url, "utf8");
    styles += css;
    for (const [, asset] of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) {
      if (isLocal(asset)) await access(new URL(asset, url));
    }
  }
  assert.match(styles, /:focus-visible\s*\{\s*outline: 2px solid currentColor;/);
});
