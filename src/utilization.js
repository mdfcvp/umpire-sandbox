// Facility utilization: the share of available hours that were booked.

// Average of a list of utilization percentages.
function averageUtilization(values) {
  if (values.length === 0) return 0;
  const sum = values.reduce((a, b) => a + b, 0);
  return sum / values.length;
}

// Maximum of a list of utilization percentages.
function maxUtilization(values) {
  if (values.length === 0) return 0;
  return Math.max(...values);
}

module.exports = { averageUtilization, maxUtilization };
