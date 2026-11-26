import assert from "node:assert/strict";
import test from "node:test";
import { toProperCase, getAverage, arrGroupBy, getParameterValue, copyToClipboard } from "../js/utils.js";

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

test("day offsets wrap backwards and validate the cycle", async () => {
  const { getNextDay } = await import("../js/utils.js");
  const days = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const expected = days[(((new Date().getDay() + 1 - 20) % 7) + 7) % 7];
  assert.equal(getNextDay(-20), expected);
  assert.equal(getNextDay(0, 1), "SUN");
  assert.throws(() => getNextDay(0, 8), RangeError);
  assert.throws(() => getNextDay(0, 0), RangeError);
  assert.throws(() => getNextDay(0.5), TypeError);
});

test("relative dates reject invalid inputs and format valid dates", async () => {
  const { formatRelativeDate } = await import("../js/utils.js");
  const date = new Date("2026-10-10T12:00:00Z");
  assert.equal(formatRelativeDate(new Date("2026-10-11T12:00:00Z"), date, "en"), "tomorrow");
  assert.throws(() => formatRelativeDate(new Date("invalid"), date), RangeError);
});

test("shuffle mutates in place and preserves every value", async () => {
  const { arrShuffle } = await import("../js/utils.js");
  assert.deepEqual(arrShuffle([]), []);
  const originalRandom = Math.random;
  Math.random = () => 0;
  try {
    const array = [1, 2, 3, 4];
    assert.equal(arrShuffle(array), array);
    assert.deepEqual(array, [2, 3, 4, 1]);
    assert.deepEqual([...array].sort(), [1, 2, 3, 4]);
  } finally {
    Math.random = originalRandom;
  }
});
