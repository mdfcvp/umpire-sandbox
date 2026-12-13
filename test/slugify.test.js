const test = require("node:test");
const assert = require("node:assert");
const { slugify } = require("../src/slugify");

test("slugify turns title into URL slug", () => {
  assert.strictEqual(slugify("Summer Camp 2026!"), "summer-camp-2026");
});

test("slugify collapses spaces and dashes, trims", () => {
  assert.strictEqual(slugify("  Pool -- Hours  "), "pool-hours");
});

test("slugify handles empty string", () => {
  assert.strictEqual(slugify(""), "");
});
