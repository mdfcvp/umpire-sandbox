// Date utilities for the parks and rec registration site.

function daysBetween(startIso, endIso) {
  const startDate = new Date(startIso);
  const endDate = new Date(endIso);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) {
    throw new Error(`Invalid date: ${isNaN(startDate.getTime()) ? startIso : endIso}`);
  }

  const msPerDay = 86400000;
  return (endDate.getTime() - startDate.getTime()) / msPerDay;
}

module.exports = { daysBetween };
