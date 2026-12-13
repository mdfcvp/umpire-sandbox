// Money formatting helper for the parks and rec registration site.

function formatMoney(cents) {
  if (!Number.isInteger(cents)) throw new Error("cents must be an integer");
  const dollars = Math.abs(cents) / 100;
  const formatted = `$${dollars.toFixed(2)}`;
  return cents < 0 ? `-${formatted}` : formatted;
}

module.exports = { formatMoney };
