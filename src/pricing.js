// Pass pricing for the parks and rec registration site.
const BASE = { individual: 60, family: 150, senior: 40, youth: 25 };

function passPrice(type, { waived = false } = {}) {
  if (!(type in BASE)) throw new Error(`unknown pass type: ${type}`);
  return waived ? 0 : BASE[type];
}

module.exports = { passPrice };
