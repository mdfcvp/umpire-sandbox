const test = require("node:test");
const assert = require("node:assert");
const { daysBetween } = require("../src/dates");

test("daysBetween returns positive days when end is after start", () => {
  assert.strictEqual(daysBetween("2026-06-01", "2026-06-08"), 7);
});

test("daysBetween returns negative days when end is before start", () => {
  assert.strictEqual(daysBetween("2026-06-08", "2026-06-01"), -7);
});

test("daysBetween throws for invalid date string", () => {
  assert.throws(() => daysBetween("not-a-date", "2026-06-01"), /Invalid date/);
});
