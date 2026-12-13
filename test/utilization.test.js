const test = require("node:test");
const assert = require("node:assert");
const { averageUtilization, maxUtilization } = require("../src/utilization");

test("averages utilization", () => {
  assert.strictEqual(averageUtilization([50, 70, 90]), 70);
});

test("returns 0 for empty array", () => {
  assert.strictEqual(averageUtilization([]), 0);
});

test("returns max utilization", () => {
  assert.strictEqual(maxUtilization([10, 40, 25]), 40);
});

test("returns 0 for empty array in maxUtilization", () => {
  assert.strictEqual(maxUtilization([]), 0);
});
