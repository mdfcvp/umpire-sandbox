const test = require("node:test");
const assert = require("node:assert");
const { averageUtilization } = require("../src/utilization");

test("averages utilization", () => {
  assert.strictEqual(averageUtilization([50, 70, 90]), 70);
});

test("returns 0 for empty array", () => {
  assert.strictEqual(averageUtilization([]), 0);
});
