const test = require("node:test");
const assert = require("node:assert");
const { formatMoney } = require("../src/money");

test("formatMoney(12345) returns '$123.45'", () => {
  assert.strictEqual(formatMoney(12345), "$123.45");
});

test("formatMoney(5) returns '$0.05'", () => {
  assert.strictEqual(formatMoney(5), "$0.05");
});

test("formatMoney(-150) returns '-$1.50'", () => {
  assert.strictEqual(formatMoney(-150), "-$1.50");
});

test("formatMoney(1.5) throws", () => {
  assert.throws(() => formatMoney(1.5));
});
