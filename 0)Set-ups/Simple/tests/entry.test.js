import assert from "node:assert/strict";
import test from "node:test";
import { readFile, access, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = new URL("../", import.meta.url);

test("HTML loads existing local styles and a deferred module entry", async () => {
  const html = await readFile(new URL("index.html", root), "utf8");
  assert.match(html, /<script\s+src="\.\/js\/main\.js"\s+type="module"/);
  assert.match(html, /<main class="container">/);
  const resources = [...html.matchAll(/(?:src|href)="(\.\/[^"#?]+)"/g)];
  assert.ok(resources.length > 0);
  for (const [, resource] of resources) await access(new URL(resource, root));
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

test("base styles keep keyboard focus after resets", async () => {
  const css = await readFile(new URL("css/base.css", root), "utf8");
  assert.doesNotMatch(css, /outline:\s*none/);
  assert.match(css, /:focus-visible\s*\{\s*outline: 2px solid currentColor;/);
});
