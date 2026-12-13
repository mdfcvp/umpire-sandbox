// Registration form definitions. Each field has a name and a type.
function individualPassForm() {
  return {
    name: "Individual Pass",
    fields: [
      { name: "fullName", type: "text", required: true },
      { name: "email", type: "email", required: true },
      { name: "phone", type: "text", required: false },
      { name: "feeWaiverRequested", type: "checkbox", label: "Request fee waiver" },
    ],
  };
}

function familyPassForm() {
  return {
    name: "Family Pass",
    fields: [
      { name: "primaryContact", type: "text", required: true },
      { name: "email", type: "email", required: true },
      { name: "householdSize", type: "number", required: true },
      { name: "feeWaiverRequested", type: "checkbox", label: "Request fee waiver" },
    ],
  };
}

module.exports = { individualPassForm, familyPassForm };
