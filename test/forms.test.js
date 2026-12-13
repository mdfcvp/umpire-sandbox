const test = require("node:test");
const assert = require("node:assert");
const { individualPassForm, familyPassForm } = require("../src/forms");

test("individual pass has a fee waiver checkbox", () => {
  const f = individualPassForm().fields.find((x) => x.name === "feeWaiverRequested");
  assert.strictEqual(f.type, "checkbox");
});

test("family pass asks for household size", () => {
  const f = familyPassForm().fields.find((x) => x.name === "householdSize");
  assert.strictEqual(f.type, "number");
});

test("family pass has a fee waiver checkbox", () => {
  const f = familyPassForm().fields.find((x) => x.name === "feeWaiverRequested");
  assert.strictEqual(f.type, "checkbox");
  assert.strictEqual(f.label, "Request fee waiver");
});

test("individual pass has an optional phone field after email", () => {
  const fields = individualPassForm().fields;
  const emailIndex = fields.findIndex((x) => x.name === "email");
  const phoneIndex = fields.findIndex((x) => x.name === "phone");
  assert.strictEqual(phoneIndex, emailIndex + 1, "phone should come after email");
  const phone = fields[phoneIndex];
  assert.strictEqual(phone.type, "text");
  assert.strictEqual(phone.required, undefined);
});
