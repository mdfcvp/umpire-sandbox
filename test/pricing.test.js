const test = require("node:test");
const assert = require("node:assert");
const { passPrice } = require("../src/pricing");

test("prices each pass type", () => {
  assert.strictEqual(passPrice("individual"), 60);
  assert.strictEqual(passPrice("family"), 150);
  assert.strictEqual(passPrice("senior"), 40);
  assert.strictEqual(passPrice("youth"), 25);
});

test("youth pass can be waived", () => {
  assert.strictEqual(passPrice("youth", { waived: true }), 0);
});

test("a waived fee is free", () => {
  assert.strictEqual(passPrice("family", { waived: true }), 0);
});

test("unknown pass types are an error", () => {
  assert.throws(() => passPrice("lifetime"), /unknown pass type/);
});
