import assert from "node:assert/strict";
import test from "node:test";
import { compileString } from "sass";
import { fileURLToPath } from "node:url";
import { toProperCase, getAverage, arrGroupBy, getParameterValue, copyToClipboard } from "../src/js/utils.js";

test("string and average helpers handle empty input", () => {
  assert.equal(toProperCase(""), "");
  assert.equal(toProperCase("hELLO"), "Hello");
  assert.equal(getAverage(2, 4), 3);
  assert.equal(getAverage(-2, 0, 2), 0);
  assert.ok(Number.isNaN(getAverage()));
});

test("grouping accepts keys inherited by ordinary objects", () => {
  const items = ["constructor", "toString", "__proto__", "constructor"].map((kind) => ({ kind }));
  const result = arrGroupBy(items, "kind");
  assert.deepEqual(result.constructor, [items[0], items[3]]);
  assert.deepEqual(result.toString, [items[1]]);
  assert.deepEqual(result.__proto__, [items[2]]);
  assert.equal(Object.getPrototypeOf(result), Object.prototype);
  assert.deepEqual(arrGroupBy([], "kind"), {});
});

test("query parameters use literal names and ignore fragments", () => {
  globalThis.window = { location: { href: "https://example.test/?default=1" } };
  try {
    assert.equal(getParameterValue("a.b", "?axb=1&a.b=2"), "2");
    assert.equal(getParameterValue("foo", "?x=1#?foo=2"), null);
    assert.equal(getParameterValue("empty", "?empty"), "");
    assert.equal(getParameterValue("name", "?name=hello+world"), "hello world");
    assert.equal(getParameterValue("default"), "1");
  } finally {
    delete globalThis.window;
  }
});

test("clipboard callers can await success and handle rejection", async () => {
  const descriptor = Object.getOwnPropertyDescriptor(globalThis, "navigator");
  let written;
  Object.defineProperty(globalThis, "navigator", {
    configurable: true,
    value: {
      clipboard: {
        writeText: async (text) => {
          written = text;
        },
      },
    },
  });
  try {
    await copyToClipboard("hello");
    assert.equal(written, "hello");
    globalThis.navigator.clipboard.writeText = async () => {
      throw new Error("Denied");
    };
    await assert.rejects(copyToClipboard("hello"), /Denied/);
  } finally {
    Object.defineProperty(globalThis, "navigator", descriptor);
  }
});

const loadPaths = [fileURLToPath(new URL("../src/sass/01-Abstracts", import.meta.url))];

test("Sass helpers compile empty strings and palette values", () => {
  const { css } = compileString(
    `
    @use "sass:list";
    @use "functions" as f;
    @use "variables" as v;
    .probe {
      empty: list.length(f.str-explode(""));
      letters: list.length(f.str-explode("abc"));
      tokens: list.length(f.str-explode("a,b", ","));
      blue: v.color("blue-900");
      literal: f.colorTest("blue", "900", true);
      variable: f.colorTest("primary");
      base: f.colorTest("primary", null, true);
    }
  `,
    { loadPaths }
  );
  assert.match(css, /empty: 0;/);
  assert.match(css, /letters: 3;/);
  assert.match(css, /tokens: 2;/);
  assert.match(css, /blue: #1e3a8a;/);
  assert.match(css, /literal: #1e3a8a;/);
  assert.match(css, /variable: var\(--clr-primary-base\);/);
  assert.match(css, /base: hsl\(173, 58%, 39%\);/);
});

test("large collection tiles emit the desktop breakpoint", () => {
  const loadPaths = [fileURLToPath(new URL("../src/sass", import.meta.url))];
  const { css } = compileString('@use "02-Base/project-styles";', { loadPaths });
  assert.match(css, /min-width: 81\.25em/);
  assert.match(css, /grid-column: span 2/);
});

test("control resets retain visible keyboard focus", () => {
  const loadPaths = [fileURLToPath(new URL("../src/sass", import.meta.url))];
  const { css } = compileString('@use "02-Base/base";', { loadPaths });
  assert.match(css, /:root :where\([^)]*button[^)]*\):focus-visible\s*\{[^}]*outline: 2px solid currentColor;/);
  assert.match(css, /outline-offset: 3px;/);
});
